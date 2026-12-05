import { expect, test } from '@playwright/test'

const WIDTHS = [320, 390, 768, 1024, 1440]

for (const width of WIDTHS) {
  test(`floating icons are independent horizontal circles at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/', { waitUntil: 'networkidle' })

    const group = page.getByRole('group', { name: 'Quick links' })
    await expect(group).toBeVisible()

    const layout = await group.evaluate((element) => {
      const contact = element.querySelector<HTMLElement>('.fc-chat')
      const whatsapp = element.querySelector<HTMLElement>('.fc-wa')
      if (!contact || !whatsapp) throw new Error('Both floating links must be present')

      const wrapperStyle = getComputedStyle(element)
      const contactStyle = getComputedStyle(contact)
      const whatsappStyle = getComputedStyle(whatsapp)
      const rect = (node: HTMLElement) => {
        const box = node.getBoundingClientRect()
        return {
          left: box.left,
          right: box.right,
          top: box.top,
          bottom: box.bottom,
          width: box.width,
          height: box.height,
        }
      }

      return {
        display: wrapperStyle.display,
        direction: wrapperStyle.flexDirection,
        gap: wrapperStyle.gap,
        padding: wrapperStyle.padding,
        background: wrapperStyle.backgroundColor,
        borderWidth: wrapperStyle.borderTopWidth,
        borderStyle: wrapperStyle.borderTopStyle,
        shadow: wrapperStyle.boxShadow,
        backdrop: wrapperStyle.backdropFilter,
        wrapper: rect(element as HTMLElement),
        contact: {
          ...rect(contact),
          radius: contactStyle.borderRadius,
          background: contactStyle.backgroundColor,
          shadow: contactStyle.boxShadow,
        },
        whatsapp: {
          ...rect(whatsapp),
          radius: whatsappStyle.borderRadius,
          background: whatsappStyle.backgroundColor,
          shadow: whatsappStyle.boxShadow,
        },
        viewportWidth: document.documentElement.clientWidth,
        viewportHeight: window.innerHeight,
      }
    })

    expect(layout.display).toBe('flex')
    expect(layout.direction).toBe('row')
    expect(layout.gap).toBe('8px')
    expect(layout.padding).toBe('0px')
    expect(layout.background).toBe('rgba(0, 0, 0, 0)')
    expect(layout.borderWidth).toBe('0px')
    expect(layout.borderStyle).toBe('none')
    expect(layout.shadow).toBe('none')
    expect(layout.backdrop).toBe('none')

    expect(layout.contact.width).toBe(46)
    expect(layout.contact.height).toBe(46)
    expect(layout.whatsapp.width).toBe(46)
    expect(layout.whatsapp.height).toBe(46)
    expect(layout.contact.radius).toBe('50%')
    expect(layout.whatsapp.radius).toBe('50%')
    expect(layout.contact.background).not.toBe('rgba(0, 0, 0, 0)')
    expect(layout.whatsapp.background).not.toBe('rgba(0, 0, 0, 0)')
    expect(layout.contact.shadow).not.toBe('none')
    expect(layout.whatsapp.shadow).not.toBe('none')

    expect(layout.contact.right).toBeLessThanOrEqual(layout.whatsapp.left)
    expect(Math.abs(layout.contact.top - layout.whatsapp.top)).toBeLessThanOrEqual(1)
    expect(layout.wrapper.left).toBe(layout.contact.left)
    expect(layout.wrapper.right).toBe(layout.whatsapp.right)
    expect(layout.wrapper.top).toBe(layout.contact.top)
    expect(layout.wrapper.bottom).toBe(layout.contact.bottom)

    const expectedRightInset = Math.max(16, Math.min(width * 0.04, 40)) + 7
    expect(Math.abs(layout.viewportWidth - layout.whatsapp.right - expectedRightInset)).toBeLessThanOrEqual(1)
    expect(Math.abs(layout.viewportHeight - layout.wrapper.bottom - 20)).toBeLessThanOrEqual(1)
    expect(layout.wrapper.left).toBeGreaterThanOrEqual(0)
    expect(layout.wrapper.right).toBeLessThanOrEqual(layout.viewportWidth)
  })
}
