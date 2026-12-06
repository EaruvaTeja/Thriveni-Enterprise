import { z } from 'zod'

// Plan 15.2: one schema for the browser form and the /api/lead route (T10.1.1).
export const SERVICE_IDS = ['solar', 'construction', 'drawings', 'accounts', 'websites', 'other'] as const
export const SOURCE_IDS = ['popup', 'hero', 'header', 'floating', 'services', 'calculator', 'pricing', 'direct'] as const

export const PHONE_MESSAGE = 'Enter a 10-digit mobile number'
export const EMAIL_MESSAGE = 'Check the email address'
export const NAME_MESSAGE = 'Enter your name'
export const SERVICE_MESSAGE = 'Choose a service'
export const MESSAGE_MESSAGE = 'Keep it under 1,000 characters'

// Spaces, dashes and brackets are ignored. +91, 91 (before exactly 10 digits) or a leading 0 is removed. Saved as 10 digits.
export function normalisePhone(value: string): string {
  let digits = value.replace(/[\s\-()]/g, '')
  if (digits.startsWith('+91')) digits = digits.slice(3)
  else if (/^91\d{10}$/.test(digits)) digits = digits.slice(2)
  else if (digits.startsWith('0')) digits = digits.slice(1)
  return digits
}

const phone = z
  .string({ error: PHONE_MESSAGE })
  .transform(normalisePhone)
  .pipe(z.string().regex(/^[6-9]\d{9}$/, PHONE_MESSAGE))

// Plan 15.2: the form's fields. Optional fields may be left empty.
export const leadFormSchema = z.object({
  name: z
    .string({ error: NAME_MESSAGE })
    .trim()
    .min(2, NAME_MESSAGE)
    .max(80, NAME_MESSAGE),
  phone,
  service: z.enum(SERVICE_IDS, { error: SERVICE_MESSAGE }),
  location: z
    .string()
    .trim()
    .max(100, 'Keep it under 100 characters')
    .optional()
    .default(''),
  email: z
    .string()
    .trim()
    .max(120, EMAIL_MESSAGE)
    .refine((v) => v === '' || z.email().safeParse(v).success, EMAIL_MESSAGE)
    .optional()
    .default(''),
  message: z
    .string()
    .trim()
    .max(1000, MESSAGE_MESSAGE)
    .optional()
    .default(''),
})

// The full request sent to /api/lead: the form plus the automatic fields (plan 15.2 and 18.2).
export const leadSchema = leadFormSchema.extend({
  submissionId: z.uuid({ error: 'Missing submission ID' }),
  source: z.enum(SOURCE_IDS).default('direct'),
  // Trap field: people never see it. It must stay empty (plan 15.2).
  company_website: z.string().max(0).optional().default(''),
})

export type LeadFormValues = z.input<typeof leadFormSchema>
export type LeadFormData = z.output<typeof leadFormSchema>
export type LeadRequest = z.output<typeof leadSchema>
