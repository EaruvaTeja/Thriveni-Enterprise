import { expect, test } from '@playwright/test'
import { ABOUT_PHOTOS_SHOWN } from '../../content/about'

// F18: the About pictures are shown (ABOUT_PHOTOS_SHOWN is true, approved by Teja), so these
// checks run again when the flag is turned on.

// F9 About pictures. The hero picture sits on the page with no card (no frame, radius, shadow or background).
// Every About picture is not draggable or selectable, and shows the not-allowed cursor.

for (const width of [1440, 390]) {
  test.describe(`at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } })
    test.skip(!ABOUT_PHOTOS_SHOWN, 'About pictures are hidden (ABOUT_PHOTOS_SHOWN is false)')

    test('the hero picture has no card look', async ({ page }) => {
      await page.goto('/')
      const hero = page.locator('#about .hero-art')
      await expect(hero).toBeVisible()
      const style = await hero.evaluate((el) => {
        const s = getComputedStyle(el)
        return {
          borderTop: s.borderTopWidth,
          radius: s.borderTopLeftRadius,
          shadow: s.boxShadow,
          background: s.backgroundImage,
          backgroundColor: s.backgroundColor,
        }
      })
      expect(style.borderTop).toBe('0px')
      expect(style.radius).toBe('0px')
      expect(style.shadow).toBe('none')
      expect(style.background).toBe('none')
      expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)')
    })

    test('every About picture is not draggable; the cursor is normal on hover and not-allowed only while pressed', async ({ page }) => {
      await page.goto('/')
      const pictures = page.locator('#about img')
      const count = await pictures.count()
      expect(count).toBe(4) // the hero and the three plan pictures
      for (let i = 0; i < count; i++) {
        const img = pictures.nth(i)
        await img.scrollIntoViewIfNeeded()
        await expect(img).toHaveAttribute('draggable', 'false')
        const style = await img.evaluate((el) => {
          const s = getComputedStyle(el)
          return { userSelect: s.userSelect, cursor: s.cursor, userDrag: s.getPropertyValue('-webkit-user-drag') }
        })
        expect(style.userSelect, `picture ${i} user-select`).toBe('none')
        expect(style.cursor, `picture ${i} cursor on hover`).toBe('default')
        expect(style.userDrag, `picture ${i} user-drag`).toBe('none')
        // a press (and a drag) shows the not-allowed cursor; releasing brings the normal one back
        const box = await img.boundingBox()
        if (!box) throw new Error(`picture ${i} has no box`)
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        await page.mouse.down()
        expect(await img.evaluate((el) => getComputedStyle(el).cursor), `picture ${i} cursor while pressed`).toBe('not-allowed')
        await page.mouse.move(box.x + box.width / 2 + 60, box.y + box.height / 2 + 20, { steps: 4 })
        expect(await img.evaluate((el) => getComputedStyle(el).cursor), `picture ${i} cursor while dragged`).toBe('not-allowed')
        await page.mouse.up()
        expect(await img.evaluate((el) => getComputedStyle(el).cursor), `picture ${i} cursor after release`).toBe('default')
      }
    })
  })
}

// F21 R-04: the screenshot checks hide the About pictures on both sides, so this checks that each one really loads.
test.describe('the About pictures load', () => {
  test.use({ viewport: { width: 1440, height: 900 } })
  test.skip(!ABOUT_PHOTOS_SHOWN, 'About pictures are hidden (ABOUT_PHOTOS_SHOWN is false)')

  test('all four About pictures have loaded with a real size, not broken', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const pictures = page.locator('#about img')
    expect(await pictures.count(), 'About pictures on the page').toBe(4)
    // The later pictures are lazy-loaded: scroll each one into view, as a visitor would, then wait for it.
    for (let i = 0; i < 4; i++) {
      const picture = pictures.nth(i)
      await picture.scrollIntoViewIfNeeded()
      await expect
        .poll(() => picture.evaluate((el) => (el as HTMLImageElement).naturalWidth > 0), {
          message: `About picture ${i + 1} has loaded`,
        })
        .toBe(true)
      const [w, h] = await picture.evaluate((el) => [(el as HTMLImageElement).naturalWidth, (el as HTMLImageElement).naturalHeight])
      expect(w, `About picture ${i + 1} width`).toBeGreaterThan(0)
      expect(h, `About picture ${i + 1} height`).toBeGreaterThan(0)
    }
  })
})
