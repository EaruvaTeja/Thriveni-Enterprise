import { readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { GET } from '@/app/documents/[file]/route'
import { OFFICIAL_DOCUMENTS, officialDocument, PROJECT_ROOT } from '@/lib/documents'
import { SOLAR_GOV } from '@/content/solar'

// F8.8: the two official PDFs behind the government card. Served only from the allowlist in lib/documents.ts.

const call = (file: string) => GET(new Request(`http://localhost/documents/${file}`), { params: Promise.resolve({ file }) })

describe('official PDFs (F8.8)', () => {
  it('lists the two documents, each a real PDF file on disk', () => {
    expect(OFFICIAL_DOCUMENTS.map((d) => d.file)).toEqual(['pm-surya-ghar-guidelines.pdf', 'tgerc-tariff-fy-2026-27.pdf'])
    for (const doc of OFFICIAL_DOCUMENTS) {
      const full = path.join(PROJECT_ROOT, doc.path)
      expect(statSync(full).size, doc.file).toBeGreaterThan(100_000)
      expect(readFileSync(full).subarray(0, 4).toString('latin1'), doc.file).toBe('%PDF')
    }
  })

  it('the copies in content/documents are the originals in Docs/official-sources, byte for byte', () => {
    const pairs = [
      ['Docs/official-sources/MNRE_PM_Surya_Ghar_Guidelines.pdf', 'content/documents/pm-surya-ghar-guidelines.pdf'],
      ['Docs/official-sources/TGERC_Tariff_Schedule_FY_2026-27.pdf', 'content/documents/tgerc-tariff-fy-2026-27.pdf'],
    ]
    for (const [original, served] of pairs) {
      expect(readFileSync(path.join(PROJECT_ROOT, served)).equals(readFileSync(path.join(PROJECT_ROOT, original))), served).toBe(true)
    }
  })

  it('every link in the government card points at a file on the list', () => {
    expect(SOLAR_GOV.documents).toHaveLength(2)
    for (const doc of SOLAR_GOV.documents) {
      expect(officialDocument(doc.file), doc.file).toBeDefined()
      expect(doc.lines.length, doc.file).toBeGreaterThanOrEqual(1)
      expect(doc.lines.length, doc.file).toBeLessThanOrEqual(2)
    }
  })

  it('the key subsidy line has the MNRE general-category figures as written in the document data', () => {
    const text = SOLAR_GOV.documents[0].lines.join(' ')
    expect(text).toContain('₹30,000 per kWp for the first 2 kWp')
    expect(text).toContain('₹18,000 per kWp')
    expect(text).toContain('3 kWp')
  })

  it('the key fixed-charge line has the TGERC figures (₹10 up to 800 units, ₹50 above) as written in the document data', () => {
    const text = SOLAR_GOV.documents[1].lines.join(' ')
    expect(text).toContain('₹10 per kW a month up to 800 units')
    expect(text).toContain('₹50 per kW a month above 800 units')
  })
})

describe('GET /documents/<file> (F8.8)', () => {
  for (const doc of OFFICIAL_DOCUMENTS) {
    it(`serves ${doc.file} as an inline PDF`, async () => {
      const res = await call(doc.file)
      expect(res.status).toBe(200)
      expect(res.headers.get('content-type')).toBe('application/pdf')
      expect(res.headers.get('content-disposition')).toBe(`inline; filename="${doc.saveAs}"`)
      const body = Buffer.from(await res.arrayBuffer())
      expect(body.subarray(0, 4).toString('latin1')).toBe('%PDF')
      expect(res.headers.get('content-length')).toBe(String(body.byteLength))
      expect(body.equals(readFileSync(path.join(PROJECT_ROOT, doc.path)))).toBe(true)
    })
  }

  it.each([
    'unknown.pdf',
    '',
    'PM-SURYA-GHAR-GUIDELINES.PDF',
    'pm-surya-ghar-guidelines',
    '../package.json',
    '..%2Fpackage.json',
    '../../.env',
    'pm-surya-ghar-guidelines.pdf/../../package.json',
    'constructor',
    '__proto__',
  ])('answers 404 for "%s", and never reads another file', async (file) => {
    const res = await call(file)
    expect(res.status).toBe(404)
    expect(res.headers.get('content-type')).toBe('text/plain; charset=utf-8')
    expect(await res.text()).toBe('Not found')
  })
})
