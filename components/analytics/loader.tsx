import Script from "next/script"

// F19 (plan 19.3): loads Google Analytics after the page is interactive. Rendered only when the ID is valid
// and the build is production (see analyticsId in lib/analytics.ts). The ID has been checked against a pattern,
// so it is safe in the inline script.
export function AnalyticsLoader({ id }: { id: string | null }) {
  if (!id) return null
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  )
}
