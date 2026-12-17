import { z } from 'zod';

export const ALLOWED_SERVICES = [
  'website',
  'ecommerce',
  'performance-marketing',
  'seo',
  'branding',
  'maintenance',
  'unsure',
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.').max(100, 'Name is too long.'),
  email: z.string().trim().email('Enter a valid email address.').max(254, 'Email is too long.'),
  business: z.string().trim().max(120, 'Business name is too long.').optional().default(''),
  service: z.enum(ALLOWED_SERVICES).default('unsure'),
  budget: z.string().trim().max(64).optional().default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Tell us a little about your project (at least 10 characters).')
    .max(3000, 'Message is too long.'),
  website: z.string().optional().default(''),
  ts: z.coerce.number().optional().default(0),
});

export type ContactPayload = z.infer<typeof contactSchema>;
