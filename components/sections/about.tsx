import React from 'react'
import { ABOUT_FACTS, ABOUT_HEADING, ABOUT_PAGE as P, ABOUT_PHOTOS_SHOWN, ABOUT_TEXT } from '@/content/about'
import { verifiedFacts } from '@/lib/about'
import { LeaderLine } from '@/components/ui/leader-line'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER } from '@/content/site'
import { ServiceIcon } from '@/components/v4/icons'
import { AsciiRain } from '@/components/v4/ascii-rain'

// T11 (design/about.html): intro, what we help with, plan to finished work, how we work, and the closing band.
// Plan 13.2 still rules the facts: a figure shows only when verified (none are yet).
const PHONE_NBSP = PHONE_DISPLAY.replace(/ /g, ' ')

export const AboutSection: React.FC = () => {
  const facts = verifiedFacts(ABOUT_FACTS)

  return (
    <div id="about">
      <header className="pghd">
        <p className="eyebrow">{P.kicker}</p>
        <h2>{P.title}</h2>
        <blockquote className="quote">
          <p>&ldquo;{P.quote}&rdquo;</p>
        </blockquote>
      </header>
      <div className="dash" role="separator" />
      <section id="who">
        <div className="ab">
          <div className="at">
            <h2>{ABOUT_HEADING}</h2>
            <p className="big-p">{ABOUT_TEXT}</p>
            <ul className="pts">
              {P.points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {facts.length > 0 && (
              <ul className="list-none p-0 mt-6 flex flex-col gap-4">
                {facts.map((fact) => (
                  <li key={fact.id}>
                    <LeaderLine label={`${fact.value} · ${fact.label}`} />
                  </li>
                ))}
              </ul>
            )}
            <div className="acts">
              <a className="btn btn-p" href={PHONE_TEL}>
                Call {PHONE_NBSP}
              </a>
              <a className="btn btn-s" href="#contact" data-quote data-service="other" data-source="direct">
                Tell us what you need
              </a>
            </div>
          </div>
          <figure className="photo hero-art">
            {/* F18: the frame keeps the approved layout; the picture shows only when ABOUT_PHOTOS_SHOWN is true */}
            {ABOUT_PHOTOS_SHOWN && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src="/images/about-hero.jpg" alt={P.heroAlt} width={1152} height={864} fetchPriority="high" decoding="async" draggable={false} />
            )}
          </figure>
        </div>
      </section>
      <div className="dash" role="separator" />

      <section id="help">
        <div className="hd">
          <div>
            <h2>{P.helpTitle}</h2>
            <p className="lead">{P.helpLead}</p>
          </div>
        </div>
        <div className="hl">
          {P.help.map(([key, name, text]) => (
            <a key={key} className="hc" href="#services" data-go={key}>
              <span className="ic">
                <ServiceIcon k={key} />
              </span>
              <span className="tx">
                <b>{name}</b>
                <span className="t">{text}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
      <div className="dash" role="separator" />

      <section id="plan">
        <div className="hd">
          <div>
            <h2>{P.planTitle}</h2>
            <p className="lead">{P.planLead}</p>
          </div>
        </div>
        <div className="tri">
          {P.plan.map((c) => (
            <figure className="cardx" key={c.kick}>
              <div className="photo">
                {/* F18: the frame keeps the approved layout; the picture shows only when ABOUT_PHOTOS_SHOWN is true */}
                {ABOUT_PHOTOS_SHOWN && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={c.src} alt={c.alt} width={1152} height={864} loading="lazy" decoding="async" draggable={false} />
                )}
              </div>
              <figcaption>
                <small className="kick">{c.kick}</small>
                <b>{c.title}</b>
                <span>{c.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div className="dash" role="separator" />

      <section id="how">
        <div className="hw">
          <div>
            <h2>{P.howTitle}</h2>
            <p className="lead">{P.howLead}</p>
            <ol className="stp3">
              {P.how.map(([b, s]) => (
                <li key={b}>
                  <b>{b}</b>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="pr-l">
            <h3>{P.expectTitle}</h3>
            <dl>
              {P.expect.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <div className="dash" role="separator" />

      <section id="cta" className="ctas">
        <div className="band">
          <AsciiRain />
          <div className="band-copy">
            <span className="chip">{P.band.chip}</span>
            <h2>{P.band.title}</h2>
            <p>{P.band.text}</p>
            <ul className="band-tags">
              {P.band.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="band-act">
            <a className="btn btn-g" href="#contact" data-quote data-service="other" data-source="direct">
              {P.band.send}
            </a>
            <a className="btn bd-b" href={PHONE_TEL}>
              Call {PHONE_NBSP}
            </a>
            <a className="btn bd-b" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
