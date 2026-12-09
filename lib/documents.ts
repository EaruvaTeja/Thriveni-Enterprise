import path from 'node:path'

// F8.8: the official PDFs the government support card links to. The route /documents/<file> serves only the files
// listed here, under the names listed here, so a request cannot reach any other file (no path from the URL is used
// to open a file). The copies in content/documents/ are the files in Docs/official-sources/, unchanged.

export type OfficialDocument = {
  /** The file name the link uses: /documents/<file>. */
  file: string
  /** The file on disk, relative to the project root. */
  path: string
  /** The name the browser suggests when the visitor saves the PDF. */
  saveAs: string
  /** What the PDF is, for the page's own text. */
  title: string
}

export const OFFICIAL_DOCUMENTS: readonly OfficialDocument[] = [
  {
    file: 'pm-surya-ghar-guidelines.pdf',
    path: 'content/documents/pm-surya-ghar-guidelines.pdf',
    saveAs: 'PM Surya Ghar guidelines (MNRE).pdf',
    title: 'MNRE guidelines for PM Surya Ghar',
  },
  {
    file: 'tgerc-tariff-fy-2026-27.pdf',
    path: 'content/documents/tgerc-tariff-fy-2026-27.pdf',
    saveAs: 'TGERC tariff schedule FY 2026-27.pdf',
    title: 'TGERC tariff schedule for FY 2026-27',
  },
]

/** The entry for a requested file name, or undefined when the name is not on the list. */
export function officialDocument(file: string): OfficialDocument | undefined {
  return OFFICIAL_DOCUMENTS.find((doc) => doc.file === file)
}

/** The project root: where content/documents/ is, both in the test run and in the build. */
export const PROJECT_ROOT = process.cwd()

export const absoluteDocumentPath = (doc: OfficialDocument) => path.join(PROJECT_ROOT, doc.path)
