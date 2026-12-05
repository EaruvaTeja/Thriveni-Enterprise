import { expect, test } from '@playwright/test'

const WIDTHS = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440]

for (const width of WIDTHS) {
  test(`floating icons stack vertically with labels correctly placed at ${width}px`, async ({ page }) => {
    const height = width <= 430 ? 844 : width <= 1024 ? 1024 : 900
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/', { waitUntil: 'networkidle' })

    const group = page.getByRole('group', { name: 'Quick links' })
    await expect(group).toBeVisible()

    const layout = await group.evaluate((element) => {
      const contact = element.querySelector<HTMLElement>('.fc-chat')
      const whatsapp = element.querySelector<HTMLElement>('.fc-wa')
      const contactItem = contact?.closest<HTMLElement>('.fc-item')
      const whatsappItem = whatsapp?.closest<HTMLElement>('.fc-item')
      if (!contact || !whatsapp || !contactItem || !whatsappItem) {
        throw new Error('Both floating links and their label containers must be present')
      }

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

    // The wrapper is only for positioning; each circle keeps its own original surface.
    expect(layout.display).toBe('flex')
    expect(layout.direction).toBe('column')
    expect(layout.gap).toBe('8px')
    expect(layout.padding).toBe('0px')
    expect(layout.background).toBe('rgba(0, 0, 0, 0)')
    expect(layout.borderWidth).toBe('0px')
    expect(layout.borderStyle).toBe('none')
    expect(layout.shadow).toBe('none')
    expect(layout.backdrop).toBe('none')

    for (const icon of [layout.contact, layout.whatsapp]) {
      expect(icon.width).toBe(46)
      expect(icon.height).toBe(46)
      expect(icon.radius).toBe('50%')
      expect(icon.background).not.toBe('rgba(0, 0, 0, 0)')
      expect(icon.shadow).not.toBe('none')
    }

    // Chat/Contact is above WhatsApp; the pair is vertically aligned and fits the viewport.
    expect(layout.contact.left).toBe(layout.whatsapp.left)
    expect(layout.contact.right).toBe(layout.whatsapp.right)
    expect(layout.contact.bottom).toBeLessThanOrEqual(layout.whatsapp.top)
    expect(Math.abs(layout.whatsapp.top - layout.contact.bottom - 8)).toBeLessThanOrEqual(1)
    expect(layout.wrapper.left).toBe(layout.contact.left)
    expect(layout.wrapper.right).toBe(layout.contact.right)
    expect(layout.wrapper.top).toBe(layout.contact.top)
    expect(layout.wrapper.bottom).toBe(layout.whatsapp.bottom)
    expect(layout.wrapper.height).toBe(100)

    const expectedRightInset = Math.max(16, Math.min(width * 0.04, 40)) + 3
    expect(Math.abs(layout.viewportWidth - layout.whatsapp.right - expectedRightInset)).toBeLessThanOrEqual(1)
    expect(Math.abs(layout.viewportHeight - layout.wrapper.bottom - 20)).toBeLessThanOrEqual(1)
    expect(layout.wrapper.left).toBeGreaterThanOrEqual(0)
    expect(layout.wrapper.right).toBeLessThanOrEqual(layout.viewportWidth)

    const contactItem = page.locator('.fc-item').nth(0)
    const contactLink = contactItem.locator('.fc-chat')
    const contactTip = contactItem.locator('.fc-tip')
    await expect(contactTip).toHaveText('Contact us')
    await contactLink.hover()
    await expect(contactTip).toHaveCSS('opacity', '1')
    const waitForTooltipGap = async (button: typeof contactLink, tip: typeof contactTip) => {
      await expect
        .poll(async () => {
          const buttonBox = await button.boundingBox()
          const tipBox = await tip.boundingBox()
          if (!buttonBox || !tipBox) return Number.POSITIVE_INFINITY
          return Math.abs(buttonBox.x - (tipBox.x + tipBox.width) - 14)
        }, { timeout: 2500 })
        .toBeLessThanOrEqual(1)
    }

    // Wait for hover motion to settle, then measure the visual gap from the scaled/lifted circle.
    await waitForTooltipGap(contactLink, contactTip)
    const settledContactTipBox = await contactTip.boundingBox()
    const settledContactBox = await contactLink.boundingBox()
    expect(settledContactTipBox).not.toBeNull()
    expect(settledContactBox).not.toBeNull()
    expect(Math.abs(settledContactBox!.x - (settledContactTipBox!.x + settledContactTipBox!.width) - 14)).toBeLessThanOrEqual(1)
    expect(Math.abs((settledContactBox!.y + settledContactBox!.height / 2) - (settledContactTipBox!.y + settledContactTipBox!.height / 2))).toBeLessThanOrEqual(1)

    // Move the pointer away so keyboard focus alone is responsible for showing the tooltip.
    await page.mouse.move(0, 0)
    await contactLink.focus()
    await expect(contactTip).toHaveCSS('opacity', '1')
    await waitForTooltipGap(contactLink, contactTip)

    const whatsappItem = page.locator('.fc-item').nth(1)
    const whatsappLink = whatsappItem.locator('.fc-wa')
    const whatsappTip = whatsappItem.locator('.fc-tip')
    await expect(whatsappTip).toHaveText('WhatsApp us')
    await whatsappLink.hover()
    await expect(whatsappTip).toHaveCSS('opacity', '1')
    await waitForTooltipGap(whatsappLink, whatsappTip)
    const settledWhatsAppTipBox = await whatsappTip.boundingBox()
    const settledWhatsAppBox = await whatsappLink.boundingBox()
    expect(settledWhatsAppTipBox).not.toBeNull()
    expect(settledWhatsAppBox).not.toBeNull()
    expect(Math.abs(settledWhatsAppBox!.x - (settledWhatsAppTipBox!.x + settledWhatsAppTipBox!.width) - 14)).toBeLessThanOrEqual(1)
    expect(Math.abs((settledWhatsAppBox!.y + settledWhatsAppBox!.height / 2) - (settledWhatsAppTipBox!.y + settledWhatsAppTipBox!.height / 2))).toBeLessThanOrEqual(1)

    await page.mouse.move(0, 0)
    await whatsappLink.focus()
    await expect(whatsappTip).toHaveCSS('opacity', '1')
    await waitForTooltipGap(whatsappLink, whatsappTip)
  })
}
