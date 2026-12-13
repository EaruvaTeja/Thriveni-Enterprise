import { NextResponse } from 'next/server'
import { handleLeadRequest, MAX_BODY_BYTES } from '@/lib/lead-api'

// Plan 18.2: POST only. The script address and key come from Netlify variables (plan 22), never from the browser.
export async function POST(request: Request) {
  // Refuse a declared oversized body before it is read into memory. The same limit is checked again in handleLeadRequest.
  const declaredLength = request.headers.get('content-length')
  if (declaredLength !== null && Number(declaredLength) > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, code: 'VALIDATION' }, { status: 400 })
  }
  const result = await handleLeadRequest(
    {
      contentType: request.headers.get('content-type'),
      origin: request.headers.get('origin'),
      host: request.headers.get('host'),
      rawBody: await request.text(),
    },
    {
      scriptUrl: process.env.APPS_SCRIPT_URL,
      scriptKey: process.env.APPS_SCRIPT_KEY,
      turnstileSecret: process.env.TURNSTILE_SECRET_KEY,
    },
  )
  return NextResponse.json(result.body, { status: result.status })
}
