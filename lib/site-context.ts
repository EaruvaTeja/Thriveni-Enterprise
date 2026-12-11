// F19: true only on the live site. Netlify sets CONTEXT to "production" for the main deploy; previews,
// branch deploys (including Final-production) and local runs are not production.
export function isProductionContext(env: Record<string, string | undefined> = process.env): boolean {
  return env.CONTEXT === "production"
}
