// F18: the site's own address, used for absolute links in metadata (the social share image).
// Order: NEXT_PUBLIC_SITE_URL (set to the live domain in Netlify production only), then Netlify's
// DEPLOY_PRIME_URL (the preview or branch address at build time), then localhost for local runs.
// Unset values never reach the page: an invalid value falls through to the next choice.

const LOCAL_FALLBACK = "http://localhost:3000"

export function siteUrl(env: Record<string, string | undefined> = process.env): URL {
  for (const candidate of [env.NEXT_PUBLIC_SITE_URL, env.DEPLOY_PRIME_URL]) {
    if (!candidate) continue
    try {
      return new URL(candidate)
    } catch {
      // not a valid address: try the next choice
    }
  }
  return new URL(LOCAL_FALLBACK)
}
