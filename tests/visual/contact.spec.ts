import { expect, test } from '@playwright/test'
import { openContact, sendButton } from '../helpers/contact'
import { WIDTHS, expectSameLook, settle } from './compare'

// Final contact (T20): the built "Tell us what you need" section against design/contact.html. Two states are
// compared: the empty form (how the page starts) and the form after "Request a callback" is pressed with
// nothing filled in (every error line showing). Limit 0.3%, as for the hero, services and footer.

for (const width of WIDTHS) {
  for (const state of ['empty', 'errors']) {
    test(`contact matches the design at ${width}px (${state})`, async ({ context }, info) => {
      const { design, built } = await openContact(context, width)
      // hide what later tasks add on purpose: the sticky header and the floating pill
      await built.addStyleTag({ content: '[data-added],[data-sticky]{display:none!important}' })
      await settle(design, built)

      if (state === 'errors') {
        await sendButton(design).click()
        await sendButton(built).click()
        await expect(built.locator('#contact .er').first()).toBeVisible()
        await settle(design, built)
      }

      // park the pointer and the focus ring: the click above left the pointer on the button
      await design.mouse.move(0, 0)
      await built.mouse.move(0, 0)
      for (const page of [design, built]) await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())

      // Same trick as the services compare: give the built section the design's fraction of a pixel at its top.
      const fraction = (page: typeof design) =>
        page.evaluate(() => {
          const top = document.getElementById('contact')!.getBoundingClientRect().top + window.scrollY
          return top - Math.floor(top)
        })
      const want = await fraction(design)
      await built.evaluate(() => {
        const el = document.getElementById('contact')!
        el.style.position = 'relative'
        el.style.top = '0px'
      })
      const have = await fraction(built)
      await built.evaluate((shift) => {
        document.getElementById('contact')!.style.top = `${shift}px`
      }, want - have)

      const scratch = await context.newPage()
      const a = await design.locator('#contact').screenshot()
      const b = await built.locator('#contact').screenshot()
      await expectSameLook(a, b, `contact-${state}-${width}`, scratch, info)
    })
  }
}
