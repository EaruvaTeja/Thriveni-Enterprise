import { expect, test } from "@playwright/test"

// F18: the brand files from the kit are served, linked from the page, and every picture on the home page
// has alt text and a fixed size. Pictures below the fold are lazy-loaded.

const ASSETS: Array<[string, RegExp]> = [
  ["/favicon.ico", /icon|image\/x-icon|vnd\.microsoft/],
  ["/icon.svg", /image\/svg\+xml/],
  ["/apple-icon.png", /image\/png/],
  ["/opengraph-image.png", /image\/png/],
  ["/twitter-image.png", /image\/png/],
]

test.describe("brand assets (F18)", () => {
  for (const [path, type] of ASSETS) {
    test(`${path} is served as an image`, async ({ request }) => {
      const res = await request.get(path)
      expect(res.status()).toBe(200)
      expect(res.headers()["content-type"]).toMatch(type)
      expect((await res.body()).length).toBeGreaterThan(100)
    })
  }

  test("the page links the icons and the social image", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" })
    await expect(page.locator('link[rel="icon"][href*="icon.svg"], link[rel="icon"][href*="favicon.ico"]').first()).toHaveCount(1)
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1)
    const og = await page.locator('meta[property="og:image"]').first().getAttribute("content")
    expect(og, "og:image must be an absolute address").toMatch(/^https?:\/\//)
    expect(og).toMatch(/\/opengraph-image\.png(\?|$)/) // Next adds a cache query string
    await expect(page.locator('meta[name="twitter:image"]')).toHaveCount(1)
  })

  test("the About pictures show; the work section and reviews stay hidden (F18, F19.4)", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" })
    // Teja (11 December 2026): the four About pictures stay. WORK_PHOTOS is empty and REVIEWS is empty: no work or review shows.
    await expect(page.locator('#about img[src*="/images/about-"]')).toHaveCount(4)
    await expect(page.locator("#work")).toHaveCount(0)
    // Reviews have no written permission yet (REVIEWS is empty): the section stays hidden on the first deploy.
    await expect(page.locator("#reviews")).toHaveCount(0)
  })

  test("every picture on the home page has alt text and a fixed size", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 }) // F21 E-A22: the comment below relies on this height
    await page.goto("/", { waitUntil: "networkidle" })
    const imgs = await page.locator("img").evaluateAll((els) =>
      els.map((el) => ({
        src: el.getAttribute("src"),
        alt: el.getAttribute("alt"),
        width: el.getAttribute("width"),
        height: el.getAttribute("height"),
        loading: el.getAttribute("loading"),
        priority: el.getAttribute("fetchpriority"),
        top: Math.round(el.getBoundingClientRect().top + window.scrollY),
      })),
    )
    // The About pictures are hidden (F18), so the page may have no pictures at all; each one that shows must still pass.
    for (const img of imgs) {
      expect(img.alt, `alt on ${img.src}`).not.toBeNull()
      expect(img.width, `width on ${img.src}`).not.toBeNull()
      expect(img.height, `height on ${img.src}`).not.toBeNull()
    }
    // below the first screen (the viewport height is 900 px here), pictures are lazy-loaded.
    // The About hero is marked high priority on purpose (fetchPriority), so it is not lazy.
    for (const img of imgs.filter((i) => i.top > 900 && i.priority !== "high")) {
      expect(img.loading, `lazy on ${img.src}`).toBe("lazy")
    }
  })
})
