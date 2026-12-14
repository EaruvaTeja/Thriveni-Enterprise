import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site-url"
import { isProductionContext } from "@/lib/site-context"

// F19 (plan 19.2): the live site may be crawled; staging and preview deploys are blocked from crawlers.
export default function robots(): MetadataRoute.Robots {
  if (!isProductionContext()) return { rules: { userAgent: "*", disallow: "/" } }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/styleguide"] },
    sitemap: new URL("/sitemap.xml", siteUrl()).href,
  }
}
