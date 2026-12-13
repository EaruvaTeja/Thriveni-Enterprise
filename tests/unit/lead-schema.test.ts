import { describe, it, expect } from 'vitest'
import { leadFormSchema, leadSchema, normalisePhone, SOURCE_IDS } from '../../lib/lead-schema'

// T10.1.1 (plan 15.2): unit tests for every field rule.
const valid = {
  name: 'Test Person',
  phone: '9000000000',
  service: 'solar',
  location: 'Test area',
  email: 'test@example.com',
  message: 'Test only',
}
const fullValid = {
  ...valid,
  submissionId: '3f1c5a2e-8b7d-4c1e-9a0f-2b3c4d5e6f70',
  source: 'hero',
  company_website: '',
}

function fails(input: unknown, schema = leadFormSchema) {
  return !schema.safeParse(input).success
}

function firstMessage(input: unknown, schema = leadFormSchema): string | undefined {
  const result = schema.safeParse(input)
  return result.success ? undefined : result.error.issues[0]?.message
}

describe('name', () => {
  it('accepts 2 to 80 characters and trims spaces', () => {
    expect(leadFormSchema.parse({ ...valid, name: '  Ab  ' }).name).toBe('Ab')
    expect(fails({ ...valid, name: 'A' })).toBe(true)
    expect(fails({ ...valid, name: 'x'.repeat(81) })).toBe(true)
    expect(leadFormSchema.safeParse({ ...valid, name: 'x'.repeat(80) }).success).toBe(true)
  })

  // The messages below are the plan 15.2 wording, typed here on purpose (F22 T1-21).
  it('shows "Enter your name" when missing or too short', () => {
    expect(firstMessage({ ...valid, name: '' })).toBe('Enter your name')
    expect(firstMessage({ ...valid, name: undefined })).toBe('Enter your name')
  })

  it('accepts Telugu and emoji in the name', () => {
    expect(leadFormSchema.safeParse({ ...valid, name: 'రవి 🙂' }).success).toBe(true)
  })
})

describe('phone', () => {
  it('saves a plain 10-digit number', () => {
    expect(leadFormSchema.parse(valid).phone).toBe('9000000000')
  })

  it('accepts spaces, +91 and a leading 0', () => {
    expect(leadFormSchema.parse({ ...valid, phone: '+91 90000 00000' }).phone).toBe('9000000000')
    expect(leadFormSchema.parse({ ...valid, phone: '090000-00000' }).phone).toBe('9000000000')
    expect(leadFormSchema.parse({ ...valid, phone: '(+91) 9000000000' }).phone).toBe('9000000000')
  })

  it('rejects numbers that do not start with 6 to 9 or have the wrong length', () => {
    expect(firstMessage({ ...valid, phone: '5000000000' })).toBe('Enter a 10-digit mobile number')
    expect(fails({ ...valid, phone: '12345' })).toBe(true)
    expect(fails({ ...valid, phone: '90000000001' })).toBe(true)
    expect(fails({ ...valid, phone: 'abcdefghij' })).toBe(true)
    expect(fails({ ...valid, phone: '' })).toBe(true)
  })

  // F2-15: the 6 prefix was not tested. Mobile numbers start with 6, 7, 8 or 9 (plan 15.2).
  it('accepts 6, 7 and 8 prefixes as well as 9 (F2-15)', () => {
    for (const number of ['6000000000', '7000000000', '8000000000', '9000000000']) {
      expect(leadFormSchema.parse({ ...valid, phone: number }).phone).toBe(number)
    }
    expect(fails({ ...valid, phone: '5999999999' })).toBe(true)
  })

  it('normalisePhone removes spaces and the country code', () => {
    expect(normalisePhone(' +91 98765 43210 ')).toBe('9876543210')
  })

  it('also takes 91 without the plus, but only in front of exactly 10 digits', () => {
    expect(leadFormSchema.safeParse({ ...valid, phone: '919000000000' }).success).toBe(true)
    expect(normalisePhone('91 90000 00000')).toBe('9000000000')
    expect(leadFormSchema.safeParse({ ...valid, phone: '91900000000' }).success).toBe(false)
    expect(leadFormSchema.safeParse({ ...valid, phone: '9190000000000' }).success).toBe(false)
  })
})

