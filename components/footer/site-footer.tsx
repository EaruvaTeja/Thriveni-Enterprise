import { FOOTER_TAGLINE } from '@/content/site'
import { ClickRing } from '@/components/effects/click-ring'
import { AsciiWordmark } from './ascii-wordmark'
import './footer.css'

// Markup copied from design/footer.html (plan 7.1): same tags, ids and class names.
// Fix F3: the footer's id is site-footer (contact belongs to the form section).
// Fix F10: the years come from the build date. Fix F9: the Work link is not rendered.

// F19: on pages other than the home page, `prefix` is "/" so the section links go to "/#...".
export function SiteFooter({ prefix = "" }: { prefix?: string } = {}) {
  const year = new Date().getFullYear()
  const label = `© ${year} Thriveni enterprise all rights reserved`

  return (
    <footer className="foot" id="site-footer">
      <ClickRing id="ring" area="#site-footer" />
      <div className="wrap">
        <div className="ftop">
          <a className="brand" href={`${prefix}#home`}>
            <i />
            <span className="bn-full">Thriveni Enterprise</span>
            <span className="bn-short">Thriveni</span>
          </a>
          <p className="ftag">{FOOTER_TAGLINE}</p>
          <nav className="flinks" aria-label="Footer">
            <a href={`${prefix}#services`}>Services</a>
            <a href={`${prefix}#pricing`}>Pricing</a>
            <a href={`${prefix}#about`}>About</a>
            <a href={`${prefix}#contact`}>Contact us</a>
          </nav>
          <div className="fmeta">
            <span className="fcopy">&copy; {year} Thriveni</span>
            <a className="fpriv" href="/privacy">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              <span>Privacy Policy</span>
            </a>
          </div>
        </div>
        <div className="fstage" id="stage">
          <AsciiWordmark label={label} />
          <p className="wordmark-fallback">
            Thriveni
            <br />
            <small>{label}</small>
          </p>
        </div>
      </div>
    </footer>
  )
}
