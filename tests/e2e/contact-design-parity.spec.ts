import { expect, test, type Page } from '@playwright/test'
import { field, openContact, pickService, sendButton, snapContact } from '../helpers/contact'

// Final contact (T20): design/contact.html and the built page get the same actions, and everything a
// visitor can notice is compared: words, links, the roles a screen reader gets, error messages, where the
// keyboard focus goes, the phone dropdown, the success and failure screens. Pixels are compared in
// tests/visual/contact.spec.ts. The design file is only read. Test data is fake.

async function same(design: Page, built: Page, label: string) {
  const a = await snapContact(design)
  const b = await snapContact(built)
  for (const key of Object.keys(a) as Array<keyof typeof a>) expect(b[key], `${label}: ${key}`).toEqual(a[key])
}

const both = async (design: Page, built: Page, fn: (page: Page) => Promise<unknown>) => {
  await fn(design)
  await fn(built)
}
const submit = async (design: Page, built: Page) => {
  await both(design, built, (p) => sendButton(p).click())
  await design.waitForTimeout(150)
  await built.waitForTimeout(150)
}

for (const width of [1440, 390]) {
  test.describe(`at ${width}px`, () => {
    test('starts the same: words, links, fields, no errors', async ({ context }) => {
      const { design, built } = await openContact(context, width)
      await same(design, built, 'at the start')
    })

    test('checks every field the same way, in the same order, and moves focus the same way', async ({ context }) => {
      const { design, built } = await openContact(context, width)

      await submit(design, built) // everything empty: asks for the service first
      await same(design, built, 'empty form')

      await both(design, built, (p) => pickService(p, 'Solar'))
      await same(design, built, 'service chosen')
      await submit(design, built) // name is next
      await same(design, built, 'name missing')

      await both(design, built, (p) => field(p, 'name').fill('T'))
      await submit(design, built)
      await same(design, built, 'name too short')

      await both(design, built, async (p) => {
        await field(p, 'name').fill('Test Person')
        await field(p, 'mobile').fill('5000000000') // must start with 6 to 9
      })
      await submit(design, built)
      await same(design, built, 'mobile does not start with 6 to 9')

      await both(design, built, async (p) => {
        await field(p, 'mobile').fill('+91 90000-00000') // spaces, dashes and +91 are accepted
        await field(p, 'email').fill('test@')
      })
      await submit(design, built)
      await same(design, built, 'email wrong')

      await both(design, built, (p) => field(p, 'email').fill(''))
      await submit(design, built)
      await design.waitForTimeout(900)
      await built.waitForTimeout(900)
      await same(design, built, 'sent')
      expect((await snapContact(built)).okShown).toBe(true)
    })

    test('the thank-you screen carries the first name, the number and a WhatsApp link with the details', async ({ context }) => {
      const { design, built } = await openContact(context, width)
      await both(design, built, async (p) => {
        await pickService(p, 'Accounts')
        await field(p, 'name').fill('Test Person')
        await field(p, 'mobile').fill('9000000000')
      })
      await submit(design, built)
      await design.waitForTimeout(900)
      await built.waitForTimeout(900)
      await same(design, built, 'thank-you screen')
      const snap = await snapContact(built)
      expect(snap.ok?.[0]).toBe('Thank you, Test. We have your request.')
      expect(snap.ok?.[1]).toContain('+91')
      // the built WhatsApp message carries the name and the service (plan 15.3)
      const wa = decodeURIComponent((await built.locator('#contact .ok .acts a', { hasText: 'WhatsApp' }).getAttribute('href')) ?? '')
      expect(wa).toContain('Test Person')
      expect(wa).toContain('Accounts')
    })

    test('when sending fails, the details stay and the failure message offers WhatsApp and the phone', async ({ context }) => {
      const { design, built } = await openContact(context, width, 'fail')
      await both(design, built, async (p) => {
        await pickService(p, 'Websites')
        await field(p, 'name').fill('Test Person')
        await field(p, 'mobile').fill('9000000000')
        await field(p, 'message').fill('Test message')
      })
      await submit(design, built)
      await design.waitForTimeout(900)
      await built.waitForTimeout(900)
      await same(design, built, 'failure screen')
      const snap = await snapContact(built)
      expect(snap.ferr[0]).toBe(true)
      expect(snap.formShown).toBe(true)
      await expect(sendButton(built)).toHaveText('Try again')
      const wa = decodeURIComponent((await built.locator('#contact .ferr a', { hasText: 'WhatsApp' }).getAttribute('href')) ?? '')
      for (const part of ['Test Person', '9000000000', 'Websites', 'Test message']) expect(wa).toContain(part)
      await expect(field(built, 'name')).toHaveValue('Test Person')
      await expect(field(built, 'message')).toHaveValue('Test message')
    })

    test('a link with data-quote fills in the service and the message, the same way', async ({ context }) => {
      const { design, built } = await openContact(context, width)
      for (const page of [design, built]) {
        await page.evaluate(() => {
          const a = document.createElement('a')
          a.href = '#contact'
          a.id = 'test-quote'
          a.textContent = 'Ask'
          a.setAttribute('data-quote', '')
          a.dataset.service = 'drawings'
          a.dataset.message = 'Pricing: Drawings, Test plan'
          a.dataset.source = 'pricing'
          document.querySelector('#contact')!.before(a)
        })
        await page.locator('#test-quote').click()
      }
      // the prefill lands a moment after the click on both pages
      for (const page of [design, built]) await expect(field(page, 'message')).toHaveValue('Pricing: Drawings, Test plan')
      // the service pill is set a moment after the message on the built page, so wait for it too
      for (const page of [design, built]) {
        await expect(page.locator('#contact .tl', { hasText: 'Drawings' }).locator('input')).toBeChecked()
      }
      await same(design, built, 'after the quote link')
      await expect(field(built, 'message')).toHaveValue('Pricing: Drawings, Test plan')
      // a second press of the same link must not repeat the message
      for (const page of [design, built]) await page.locator('#test-quote').click()
      await expect(field(built, 'message')).toHaveValue('Pricing: Drawings, Test plan')
      await same(design, built, 'after pressing it again')
    })
  })
}