describe('service', () => {
  it('accepts the five service IDs and other', () => {
    for (const service of ['solar', 'construction', 'drawings', 'accounts', 'websites', 'other']) {
      expect(leadFormSchema.safeParse({ ...valid, service }).success).toBe(true)
    }
  })

  it('rejects an unknown or missing service with "Choose a service"', () => {
    expect(firstMessage({ ...valid, service: 'rockets' })).toBe('Choose a service')
    expect(firstMessage({ ...valid, service: undefined })).toBe('Choose a service')
  })
})

describe('location (optional, up to 100)', () => {
  it('may be left out or empty', () => {
    expect(leadFormSchema.parse({ ...valid, location: undefined }).location).toBe('')
    expect(leadFormSchema.parse({ ...valid, location: '' }).location).toBe('')
  })

  it('rejects more than 100 characters', () => {
    expect(fails({ ...valid, location: 'x'.repeat(101) })).toBe(true)
    expect(leadFormSchema.safeParse({ ...valid, location: 'x'.repeat(100) }).success).toBe(true)
  })
})

describe('email (optional, valid if given, up to 120)', () => {
  it('may be left out or empty', () => {
    expect(leadFormSchema.parse({ ...valid, email: undefined }).email).toBe('')
    expect(leadFormSchema.parse({ ...valid, email: '' }).email).toBe('')
  })

  it('accepts a valid address', () => {
    expect(leadFormSchema.safeParse({ ...valid, email: 'name@example.co.in' }).success).toBe(true)
  })

  it('rejects an invalid address with "Check the email address"', () => {
    expect(firstMessage({ ...valid, email: 'not-an-email' })).toBe('Check the email address')
    expect(firstMessage({ ...valid, email: 'a@b' })).toBe('Check the email address')
  })

  it('rejects more than 120 characters', () => {
    expect(fails({ ...valid, email: `${'a'.repeat(115)}@example.com` })).toBe(true)
  })
})

describe('message (optional, up to 1,000)', () => {
  it('may be left out', () => {
    expect(leadFormSchema.parse({ ...valid, message: undefined }).message).toBe('')
  })

  it('rejects 1,001 characters and accepts 1,000', () => {
    expect(firstMessage({ ...valid, message: 'x'.repeat(1001) })).toBe('Keep it under 1,000 characters')
    expect(leadFormSchema.safeParse({ ...valid, message: 'x'.repeat(1000) }).success).toBe(true)
  })
})

describe('request fields (submissionId, source, trap)', () => {
  it('accepts a complete request', () => {
    expect(leadSchema.safeParse(fullValid).success).toBe(true)
  })

  it('requires a UUID submissionId', () => {
    expect(fails({ ...fullValid, submissionId: 'not-a-uuid' }, leadSchema)).toBe(true)
    expect(fails({ ...fullValid, submissionId: undefined }, leadSchema)).toBe(true)
  })

  it('accepts only the listed sources and defaults to direct', () => {
    expect(fails({ ...fullValid, source: 'banner' }, leadSchema)).toBe(true)
    // F2 gap: every source the site sends must be accepted (pricing was missing from the earlier check)
    for (const source of SOURCE_IDS) {
      expect(fails({ ...fullValid, source }, leadSchema)).toBe(false)
    }
    const withoutSource: Record<string, unknown> = { ...fullValid }
    delete withoutSource.source
    expect(leadSchema.parse(withoutSource).source).toBe('direct')
  })

  it('refuses a filled trap field', () => {
    expect(fails({ ...fullValid, company_website: 'https://spam.example' }, leadSchema)).toBe(true)
  })
})
