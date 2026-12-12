import { expect, test } from '@playwright/test'
import { WIDTHS, expectSameLook, openBoth, settle } from './compare'

// Final services (T18): the built "Start from what you want" and "What we do" sections against
// design/services.html. Every service is compared in its open state at all four target widths.
// Limit 0.3%, as for the hero and footer.
// F21 R-07: each section is its own test, so a failure names the section.

const SERVICES = ['solar', 'construction', 'drawings', 'accounts', 'websites'] as const
const SECTIONS = ['start', 'services'] as const

for (const width of WIDTHS) {
  for (const open of SERVICES) {
    for (const section of SECTIONS) {
      test(`${section} section matches the design at ${width}px with ${open} open`, async ({ context }, info) => {
        const design = await context.newPage()
        const built = await context.newPage()
        await openBoth(design, built, 'design/services.html', width)
        // hide what later tasks add on purpose: the sticky header and the floating pill
        await built.addStyleTag({ content: '[data-added],[data-sticky]{display:none!important}' })
        await settle(design, built)

        if (open !== 'solar') {
          await design.locator(`#rail .rb[data-k="${open}"]`).click()
          await built.locator(`#rail .rb[data-k="${open}"]`).click()
          await settle(design, built)
        }

        await expect(built.locator('#start'), 'the page needs a section with id start').toHaveCount(1)
        // The pointer stays where the click left it and would light up a card on one page only.
        await design.mouse.move(0, 0)
        await built.mouse.move(0, 0)
        const scratch = await context.newPage()
        // The built section sits below the hero, so its top can fall between two pixels in another place than
        // the design's, and the text is drawn half a pixel off. Move the built section so that its top has the
        // same fraction of a pixel as the design's. The section itself is not changed.
        const fraction = (page: typeof design) =>
          page.evaluate((id) => {
            const top = document.getElementById(id)!.getBoundingClientRect().top + window.scrollY
            return top - Math.floor(top)
          }, section)
        const want = await fraction(design)
        await built.evaluate((id) => {
          const el = document.getElementById(id)!
          el.style.position = 'relative'
          el.style.top = '0px'
        }, section)
        const have = await fraction(built)
        await built.evaluate(([id, shift]) => {
          document.getElementById(id as string)!.style.top = `${shift}px`
        }, [section, want - have] as const)
        const a = await design.locator(`#${section}`).screenshot()
        const b = await built.locator(`#${section}`).screenshot()
        await expectSameLook(a, b, `services-${section}-${open}-${width}`, scratch, info)
      })
    }
  }
}
