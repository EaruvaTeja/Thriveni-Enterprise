import type { Metadata } from 'next'
import { Bricolage_Grotesque, Instrument_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Solar, Construction & AutoCAD in Hyderabad | Thriveni Enterprise',
  description: 'Rooftop solar, home construction and AutoCAD drawings from one Hyderabad team. Tally accounting and websites too.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`} data-scroll-behavior="smooth">
      <body className="bg-[var(--bg)] text-[var(--ink)] font-[family-name:var(--font-instrument)] antialiased selection:bg-[var(--green)] selection:text-[var(--ink)]">
        {children}
      </body>
    </html>
  )
}
