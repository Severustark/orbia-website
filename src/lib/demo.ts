import { z } from 'astro/zod';
import { isCompanyEmail } from '@/lib/email';
export { emailDomain, isCompanyEmail } from '@/lib/email';

export const roles = ['Founder / CEO', 'CTO / Engineering lead', 'Product lead / PM', 'Engineer', 'Other'] as const;
export const teamSizes = ['1–10', '11–50', '51–200', '201–1000', '1000+'] as const;
export const interests = ['Live demo', 'Design partner program'] as const;

export const demoSchema = z.object({
  name: z.string({ error: 'Please enter your full name.' }).trim().min(2, 'Please enter your full name.').max(120),
  email: z
    .string({ error: 'Please enter your company email.' })
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(200)
    .refine(isCompanyEmail, 'Please use your company email address.'),
  company: z.string({ error: 'Please enter your company.' }).trim().min(1, 'Please enter your company.').max(160),
  role: z.enum(roles, { error: 'Please choose your role.' }),
  teamSize: z.enum(teamSizes, { error: 'Please choose your team size.' }),
  interest: z.enum(interests).default('Live demo'),
  tools: z.array(z.string().max(40)).max(20).default([]),
  message: z.string().trim().max(2000).optional().default(''),
  consent: z.literal(true, { error: 'Please accept the privacy notice.' }),
  website: z.string().max(0).optional().default(''), // honeypot: must stay empty
});

export type DemoRequest = z.infer<typeof demoSchema>;
