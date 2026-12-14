import { afterEach, describe, expect, it, vi } from "vitest"
import { analyticsId, GA_ID_PATTERN, track } from "@/lib/analytics"
import { isProductionContext } from "@/lib/site-context"
import { localBusinessJsonLd, SITE_DESCRIPTION } from "@/lib/seo"
import robots from "@/app/robots"
import sitemap from "@/app/sitemap"
import manifest from "@/app/manifest"

// F19 (plan 19.2, 19.3): the SEO files, the analytics gate and the event helper.

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe("production gate (F19)", () => {
  it("is production only when CONTEXT is exactly production", () => {
    expect(isProductionContext({ CONTEXT: "production" })).toBe(true)
    expect(isProductionContext({ CONTEXT: "deploy-preview" })).toBe(false)
    expect(isProductionContext({ CONTEXT: "branch-deploy" })).toBe(false)
    expect(isProductionContext({})).toBe(false)
  })
})

describe("analytics id (F19)", () => {
  it("accepts a GA4 measurement ID on production", () => {
    expect(analyticsId({ CONTEXT: "production", NEXT_PUBLIC_GA_ID: "G-ABC123XYZ" })).toBe("G-ABC123XYZ")
  })

  it("is null on every build that is not production, even with a valid ID", () => {
    expect(analyticsId({ CONTEXT: "deploy-preview", NEXT_PUBLIC_GA_ID: "G-ABC123XYZ" })).toBeNull()
    expect(analyticsId({ NEXT_PUBLIC_GA_ID: "G-ABC123XYZ" })).toBeNull()
  })

  it("is null when the ID is missing or not a GA4 ID", () => {
    expect(analyticsId({ CONTEXT: "production" })).toBeNull()
    expect(analyticsId({ CONTEXT: "production", NEXT_PUBLIC_GA_ID: "UA-12345-1" })).toBeNull()
    expect(analyticsId({ CONTEXT: "production", NEXT_PUBLIC_GA_ID: '"><script>' })).toBeNull()
    expect(analyticsId({ CONTEXT: "production", NEXT_PUBLIC_GA_ID: "G-ab" })).toBeNull()
  })

  it("the pattern rejects quotes and spaces, so it is safe inside the inline script", () => {
    expect(GA_ID_PATTERN.test("G-1234")).toBe(true)
    expect(GA_ID_PATTERN.test("G-12'3")).toBe(false)
    expect(GA_ID_PATTERN.test(" G-1234")).toBe(false)
  })
})

describe("track (F19)", () => {
  it("sends the event when gtag has loaded", () => {
    const gtag = vi.fn()
    vi.stubGlobal("window", { gtag })
    track("quote_click", { source: "services" })
    expect(gtag).toHaveBeenCalledWith("event", "quote_click", { source: "services" })
  })

  it("does nothing, and does not throw, when gtag is missing or throws", () => {
    vi.stubGlobal("window", {})
    expect(() => track("call_click")).not.toThrow()
    vi.stubGlobal("window", {
      gtag: () => {
        throw new Error("blocked")
      },
    })
    expect(() => track("call_click")).not.toThrow()
  })
})

describe("LocalBusiness data (F19)", () => {
  const data = localBusinessJsonLd("https://thrivenienterprise.com/")

  it("has the confirmed facts and no street address or hours", () => {
    expect(data["@type"]).toBe("LocalBusiness")
    expect(data.name).toBe("Thriveni Enterprise")
    expect(data.description).toBe(SITE_DESCRIPTION)
    expect(data.telephone).toBe("+919704618853")
    expect(data.email).toBe("thrivenienterprise@gmail.com")
    expect(data.address).not.toHaveProperty("streetAddress")
    expect(data.address.addressLocality).toBe("Hyderabad")
    expect(data).not.toHaveProperty("openingHours")
    expect(data).not.toHaveProperty("aggregateRating")
  })
})

describe("robots, sitemap and manifest (F19)", () => {
  it("blocks every crawler on a non-production build", () => {
    vi.stubEnv("CONTEXT", "deploy-preview")
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } })
    expect(sitemap()).toEqual([])
  })

  it("allows the home and privacy pages and lists them on production", () => {
    vi.stubEnv("CONTEXT", "production")
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://thrivenienterprise.com")
    const rules = robots()
    expect(rules.rules).toEqual({ userAgent: "*", allow: "/", disallow: ["/styleguide"] })
    expect(rules.sitemap).toBe("https://thrivenienterprise.com/sitemap.xml")
    expect(sitemap().map((e) => e.url)).toEqual(["https://thrivenienterprise.com/", "https://thrivenienterprise.com/privacy"])
  })

  it("the manifest names the brand and uses the kit icons", () => {
    const m = manifest()
    expect(m.name).toBe("Thriveni Enterprise")
    expect(m.start_url).toBe("/")
    expect(m.icons?.map((i) => i.src)).toEqual(["/icon.svg", "/apple-icon.png"])
  })
})
