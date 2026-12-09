import { readFile } from 'node:fs/promises'
import { absoluteDocumentPath, officialDocument } from '@/lib/documents'

// F8.8: serves the official PDFs the government support card links to ("Click me for pdf").
// Only the files on the allowlist in lib/documents.ts are served. Anything else is a 404, including any path
// with ".." or "/" in it. Shown inline in the browser, with the content type application/pdf.
export const dynamic = 'force-dynamic'

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const doc = officialDocument(file)
  if (!doc) return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })

  const bytes = await readFile(absoluteDocumentPath(doc))
  return new Response(new Uint8Array(bytes), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Length': String(bytes.byteLength),
      'Content-Disposition': `inline; filename="${doc.saveAs}"`,
      'Cache-Control': 'public, max-age=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
