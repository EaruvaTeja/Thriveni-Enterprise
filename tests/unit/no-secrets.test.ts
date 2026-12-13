import { describe, it, expect } from 'vitest'
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

// T10.1.4 (plan 22): no key, script address, sheet ID or Turnstile secret in any tracked file.
// Patterns are written so the file can scan itself without matching.
const PATTERNS: Array<[string, RegExp]> = [
  ['Apps Script deployment ID', /AKfycb[A-Za-z0-9_-]{20,}/],
  ['Apps Script web app address', /script\.google\.com\/macros\/s\//],
  ['Google Sheet ID', /docs\.google\.com\/spreadsheets\/d\/[A-Za-z0-9_-]{25,}/],
  ['Turnstile real key', /\b0x4[A-Za-z0-9_-]{20,}/],
  ['variable with a value', /\b(APPS_SCRIPT_KEY|APPS_SCRIPT_URL|TURNSTILE_SECRET_KEY)[ \t]*=[ \t]*[^ \t\r\n]/],
  ['private key block', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
]
const SELF = 'tests/unit/no-secrets.test.ts'

describe('no secrets in the repo', () => {
  const files = execSync('git ls-files', { encoding: 'utf8' })
    .split('\n')
    .filter((f) => f && f !== SELF && !/\.(png|jpe?g|webp|ico|woff2?|pdf)$/i.test(f))

  it('scans a real set of files', () => {
    expect(files.length).toBeGreaterThan(50)
  })

  it.each(PATTERNS)('no %s', (_name, pattern) => {
    const hits = files.filter((file) => {
      return pattern.test(readFileSync(file, 'utf8'))
    })
    expect(hits).toEqual([])
  })

  it('.env.example lists the names only, with no values', () => {
    const lines = readFileSync('.env.example', 'utf8').split('\n').filter(Boolean)
    const names = lines.map((line) => line.replace(/=$/, ''))
    expect(lines.every((line) => /^[A-Z_]+=$/.test(line))).toBe(true)
    expect(names.sort()).toEqual([
      'APPS_SCRIPT_KEY',
      'APPS_SCRIPT_URL',
      'NEXT_PUBLIC_GA_ID',
      'NEXT_PUBLIC_POPUP_ENABLED',
      'NEXT_PUBLIC_SITE_URL',
      'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
      'TURNSTILE_SECRET_KEY',
    ])
  })
})
