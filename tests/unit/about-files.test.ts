import { existsSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

// F20 (closes R4 from F9): every About picture the page uses exists in public/, is a JPG, and is at most 200 KB.
const root = join(__dirname, "..", "..")
const source = readFileSync(join(root, "components", "sections", "about.tsx"), "utf8")
const content = readFileSync(join(root, "content", "about.ts"), "utf8")
const paths = [
  ...new Set([...source.matchAll(/\/images\/about-[a-z]+\.[a-z]+/g), ...content.matchAll(/\/images\/about-[a-z]+\.[a-z]+/g)].map((m) => m[0])),
]

describe("About pictures (F20)", () => {
  it("the page names the four About pictures", () => {
    expect(paths.sort()).toEqual([
      "/images/about-accounts.jpg",
      "/images/about-build.jpg",
      "/images/about-hero.jpg",
      "/images/about-plans.jpg",
    ])
  })

  for (const path of paths) {
    it(`${path} exists, is a JPG, and is at most 200 KB`, () => {
      const file = join(root, "public", path)
      expect(existsSync(file), `${file} is missing`).toBe(true)
      expect(path.endsWith(".jpg")).toBe(true)
      // a real JPEG starts with the bytes FF D8 FF, so a renamed file of another type fails
      const head = readFileSync(file).subarray(0, 3)
      expect([...head]).toEqual([0xff, 0xd8, 0xff])
      expect(statSync(file).size).toBeLessThanOrEqual(200 * 1024)
    })
  }
})
