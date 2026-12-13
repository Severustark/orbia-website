// Client-safe helpers (no zod) shared by the demo form and the API.
import { freeEmailDomains } from '@/data/site';

export function emailDomain(email: string) {
  return email.trim().toLowerCase().split('@')[1] ?? '';
}

export function isCompanyEmail(email: string) {
  const d = emailDomain(email);
  return d.length > 0 && !freeEmailDomains.includes(d);
}