test.describe('the phone dropdown', () => {
  test('opens, moves, closes and shows the chosen service the same way, by mouse and keyboard', async ({ context }) => {
    const { design, built } = await openContact(context, 390)
    const spb = (p: Page) => p.locator('#contact .sp-btn')
    await both(design, built, (p) => spb(p).click())
    await same(design, built, 'open')
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowUp', 'End', 'Home', 'ArrowUp']) {
      await both(design, built, (p) => p.keyboard.press(key))
      await same(design, built, `after ${key}`)
    }
    await both(design, built, (p) => p.keyboard.press('Escape'))
    await same(design, built, 'after Escape (focus goes back to the button)')

    await both(design, built, (p) => spb(p).click())
    await both(design, built, (p) => p.locator('#contact [role="option"]', { hasText: 'Construction' }).click())
    await same(design, built, 'Construction chosen')

    await both(design, built, (p) => spb(p).click())
    await both(design, built, (p) => p.keyboard.press('Tab'))
    await same(design, built, 'Tab closes the list')

    await both(design, built, (p) => spb(p).click())
    await both(design, built, (p) => p.locator('#contact .ch').click())
    await same(design, built, 'a tap outside closes the list')

    await both(design, built, (p) => spb(p).click())
    await both(design, built, (p) => p.locator('#contact [role="option"]', { hasText: 'Other' }).click())
    await same(design, built, 'Other chosen (the long name style)')
  })
})

test.describe('the pills on wide screens', () => {
  test('arrow keys choose a service, the same way as in the design', async ({ context }) => {
    const { design, built } = await openContact(context, 1440)
    await both(design, built, (p) => p.locator('#contact .tl', { hasText: 'Solar' }).click())
    for (const key of ['ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp']) {
      await both(design, built, (p) => p.keyboard.press(key))
      await same(design, built, `after ${key}`)
    }
  })
})

// Where each part sits, measured from the top-left corner of the section, 1 px of difference allowed.
const PARTS = [
  '.ch > :first-child',
  '.ch .lead',
  '.ci > *',
  '.ci small',
  '.nx li',
  '.fm',
  '.fm legend',
  '.tl',
  '.tc',
  '.sp-btn',
  '.f label',
  '.in',
  '.ph em',
  '.fr',
  'textarea',
  'button[type=submit]',
  '.fine',
]

const boxes = (page: Page) =>
  page.evaluate((parts) => {
    const root = document.querySelector('#contact')!
    const origin = root.getBoundingClientRect()
    const out: Record<string, number[][]> = {}
    for (const sel of parts) {
      out[sel] = [...root.querySelectorAll(sel)].map((el) => {
        const r = el.getBoundingClientRect()
        // a part that is not shown (display: none) has no place; both pages must agree that it is hidden
        if (r.width === 0 && r.height === 0) return [0, 0, 0, 0]
        return [r.left - origin.left, r.top - origin.top, r.width, r.height].map((n) => Math.round(n * 10) / 10)
      })
    }
    return out
  }, PARTS)

