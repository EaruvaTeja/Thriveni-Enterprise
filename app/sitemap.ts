import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site-url"
import { isProductionContext } from "@/lib/site-context"

// F19 (plan 19.2): the home page and the privacy page. Empty on every build that is not production.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProductionContext()) return []
  const base = siteUrl()
  return [{ url: new URL("/", base).href }, { url: new URL("/privacy", base).href }]
}
