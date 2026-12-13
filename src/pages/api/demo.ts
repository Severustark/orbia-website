/**
 * POST /api/demo — receives the demo form, validates a company email and
 * emails the request to the team inbox (DEMO_NOTIFY_EMAIL) through Resend.
 * Runs on the server; every other page is static.
 */
import type { APIRoute } from 'astro';
import { resolveMx } from 'node:dns/promises';
import { appendFile, mkdir } from 'node:fs/promises';
import { RESEND_API_KEY, DEMO_NOTIFY_EMAIL, DEMO_FROM_EMAIL, DEMO_SEND_CONFIRMATION } from 'astro:env/server';
import { demoSchema, emailDomain, type DemoRequest } from '@/lib/demo';

export const prerender = false;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

// Simple in-memory rate limit: 5 requests per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

async function lookupMx(domain: string) {
  return Promise.race([resolveMx(domain), new Promise<never>((_, r) => setTimeout(() => r(Object.assign(new Error('timeout'), { code: 'ETIMEOUT' })), 2500))]);
}

async function domainAcceptsMail(domain: string) {
  try {
    return (await lookupMx(domain)).length > 0;
  } catch (e) {
    const code = (e as NodeJS.ErrnoException).code;
    if (code !== 'ENOTFOUND' && code !== 'ENODATA') return true; // resolver trouble: don't lose a real lead
    // Make sure DNS itself works before rejecting (a known domain must resolve).
    try {
      await lookupMx('gmail.com');
      return false;
    } catch {
      return true;
    }
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function teamEmail(d: DemoRequest, meta: { ip: string; ua: string; page: string }) {
  const rows: [string, string][] = [
    ['Name', d.name], ['Company email', d.email], ['Company', d.company], ['Role', d.role], ['Team size', d.teamSize],
    ['Interested in', d.interest], ['Tools', d.tools.join(', ') || '—'], ['Message', d.message || '—'],
    ['Page', meta.page], ['IP', meta.ip], ['User agent', meta.ua],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#1c1815">
    <h2 style="margin:0 0 12px">New demo request — ${esc(d.company)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="color:#6b625b;vertical-align:top">${esc(k)}</td><td><strong>${esc(v).replace(/\n/g, '<br>')}</strong></td></tr>`)
      .join('')}</table></div>`;
  return { subject: `Demo request: ${d.company} (${d.name})`, text, html };
}

function confirmationEmail(d: DemoRequest) {
  const first = d.name.split(' ')[0];
  const text = `Hi ${first},\n\nThanks for your interest in Orbia. We received your ${d.interest.toLowerCase()} request and a founder will reply within one business day to find a time.\n\n— The Orbia team\nhttps://get-orbia.com`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#1c1815">
    <p>Hi ${esc(first)},</p><p>Thanks for your interest in Orbia. We received your ${esc(d.interest.toLowerCase())} request and a founder will reply within one business day to find a time.</p>
    <p>— The Orbia team<br><a href="https://get-orbia.com" style="color:#c2441f">get-orbia.com</a></p></div>`;
  return { subject: 'We got your Orbia demo request', text, html };
}

async function sendResend(payload: Record<string, unknown>) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || clientAddress || 'unknown';
  if (limited(ip)) return json(429, { ok: false, error: 'Too many requests. Please try again in a few minutes.' });

  let raw: Record<string, unknown>;
  try {
    raw = request.headers.get('content-type')?.includes('application/json')
      ? await request.json()
      : Object.fromEntries(await request.formData());
  } catch {
    return json(400, { ok: false, error: 'Invalid request.' });
  }

  const parsed = demoSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      fieldErrors[key] ??= issue.message;
    }
    // Honeypot filled: pretend success so bots learn nothing.
    if (fieldErrors.website) return json(200, { ok: true });
    return json(422, { ok: false, error: 'Please check the highlighted fields.', fieldErrors });
  }
  const data = parsed.data;

  if (!(await domainAcceptsMail(emailDomain(data.email)))) {
    return json(422, { ok: false, error: 'Please check the highlighted fields.', fieldErrors: { email: "This email domain doesn't seem to receive mail." } });
  }

  const meta = { ip, ua: request.headers.get('user-agent') ?? '', page: request.headers.get('referer') ?? '' };

  if (!RESEND_API_KEY || !DEMO_NOTIFY_EMAIL) {
    if (import.meta.env.DEV) {
      // Local development without email settings: keep the lead in .data/leads.jsonl.
      await mkdir('.data', { recursive: true });
      await appendFile('.data/leads.jsonl', JSON.stringify({ at: new Date().toISOString(), ...data, ...meta }) + '\n');
      console.info('[demo] RESEND_API_KEY not set — lead saved to .data/leads.jsonl');
      return json(200, { ok: true });
    }
    console.error('[demo] RESEND_API_KEY or DEMO_NOTIFY_EMAIL missing — cannot deliver demo request', { company: data.company });
    return json(500, { ok: false, error: `Something went wrong on our side. Please email us at hello@get-orbia.com.` });
  }

  try {
    const mail = teamEmail(data, meta);
    await sendResend({ from: DEMO_FROM_EMAIL, to: DEMO_NOTIFY_EMAIL.split(',').map((s) => s.trim()), reply_to: data.email, ...mail });
    if (DEMO_SEND_CONFIRMATION) {
      await sendResend({ from: DEMO_FROM_EMAIL, to: [data.email], ...confirmationEmail(data) }).catch((e) => console.warn('[demo] confirmation failed', e));
    }
    return json(200, { ok: true });
  } catch (e) {
    console.error('[demo] delivery failed', e);
    return json(502, { ok: false, error: 'We could not send your request. Please try again or email hello@get-orbia.com.' });
  }
};

export const ALL: APIRoute = () => json(405, { ok: false, error: 'Method not allowed' });
