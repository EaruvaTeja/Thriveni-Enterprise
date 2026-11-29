import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Fingerprints of the files Teja approved. Change one only when Teja approves a new design.
const APPROVED = {
  'design/hero.html': 'fdf4615862ff9db2a4aaa79d79860042bc444721593bcad39ad0f7c5a07ab232',
  'design/footer.html': '415a225bd458d43a0cb1eb9e5f6357af6a7d615afc441f42987104a50d91fa24',
}

describe('approved design files', () => {
  for (const [file, fingerprint] of Object.entries(APPROVED)) {
    it(file + ' is unchanged', () => {
      const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
      expect(createHash('sha256').update(text).digest('hex')).toBe(fingerprint)
    })
  }
})
