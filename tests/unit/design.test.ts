import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Fingerprints of the files Teja approved. Change one only when Teja approves a new design.
const APPROVED = {
  'design/hero.html': 'd5b589255e4717b2b08455293bb6c0890eb1c67f0fc3d49a7181a7c28e3f7bf7',
  'design/footer.html': '1702b67e6f46e214f3fc3df96f527b16961964d9eb062b04cac06e37d0559a00',
}

describe('approved design files', () => {
  for (const [file, fingerprint] of Object.entries(APPROVED)) {
    it(file + ' is unchanged', () => {
      const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
      expect(createHash('sha256').update(text).digest('hex')).toBe(fingerprint)
    })
  }
})