for (const width of [1440, 1024, 390, 320]) {
  for (const state of ['empty', 'with errors']) {
    test(`every part sits within 1 px of the design at ${width}px (${state})`, async ({ context }) => {
      const { design, built } = await openContact(context, width)
      if (state === 'with errors') await submit(design, built)
      const a = await boxes(design)
      const b = await boxes(built)
      const problems: string[] = []
      for (const sel of PARTS) {
        if (a[sel].length !== b[sel].length) problems.push(`${sel}: design has ${a[sel].length}, built has ${b[sel].length}`)
        a[sel].forEach((box, i) =>
          box.forEach((n, k) => {
            if (b[sel][i] && Math.abs(n - b[sel][i][k]) > 1) {
              problems.push(`${sel} #${i} ${['left', 'top', 'width', 'height'][k]}: design ${n}, built ${b[sel][i][k]}`)
            }
          }),
        )
      }
      expect(problems, problems.slice(0, 15).join('\n')).toEqual([])
    })
  }
}

test('every link that opens a new tab keeps the opener closed', async ({ context }) => {
  const { built } = await openContact(context, 1440)
  const unsafe = await built.evaluate(() =>
    [...document.querySelectorAll<HTMLAnchorElement>('#contact a[target="_blank"]')]
      .filter((a) => !/noopener/.test(a.rel))
      .map((a) => a.href),
  )
  expect(unsafe).toEqual([])
})

// The design's rules for the three checked fields, tried with many inputs on both pages. Any input that one
// page accepts and the other refuses is a difference a visitor would meet.
test.describe('what each field accepts', () => {
  const errors = async (design: Page, built: Page, label: string) => {
    const a = (await snapContact(design)).fields.map((f) => f.error)
    const b = (await snapContact(built)).fields.map((f) => f.error)
    expect(b, label).toEqual(a)
  }

  test('mobile numbers', async ({ context }) => {
    const { design, built } = await openContact(context, 1440)
    await both(design, built, async (p) => {
      await pickService(p, 'Solar')
      await field(p, 'name').fill('Test Person')
      // a wrong email keeps the form from being sent, so only the mobile box decides the outcome
      await field(p, 'email').fill('bad')
    })
    const phones = [
      '9000000000',
      '+919000000000',
      '919000000000',
      '09000000000',
      '90000 00000',
      '90000-00000',
      '+91 90000 00000',
      '+91-90000-00000',
      '900000000',
      '90000000000',
      '5000000000',
      '6000000000',
      '8999999999',
      'abcdefghij',
      '9000000000a',
      '+91 5000000000',
      '0919000000000',
      ' 9000000000 ',
      '',
    ]
    for (const phone of phones) {
      await both(design, built, (p) => field(p, 'mobile').fill(phone))
      await submit(design, built)
      await errors(design, built, `mobile ${JSON.stringify(phone)}`)
    }
  })

  test('email addresses and names', async ({ context }) => {
    const { design, built } = await openContact(context, 1440)
    await both(design, built, async (p) => {
      await pickService(p, 'Solar')
      await field(p, 'mobile').fill('9000000000')
    })
    for (const name of ['', ' ', 'A', 'Al', ' Al ', 'Test Person', 'a'.repeat(81)]) {
      await both(design, built, (p) => field(p, 'name').fill(name))
      await both(design, built, (p) => field(p, 'email').fill('bad')) // keep the form from being sent
      await submit(design, built)
      await errors(design, built, `name ${JSON.stringify(name.slice(0, 12))}`)
    }
    await both(design, built, (p) => field(p, 'name').fill('Test Person'))
    for (const email of ['a@b.co', 'a@b', '@b.co', 'a b@c.co', 'test@example.com', 'test@example', 'a@@b.co', '  test@example.com  ']) {
      await both(design, built, (p) => field(p, 'email').fill(email))
      await both(design, built, (p) => field(p, 'mobile').fill('1')) // keep the form from being sent
      await submit(design, built)
      await errors(design, built, `email ${JSON.stringify(email)}`)
    }
  })

  test('the built page also refuses an address like a@b.c (the design accepts it; the server check is the stricter one)', async ({
    context,
  }) => {
    const { built } = await openContact(context, 1440)
    await pickService(built, 'Solar')
    await field(built, 'name').fill('Test Person')
    await field(built, 'mobile').fill('9000000000')
    await field(built, 'email').fill('a@b.c')
    await sendButton(built).click()
    await expect(built.locator('#contact .er', { hasText: 'Check the email address' })).toBeVisible()
  })
})
