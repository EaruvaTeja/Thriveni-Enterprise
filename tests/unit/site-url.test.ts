import { describe, expect, it } from "vitest"
import { siteUrl } from "@/lib/site-url"

describe("siteUrl (F18)", () => {
  it("uses NEXT_PUBLIC_SITE_URL first", () => {
    const env = { NEXT_PUBLIC_SITE_URL: "https://thrivenienterprise.com", DEPLOY_PRIME_URL: "https://x.netlify.app" }
    expect(siteUrl(env).href).toBe("https://thrivenienterprise.com/")
  })

  it("falls back to DEPLOY_PRIME_URL on previews and branch builds", () => {
    expect(siteUrl({ DEPLOY_PRIME_URL: "https://deploy-preview-70--site.netlify.app" }).host).toBe(
      "deploy-preview-70--site.netlify.app",
    )
  })

  it("skips an invalid value and uses the next choice", () => {
    expect(siteUrl({ NEXT_PUBLIC_SITE_URL: "not a url", DEPLOY_PRIME_URL: "https://a.netlify.app" }).host).toBe(
      "a.netlify.app",
    )
  })

  it("uses localhost when nothing is set", () => {
    expect(siteUrl({}).href).toBe("http://localhost:3000/")
  })
})
