import { expect, test } from '@playwright/test'

// F9 About pictures. The hero picture sits on the page with no card (no frame, radius, shadow or background).
// Every About picture is not draggable or selectable, and shows the not-allowed cursor.

for (const width of [1440, 390]) {
  test.describe(`at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } })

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

    test('every About picture is not draggable and shows the not-allowed cursor', async ({ page }) => {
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
        expect(style.cursor, `picture ${i} cursor`).toBe('not-allowed')
        expect(style.userDrag, `picture ${i} user-drag`).toBe('none')
      }
    })
  })
}
