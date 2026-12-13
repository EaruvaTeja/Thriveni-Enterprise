import { describe, it, expect, vi } from 'vitest'
import { handleLeadRequest, MAX_BODY_BYTES } from '../../lib/lead-api'

// T10.1.3 (plan 18.2 and 18.6): the website side with a mocked script. Test data and fake settings only.
const SCRIPT = 'https://script.example.test/fake'
const KEY = 'fake-key-for-tests-0000'
const SUBMISSION = '3f1c5a2e-8b7d-4c1e-9a0f-2b3c4d5e6f70'
const SECRET = 'fake-turnstile-secret-0000'
const TOKEN = 'fake-turnstile-token'
const body = {
  name: 'Test Person', phone: '+91 90000 00000', email: '', location: 'Test area',
  service: 'solar', message: 'Test only', source: 'direct', company_website: '', submissionId: SUBMISSION,
  turnstileToken: TOKEN,
}
const request = (overrides: Partial<typeof body> = {}, raw?: string) => ({
  contentType: 'application/json',
  origin: 'https://site.example.test',
  host: 'site.example.test',
  rawBody: raw ?? JSON.stringify({ ...body, ...overrides }),
})
const scriptReply = (json: unknown, status = 200) =>
  vi.fn(async () => new Response(typeof json === 'string' ? json : JSON.stringify(json), { status }))
// Cloudflare's answer. By default the token passes.
const verifier = (success: boolean | 'http' = true) =>
  vi.fn(async () => (success === 'http' ? new Response('{}', { status: 500 }) : new Response(JSON.stringify({ success }), { status: 200 }))) as unknown as typeof fetch
const config = (fetchImpl: typeof fetch, extra: object = {}) => ({
  scriptUrl: SCRIPT, scriptKey: KEY, fetchImpl, turnstileSecret: SECRET, turnstileFetch: verifier(), ...extra,
})

describe('the script timeout covers the whole answer (F22 A-12)', () => {
  it('a script that sends headers and then stalls the body gets TIMEOUT (504), not a hang', async () => {
    const stalled = vi.fn(async (_url: string, init?: RequestInit) => {
      // headers arrive at once; the body never finishes until the request is aborted
      const body = new ReadableStream({
        start(controller) {
          init?.signal?.addEventListener('abort', () => controller.error(new DOMException('aborted', 'AbortError')))
        },
      })
      return new Response(body, { status: 200 })
    }) as unknown as typeof fetch
    const result = await handleLeadRequest(request(), config(stalled, { timeoutMs: 50 }))
    expect(result).toEqual({ status: 504, body: { ok: false, code: 'TIMEOUT' } })
  })
})

