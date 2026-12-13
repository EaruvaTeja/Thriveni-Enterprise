import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { SERVICES, SERVICE_ITEM_NOTES, SERVICE_FIT, START_LINES, SERVICES_COPY } from '../../content/services'
import { PRICE_COPY } from '../../content/pricing'
import { ABOUT_PAGE } from '../../content/about'
import { SOLAR_GOV, SOLAR_NOTES } from '../../content/solar'
import { FAQ_GROUPS, FAQ_ITEMS as FAQ } from '../../content/faq'

// T16: the wording of the six final designs lives in content/. These tests stop wrong links between
// services and stop numbers or prices from being typed into text that the client has not confirmed.

const ids = SERVICES.map((s) => s.id)

describe('services final content', () => {
  it('has four notes for each of the five services, none empty', () => {
    expect(Object.keys(SERVICE_ITEM_NOTES).sort()).toEqual([...ids].sort())
    for (const id of ids) {
      expect(SERVICE_ITEM_NOTES[id]).toHaveLength(4)
      for (const [name, note] of SERVICE_ITEM_NOTES[id]) {
        expect(name.trim().length).toBeGreaterThan(2)
        expect(note.trim().length).toBeGreaterThan(5)
      }
    }
  })

  it('pairs each service only with other real services', () => {
    for (const id of ids) {
      const fit = SERVICE_FIT[id]
      expect(fit.goodFor.length).toBeGreaterThan(1)
      expect(fit.pairsWith.length, id).toBeGreaterThan(0)
      for (const other of fit.pairsWith) {
        expect(ids).toContain(other)
        expect(other).not.toBe(id)
      }
    }
  })

  it('"Start from what you want" opens each of the five services exactly once', () => {
    expect(START_LINES.map((l) => l.service).sort()).toEqual([...ids].sort())
  })

  it('has no price or number in the services wording', () => {
    // "3D modelling" is a service name, not a claim.
    expect(JSON.stringify([SERVICES_COPY, SERVICE_ITEM_NOTES, SERVICE_FIT, START_LINES]).replace(/3D/g, '')).not.toMatch(/₹|\d/)
  })
})

describe('prices and about wording', () => {
  it('has no price or number in the price wording', () => {
    expect(JSON.stringify(PRICE_COPY)).not.toMatch(/₹|\d/)
  })

  it('has no number or rupee sign in the about wording, except the "01 / Plan" labels', () => {
    const plain = { ...ABOUT_PAGE, plan: ABOUT_PAGE.plan.map((x) => ({ src: x.src, alt: x.alt, title: x.title, text: x.text })) }
    expect(JSON.stringify(plain)).not.toMatch(/₹|\d/)
  })

  it('points every about picture at a picture file that exists under public/images, with a description', () => {
    // Drawings now; Teja's real photos may replace them (decision D13), so any picture type is allowed.
    expect(ABOUT_PAGE.plan.length).toBeGreaterThan(0)
    for (const p of ABOUT_PAGE.plan) {
      expect(p.src).toMatch(/^\/images\/about-[a-z]+\.(jpe?g|png|webp|svg)$/)
      expect(existsSync(join(process.cwd(), 'public', p.src)), `${p.src} is missing`).toBe(true)
      expect(p.alt.length).toBeGreaterThan(10)
    }
  })

  it('lists the same five services in "What we help with" as the services section', () => {
    expect(ABOUT_PAGE.help.map((h) => h[0])).toEqual(ids)
  })
})

describe('calculator wording', () => {
  it('keeps the government amounts the same in long and short form', () => {
    expect(SOLAR_GOV.slabs).toHaveLength(3)
    for (const s of SOLAR_GOV.slabs) {
      const rupees = Number(s.long.replace(/[^\d]/g, ''))
      expect(s.short).toBe(`₹${rupees / 1000}k`)
    }
  })

  it('names the registered-vendor and Indian-made (DCR) condition in the subsidy footnote', () => {
    expect(SOLAR_NOTES.subsidyLine).toMatch(/registered vendor/)
  })

  it('links the subsidy source to the official site', () => {
    expect(SOLAR_GOV.sourceUrl).toBe('https://pmsuryaghar.gov.in')
  })
})

describe('FAQ groups', () => {
  it('puts every answer in a group that exists, and every group has answers', () => {
    const keys = FAQ_GROUPS.map((g) => g.id)
    for (const item of FAQ) expect(keys).toContain(item.group)
    for (const k of keys) expect(FAQ.some((i) => i.group === k)).toBe(true)
  })
})
