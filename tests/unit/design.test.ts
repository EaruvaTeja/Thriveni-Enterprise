import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Fingerprints of the files Teja approved. Change one only when Teja approves a new design.
const APPROVED = {
  'design/hero.html': 'd5b589255e4717b2b08455293bb6c0890eb1c67f0fc3d49a7181a7c28e3f7bf7',
  'design/footer.html': '1702b67e6f46e214f3fc3df96f527b16961964d9eb062b04cac06e37d0559a00',
  'design/services.html': '5e1bd091f6ecd6d828bafaa7885743cef0eeda7ed7b787f2f4407de1ec3206da',
  'design/pricing.html': 'ba8d487dec3438ba79b417ea3e97b8d039c669829c58fc12e24969b3f2fb84f6',
  'design/about.html': '9b5b0a78831621910ff8f6b17b393fdf3e880c753d81b43a8cd8426c1d08aa06',
  'design/contact.html': '3ded3024a3150b1474de892abca8f35ec73fb196a2afe24eba69a5f3f49a6e83',
}

describe('approved design files', () => {
  for (const [file, fingerprint] of Object.entries(APPROVED)) {
    it(file + ' is unchanged', () => {
      const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
      expect(createHash('sha256').update(text).digest('hex')).toBe(fingerprint)
    })
  }
})
