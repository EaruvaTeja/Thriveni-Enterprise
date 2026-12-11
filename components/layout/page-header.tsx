import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { PHONE_DISPLAY, PHONE_TEL } from "@/content/site"

// F19 (plan 19.4): the header on pages other than the home page (/privacy and the 404 page). Its links go to the
// home sections with "/#", so they work from any page. No design exists for these pages; the home header is not reused.
export function PageHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="font-bricolage text-lg font-bold tracking-tight text-[var(--ink)]">
          Thriveni Enterprise
        </Link>
        <nav aria-label="Main" className="hidden gap-6 text-sm md:flex">
          <Link href="/#services">Services</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/#about">About</Link>
        </nav>
        <div className="flex items-center gap-2">
          <a href={PHONE_TEL} className={buttonVariants({ variant: "secondary" })} aria-label={`Call ${PHONE_DISPLAY}`}>
            Call
          </a>
          <Link href="/#contact" className={buttonVariants()}>
            Contact us
          </Link>
        </div>
      </div>
    </header>
  )
}
