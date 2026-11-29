import { FOOTER_TAGLINE, PHONE_TEL } from '@/content/site'
import { ClickRing } from '@/components/effects/click-ring'
import { AsciiWordmark } from './ascii-wordmark'
import './footer.css'

// Markup copied from design/footer.html (plan 7.1): same tags, ids and class names.
// Fix F3: the footer's id is site-footer (contact belongs to the form section).
// Fix F10: the years come from the build date. Fix F9: the Work link is not rendered.

export function SiteFooter() {
  const year = new Date().getFullYear()
  const label = `© ${year} Thriveni enterprise all rights reserved`

  return (
    <footer className="foot" id="site-footer">
      <ClickRing id="ring" area="#site-footer" />
      <div className="wrap">
        <div className="ftop">
          <a className="brand" href="#home">
            <i />
            Thriveni
          </a>
          <p className="ftag">{FOOTER_TAGLINE}</p>
          <nav className="flinks" aria-label="Footer">
            <a href="#services">Services</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
            <a href={PHONE_TEL}>Call us</a>
          </nav>
          <span className="fcopy">&copy; {year} Thriveni</span>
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
