import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../data/site'

export default function Contact() {
  const { contact, brand } = siteConfig
  const [selectedService, setSelectedService] = useState('Haircut')

  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: (custom = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: custom * 0.1,
      },
    }),
  }

  const customWhatsAppUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${brand.name}, I would like to book a ${selectedService} appointment.`
  )}`

  return (
    <section id="contact" className="contact-section section-pad" aria-label="Location and Booking">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="contact-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="section-kicker">Find Us & Connect</div>
          <div className="contact-title-grid">
            <h2 className="contact-heading">
              Visit our salon in Rustomjee Global City.
            </h2>
            <p className="contact-lead lead">
              Walk-ins warmly welcomed based on stylist availability. For bridal consultations, colour, or weekend visits, we recommend reserving your time in advance.
            </p>
          </div>
        </motion.div>

        {/* Asymmetric Contact Grid */}
        <div className="contact-content-grid">
          {/* Details & Quick Booking Column */}
          <motion.div
            className="contact-details-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
          >
            {/* Direct Connect Options */}
            <div className="contact-block hairline-bottom">
              <span className="block-label">Direct Communication</span>
              <div className="channels-list">
                {/* Reception Call Block */}
                <div className="channel-item">
                  <span className="channel-type">Reception Telephone</span>
                  <a
                    href={contact.callHref}
                    className="channel-link channel-phone"
                    title={`Call Reception: ${contact.callNumberDisplay}`}
                  >
                    {contact.callNumberDisplay}
                  </a>
                  <span className="channel-hint">Desk line for appointments & queries</span>
                  <a
                    href={contact.callHref}
                    className="btn btn-primary channel-action-btn"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    Call Now
                  </a>
                </div>

                {/* WhatsApp Block */}
                <div className="channel-item">
                  <span className="channel-type">WhatsApp Concierge</span>
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="channel-link channel-wa"
                    title="Chat on WhatsApp"
                  >
                    {contact.whatsappDisplay}
                  </a>
                  <span className="channel-hint">Instant booking & consultations</span>
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-accent channel-action-btn"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>

            {/* Address & Navigation */}
            <div className="contact-block hairline-bottom">
              <span className="block-label">Salon Location</span>
              <address className="salon-address-block">
                <span className="address-line address-bold">{contact.address.line1}</span>
                <span className="address-line">{contact.address.locality}</span>
                <span className="address-line">{contact.address.cityStateZip}</span>
              </address>
              <div className="directions-cta-row">
                <a
                  href={contact.map.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  Get directions on Google Maps →
                </a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="contact-block hairline-bottom">
              <span className="block-label">Operational Hours</span>
              <div className="hours-display-row">
                <div className="hours-item">
                  <span className="hours-days">{contact.hours.schedule}</span>
                  <span className="hours-time">
                    Opens {contact.hours.opens} — Closes{' '}
                    <span className="hours-placeholder">{contact.hours.closes}</span>
                  </span>
                </div>
              </div>
              <p className="hours-note">{contact.hours.note}</p>
            </div>

            {/* Interactive WhatsApp Quick Message Builder */}
            <div className="quick-booking-panel">
              <span className="panel-kicker">Quick Booking Inquiry</span>
              <h4 className="panel-title">What service are you booking?</h4>
              <div className="service-chips-grid">
                {[
                  'Haircut',
                  'Colour & Balayage',
                  'Facials',
                  'Manicure & Pedicure',
                  'Men’s Grooming',
                  'Bridal & Makeup',
                ].map((srv) => (
                  <button
                    key={srv}
                    type="button"
                    className={`service-chip ${selectedService === srv ? 'active' : ''}`}
                    onClick={() => setSelectedService(srv)}
                  >
                    {srv}
                  </button>
                ))}
              </div>

              <a
                href={customWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary quick-wa-btn"
              >
                Send request for “{selectedService}” via WhatsApp →
              </a>
            </div>
          </motion.div>

          {/* Map Column */}
          <motion.div
            className="contact-map-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
          >
            <div className="map-frame-wrapper">
              <div className="map-frame-header">
                <div className="map-indicator">
                  <span className="live-dot" />
                  <span className="map-station-name">Head Office – Global City</span>
                </div>
                <a
                  href={contact.map.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-open-link"
                >
                  Open Maps ↗
                </a>
              </div>

              <div className="map-embed-container">
                <iframe
                  title="Head Office – A Family Salon Location Map"
                  src={contact.map.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="map-iframe"
                />
              </div>

              <div className="map-frame-footer">
                <div className="map-landmark">
                  <span className="landmark-tag">Landmark Note</span>
                  <p className="landmark-text">
                    Located on Ground Floor at Agarwal Lifestyle, opposite club zone, easily accessible with visitor parking in Rustomjee Global City.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: var(--bg);
          width: 100%;
          overflow: hidden;
          box-sizing: border-box;
        }

        .contact-header {
          margin-bottom: 3rem;
          width: 100%;
        }

        .contact-title-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
          align-items: baseline;
          width: 100%;
        }

        @media (min-width: 900px) {
          .contact-title-grid {
            grid-template-columns: 1.2fr 0.8fr;
          }
        }

        .contact-heading {
          max-width: 18ch;
        }

        .contact-lead {
          color: var(--ink-muted);
        }

        /* Content Grid */
        .contact-content-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 960px) {
          .contact-content-grid {
            grid-template-columns: 1fr 1.05fr;
            gap: 4rem;
          }
        }

        .contact-details-col {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          width: 100%;
          min-width: 0;
        }

        .contact-block {
          padding-bottom: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          width: 100%;
          box-sizing: border-box;
        }

        .block-label {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--accent-deep);
        }

        .channels-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 580px) {
          .channels-list {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          }
        }

        .channel-item {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          padding: 1.15rem;
          background: rgba(31, 30, 28, 0.03);
          border: 1px solid var(--line);
          border-radius: var(--radius);
          min-width: 0;
          box-sizing: border-box;
          overflow: hidden;
        }

        .channel-type {
          font-size: 0.72rem;
          color: var(--ink-soft);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .channel-link {
          font-family: var(--font-serif);
          font-size: clamp(1.15rem, 2.5vw, 1.35rem);
          font-weight: 500;
          color: var(--ink);
          line-height: 1.2;
          transition: color var(--transition-fast);
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .channel-link:hover {
          color: var(--accent-deep);
        }

        .channel-hint {
          font-size: 0.76rem;
          color: var(--ink-muted);
          line-height: 1.4;
          margin-bottom: 0.35rem;
        }

        .channel-action-btn {
          margin-top: auto;
          width: 100%;
          padding: 0.65rem 0.85rem;
          font-size: 0.75rem;
          gap: 0.45rem;
        }

        /* Address */
        .salon-address-block {
          font-style: normal;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          font-size: 1rem;
          line-height: 1.5;
          color: var(--ink);
        }

        .address-bold {
          font-weight: 600;
        }

        .directions-cta-row {
          margin-top: 0.35rem;
        }

        /* Hours */
        .hours-display-row {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .hours-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .hours-days {
          font-weight: 600;
          font-size: 0.88rem;
          color: var(--ink);
        }

        .hours-time {
          font-size: 1.05rem;
          font-family: var(--font-serif);
          color: var(--ink);
        }

        .hours-placeholder {
          color: var(--accent-deep);
          font-family: var(--font-sans);
          font-size: 0.82rem;
          font-weight: 500;
          background: rgba(169, 98, 95, 0.1);
          padding: 0.15rem 0.35rem;
          border-radius: var(--radius-xs);
          display: inline-block;
        }

        .hours-note {
          font-size: 0.8rem;
          color: var(--ink-soft);
        }

        /* Quick Booking Panel */
        .quick-booking-panel {
          background: #ECE5D8;
          padding: clamp(1.25rem, 3vw, 1.75rem);
          border-radius: var(--radius);
          border: 1px solid rgba(31, 30, 28, 0.12);
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          width: 100%;
          box-sizing: border-box;
        }

        .panel-kicker {
          font-family: var(--font-sans);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent-deep);
        }

        .panel-title {
          font-family: var(--font-serif);
          font-size: clamp(1.2rem, 2.5vw, 1.35rem);
          color: var(--ink);
        }

        .service-chips-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .service-chip {
          background: rgba(245, 241, 234, 0.6);
          border: 1px solid rgba(31, 30, 28, 0.15);
          border-radius: var(--radius-xs);
          padding: 0.38rem 0.7rem;
          font-size: 0.78rem;
          font-family: var(--font-sans);
          color: var(--ink);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .service-chip:hover {
          border-color: var(--ink);
          background: #FFFFFF;
        }

        .service-chip.active {
          background: var(--ink);
          color: var(--bg);
          border-color: var(--ink);
        }

        .quick-wa-btn {
          margin-top: 0.5rem;
          width: 100%;
          text-align: center;
          white-space: normal;
          padding: 0.82rem 1rem;
          line-height: 1.4;
        }

        /* Map Column */
        .contact-map-col {
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
        }

        .map-frame-wrapper {
          border: 1px solid var(--line);
          border-radius: var(--radius);
          overflow: hidden;
          background: var(--sand);
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 380px;
          box-sizing: border-box;
        }

        .map-frame-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          background: var(--charcoal);
          color: #F5F1EA;
          border-bottom: 1px solid rgba(245, 241, 234, 0.12);
          gap: 0.5rem;
        }

        .map-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          min-width: 0;
        }

        .live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #28a745;
          flex-shrink: 0;
        }

        .map-station-name {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .map-open-link {
          font-size: 0.75rem;
          color: rgba(245, 241, 234, 0.7);
          text-decoration: underline;
          flex-shrink: 0;
        }

        .map-open-link:hover {
          color: #F5F1EA;
        }

        .map-embed-container {
          flex: 1;
          min-height: 320px;
          position: relative;
          background: #e5e3df;
          width: 100%;
        }

        .map-iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          filter: grayscale(0.2) contrast(1.05);
        }

        .map-frame-footer {
          padding: 1.15rem;
          background: #E8E1D5;
          border-top: 1px solid var(--line);
        }

        .landmark-tag {
          font-family: var(--font-sans);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent-deep);
          display: block;
          margin-bottom: 0.25rem;
        }

        .landmark-text {
          font-size: 0.82rem;
          color: var(--ink-muted);
          line-height: 1.5;
        }
      `}</style>
    </section>
  )
}
