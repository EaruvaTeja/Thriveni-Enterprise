import { NextResponse } from 'next/server'
import { handleLeadRequest } from '@/lib/lead-api'

// Plan 18.2: POST only. The script address and key come from Netlify variables (plan 22), never from the browser.
export async function POST(request: Request) {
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
