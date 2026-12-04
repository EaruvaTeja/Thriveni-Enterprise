import React from 'react'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_NUMBER, EMAIL_ADDRESS } from '@/content/site'
import { LeadForm } from '@/components/lead/lead-form'

// T11 (design/contact.html). Plan 15.1: hours and address stay hidden until confirmed (plan 27).
const WA = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Thriveni Enterprise, I would like to know about your services.')}`

export const ContactSection: React.FC = () => (
  <section id="contact">
    <div className="ct">
      <div className="ch">
        <h2>Tell us what you need</h2>
        <p className="lead">Three details are enough. We will call you.</p>
      </div>
      <div className="cinfo">
        <div className="ci">
          <a href={PHONE_TEL}>
            Call <small>{PHONE_DISPLAY.replace(/ /g, ' ')}</small>
          </a>
          <a href={WA} target="_blank" rel="noopener noreferrer">
            WhatsApp us <small>Chat now</small>
          </a>
          <a href={`mailto:${EMAIL_ADDRESS}`}>
            Email <small>{EMAIL_ADDRESS}</small>
          </a>
          <span>
            Hyderabad <small>Telangana</small>
          </span>
        </div>
        <ol className="nx">
          <li>We call you on the number you give.</li>
          <li>A short site visit or call, to see what you need.</li>
          <li>A written quote that lists everything.</li>
        </ol>
      </div>
      <div className="fm card">
        <LeadForm />
      </div>
    </div>
  </section>
)
