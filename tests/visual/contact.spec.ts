import { expect, test } from '@playwright/test'
import { openContact, sendButton } from '../helpers/contact'
import { WIDTHS, expectSameLook, settle } from './compare'

// Final contact (T20): the built "Tell us what you need" section against design/contact.html. Two states are
// compared at every width: the empty form (how the page starts) and the form after "Request a callback" is pressed
// with nothing filled in (every error line showing). Below 768 px a third state, the open service dropdown, is
// compared too. Limit 0.3%, as for the hero, services and footer.

for (const width of WIDTHS) {
  // The service dropdown is the phone control (the pills are shown from 768 px), so it is compared on phones only
  for (const state of width < 768 ? ['empty', 'errors', 'dropdown'] : ['empty', 'errors']) {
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

      if (state === 'dropdown') {
        // F16: the service dropdown open, the same way on both pages (the design's own list, the built one's)
        // DOM clicks, as for the hero tabs: a mouse click can be blocked by the page's own floating controls
        await design.locator('#spb').evaluate((el: HTMLElement) => el.click())
        await built.locator('#contact .sp-btn').evaluate((el: HTMLElement) => el.click())
        await expect(built.locator('#contact .spl').first()).toBeVisible()
        await settle(design, built)
      }

      // park the pointer and the focus ring: the click above left the pointer on the button. The open dropdown
      // is the state under test, so its focus is left alone.
      await design.mouse.move(0, 0)
      await built.mouse.move(0, 0)
      if (state !== 'dropdown') {
        for (const page of [design, built]) await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
      }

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
