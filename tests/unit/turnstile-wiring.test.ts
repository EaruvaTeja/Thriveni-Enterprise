import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// F14 (plan 15.3, 18.1, 22): the Turnstile settings are read by name. The site key is public and is read by the
// browser widget; the secret is read only by the server route. The names must match what the team sets in Netlify
// (Docs/DEVELOPER.md). If one is renamed, the form would fail closed on the live site with no error on the page,
// so this test fails first. The AI never writes key values; only names are checked here.
const read = (path: string) => readFileSync(join(process.cwd(), path), 'utf8')

describe('Turnstile wiring', () => {
  const widget = read('components/lead/turnstile.tsx')
  const route = read('app/api/lead/route.ts')
  const developer = read('Docs/DEVELOPER.md')

  it('the widget reads the public site key by its Netlify name', () => {
    expect(widget).toContain('process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY')
    expect(developer).toContain('`NEXT_PUBLIC_TURNSTILE_SITE_KEY`')
  })

  it('the server reads the secret by its Netlify name, and only the server route does', () => {
    expect(route).toContain('process.env.TURNSTILE_SECRET_KEY')
    expect(developer).toContain('`TURNSTILE_SECRET_KEY`')
    expect(widget).not.toContain('TURNSTILE_SECRET_KEY')
  })

  it('the widget loads Cloudflare\'s script from its own domain only', () => {
    expect(widget).toContain("'https://challenges.cloudflare.com/turnstile/v0/api.js'")
  })

  it('a missing secret fails closed on the server (tested in lead-api.test.ts)', () => {
    const lead = read('lib/lead-api.ts')
    expect(lead).toContain('if (!config.turnstileSecret)')
    expect(lead).toContain("return fail(502, 'UPSTREAM')")
  })
})