describe('junk requests are refused before the script is called', () => {
  it('refuses another origin and a missing origin with BOT', async () => {
    const fetchImpl = scriptReply({ ok: true })
    expect(await handleLeadRequest({ ...request(), origin: 'https://evil.example' }, config(fetchImpl))).toEqual({ status: 403, body: { ok: false, code: 'BOT' } })
    expect(await handleLeadRequest({ ...request(), origin: null }, config(fetchImpl))).toMatchObject({ status: 403 })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('accepts a preview host because the origin matches the host that received it', async () => {
    const fetchImpl = scriptReply({ ok: true, id: 'TE-1' })
    const result = await handleLeadRequest({ ...request(), origin: 'https://deploy-preview-3.example.test', host: 'deploy-preview-3.example.test' }, config(fetchImpl))
    expect(result.status).toBe(200)
  })

  it('refuses a body that is not JSON, not an object, or the wrong type', async () => {
    const fetchImpl = scriptReply({ ok: true })
    expect((await handleLeadRequest({ ...request(), contentType: 'text/plain' }, config(fetchImpl))).status).toBe(400)
    expect((await handleLeadRequest(request({}, '{oops'), config(fetchImpl)))).toEqual({ status: 400, body: { ok: false, code: 'VALIDATION' } })
    expect((await handleLeadRequest(request({}, '[1,2]'), config(fetchImpl)))).toMatchObject({ status: 400 })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('refuses a request that fails the shared rules with VALIDATION', async () => {
    const fetchImpl = scriptReply({ ok: true })
    expect((await handleLeadRequest(request({ phone: '12345' }), config(fetchImpl)))).toEqual({ status: 400, body: { ok: false, code: 'VALIDATION' } })
    expect(fetchImpl).not.toHaveBeenCalled()
  })
})

describe('Turnstile (plan 15.3 and 18.1)', () => {
  it('a missing or empty token is BOT, and nothing is called', async () => {
    const fetchImpl = scriptReply({ ok: true })
    const verify = verifier()
    const noToken = JSON.stringify({ ...body, turnstileToken: undefined })
    expect(await handleLeadRequest(request({}, noToken), config(fetchImpl, { turnstileFetch: verify }))).toEqual({ status: 403, body: { ok: false, code: 'BOT' } })
    expect(await handleLeadRequest(request({ turnstileToken: '' }), config(fetchImpl, { turnstileFetch: verify }))).toMatchObject({ status: 403 })
    expect(fetchImpl).not.toHaveBeenCalled()
    expect(verify).not.toHaveBeenCalled()
  })

  it('a refused token is BOT and the script is not called', async () => {
    const fetchImpl = scriptReply({ ok: true })
    expect(await handleLeadRequest(request(), config(fetchImpl, { turnstileFetch: verifier(false) }))).toEqual({ status: 403, body: { ok: false, code: 'BOT' } })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('Cloudflare unreachable is UPSTREAM, never a success', async () => {
    const fetchImpl = scriptReply({ ok: true })
    expect(await handleLeadRequest(request(), config(fetchImpl, { turnstileFetch: verifier('http') }))).toEqual({ status: 502, body: { ok: false, code: 'UPSTREAM' } })
    const broken = vi.fn(async () => { throw new TypeError('offline') }) as unknown as typeof fetch
    expect(await handleLeadRequest(request(), config(fetchImpl, { turnstileFetch: broken }))).toMatchObject({ status: 502 })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('a missing secret is UPSTREAM and nothing is called', async () => {
    const fetchImpl = scriptReply({ ok: true })
    expect(await handleLeadRequest(request(), config(fetchImpl, { turnstileSecret: undefined }))).toMatchObject({ status: 502 })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('sends the secret and token to Cloudflare, never a visitor IP', async () => {
    const verify = verifier()
    await handleLeadRequest(request(), config(scriptReply({ ok: true }), { turnstileFetch: verify }))
    const [url, init] = (verify as unknown as { mock: { calls: [string, RequestInit][] } }).mock.calls[0]
    expect(url).toBe('https://challenges.cloudflare.com/turnstile/v0/siteverify')
    const sent = new URLSearchParams(String(init.body))
    expect(sent.get('secret')).toBe(SECRET)
    expect(sent.get('response')).toBe(TOKEN)
    expect(sent.has('remoteip')).toBe(false)
  })

  it('the token is not forwarded to the script', async () => {
    const fetchImpl = scriptReply({ ok: true })
    await handleLeadRequest(request(), config(fetchImpl))
    const sent = String((fetchImpl as unknown as { mock: { calls: [string, RequestInit][] } }).mock.calls[0][1].body)
    expect(sent).not.toContain(TOKEN)
  })
})

describe('trap field (plan 18.2)', () => {
  it('answers success and calls nothing when the trap is filled', async () => {
    const fetchImpl = scriptReply({ ok: true })
    const result = await handleLeadRequest(request({ company_website: 'https://spam.example' }), config(fetchImpl))
    expect(result).toEqual({ status: 200, body: { ok: true } })
    expect(fetchImpl).not.toHaveBeenCalled()
  })
})

describe('the script call', () => {
  it('sends the script request fields, the key and no trap value', async () => {
    const fetchImpl = scriptReply({ ok: true, id: 'TE-1' })
    const result = await handleLeadRequest(request(), config(fetchImpl))
    expect(result).toEqual({ status: 200, body: { ok: true } })
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe(SCRIPT)
    expect(init.redirect).toBe('follow')
    const sent = JSON.parse(String(init.body))
    expect(Object.keys(sent).sort()).toEqual(['email', 'key', 'location', 'message', 'name', 'phone', 'service', 'source', 'submissionId'].sort())
    expect(sent).toMatchObject({ key: KEY, submissionId: SUBMISSION, phone: '9000000000', service: 'solar', source: 'direct' })
  })

  it.each([
    ['VALIDATION', 400, 'VALIDATION'],
    ['AUTH', 502, 'UPSTREAM'],
    ['BUSY', 502, 'UPSTREAM'],
    ['SERVER', 502, 'UPSTREAM'],
  ])('script code %s becomes %i %s', async (code, status, reply) => {
    const result = await handleLeadRequest(request(), config(scriptReply({ ok: false, code })))
    expect(result).toEqual({ status, body: { ok: false, code: reply } })
  })

  it('a non-JSON answer from the script is UPSTREAM, never a success', async () => {
    const result = await handleLeadRequest(request(), config(scriptReply('<html>Sign in</html>')))
    expect(result).toEqual({ status: 502, body: { ok: false, code: 'UPSTREAM' } })
  })

  it('a network failure is UPSTREAM', async () => {
    const fetchImpl = vi.fn(async () => { throw new TypeError('network down') }) as unknown as typeof fetch
    expect(await handleLeadRequest(request(), config(fetchImpl))).toEqual({ status: 502, body: { ok: false, code: 'UPSTREAM' } })
  })

  it('a script that never answers is TIMEOUT after the limit', async () => {
    const fetchImpl = vi.fn((_url: string, init: RequestInit) =>
      new Promise<Response>((_resolve, reject) => {
        init.signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')))
      })) as unknown as typeof fetch
    const result = await handleLeadRequest(request(), config(fetchImpl, { timeoutMs: 20 }))
    expect(result).toEqual({ status: 504, body: { ok: false, code: 'TIMEOUT' } })
  })

  it('a timeout then a retry with the same submissionId is safe', async () => {
    let calls = 0
    const submissions: string[] = []
    const fetchImpl = vi.fn((_url: string, init: RequestInit) => {
      calls += 1
      submissions.push(JSON.parse(String(init.body)).submissionId)
      if (calls === 1) {
        return new Promise<Response>((_resolve, reject) => {
          init.signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')))
        })
      }
      return Promise.resolve(new Response('{"ok":true,"id":"TE-1"}', { status: 200 }))
    }) as unknown as typeof fetch
    const first = await handleLeadRequest(request(), config(fetchImpl, { timeoutMs: 20 }))
    const second = await handleLeadRequest(request(), config(fetchImpl, { timeoutMs: 20 }))
    expect(first.status).toBe(504)
    expect(second).toEqual({ status: 200, body: { ok: true } })
    expect(submissions).toEqual([SUBMISSION, SUBMISSION])
  })

  it('a missing script address and Turnstile secret are UPSTREAM and nothing is called', async () => {
    const fetchImpl = scriptReply({ ok: true })
    expect(await handleLeadRequest(request(), { fetchImpl, scriptUrl: undefined, scriptKey: KEY })).toEqual({ status: 502, body: { ok: false, code: 'UPSTREAM' } })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('a missing script address is UPSTREAM even after the Turnstile token passes (F2 fix: the guard itself is tested)', async () => {
    // The secret and the token check are set up and pass, so only the script-settings guard can refuse this request.
    const fetchImpl = scriptReply({ ok: true })
    const turnstileFetch = verifier(true)
    const result = await handleLeadRequest(request(), config(fetchImpl, { scriptUrl: undefined, turnstileFetch }))
    expect(result).toEqual({ status: 502, body: { ok: false, code: 'UPSTREAM' } })
    expect(turnstileFetch).toHaveBeenCalledTimes(1)
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('a missing script key is UPSTREAM even after the Turnstile token passes (F21 U-A04)', async () => {
    const fetchImpl = scriptReply({ ok: true })
    const turnstileFetch = verifier(true)
    const result = await handleLeadRequest(request(), config(fetchImpl, { scriptKey: undefined, turnstileFetch }))
    expect(result).toEqual({ status: 502, body: { ok: false, code: 'UPSTREAM' } })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('accepts a body just under the 10 KB limit and refuses one just over it (F2 gap: size limit)', async () => {
    const fetchImpl = scriptReply({ ok: true, id: 'TE-1' })
    const base = JSON.stringify({ ...body, pad: '' })
    const under = JSON.stringify({ ...body, pad: 'x'.repeat(MAX_BODY_BYTES - base.length - 10) })
    const over = JSON.stringify({ ...body, pad: 'x'.repeat(MAX_BODY_BYTES - base.length + 10) })
    expect(under.length).toBeLessThanOrEqual(MAX_BODY_BYTES)
    expect(over.length).toBeGreaterThan(MAX_BODY_BYTES)
    expect((await handleLeadRequest(request({}, under), config(fetchImpl))).status).toBe(200)
    expect((await handleLeadRequest(request({}, over), config(fetchImpl))).status).toBe(400)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })

  it('no reply carries the key, the script address or internal text', async () => {
    const replies = [
      await handleLeadRequest(request(), config(scriptReply({ ok: false, code: 'SERVER' }))),
      await handleLeadRequest(request(), config(scriptReply('secret stack trace'))),
    ]
    for (const reply of replies) {
      const text = JSON.stringify(reply)
      expect(text).not.toContain(KEY)
      expect(text).not.toContain(SCRIPT)
      expect(text).not.toContain(SECRET)
      expect(Object.keys(reply.body).sort()).toEqual(['code', 'ok'])
    }
  })
})
