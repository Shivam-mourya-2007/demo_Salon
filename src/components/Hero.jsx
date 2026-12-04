import React from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../data/site'
import Logo from './Logo'

export default function Hero() {
  const { contact, ratings } = siteConfig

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

  return (
    <section id="home" className="hero-section" aria-label="Hero Introduction">
      <div className="container hero-container">
        {/* Main Editorial Text Column */}
        <motion.div
          className="hero-editorial"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          variants={fadeUp}
        >
          <div className="section-kicker">
            Virar West • Unisex Salon & Grooming
          </div>

          <h1 className="hero-heading">
            Crafted grooming for every generation of your family.
          </h1>

          <p className="hero-copy lead">
            Precision haircuts, colour, facials, bridal, nails, and quiet salon care at Agarwal Lifestyle, Rustomjee Global City, Virar West.
          </p>

          <div className="hero-cta-group">
            <a
              href={contact.callHref}
              className="btn btn-primary hero-btn"
              title={`Call Reception at ${contact.callNumberDisplay}`}
            >
              <span className="btn-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              Call now
            </a>

            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent hero-btn"
              title="Book via WhatsApp"
            >
              <span className="btn-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </span>
              WhatsApp
            </a>
          </div>

          {/* Social Proof & Location Badges */}
          <div className="hero-meta-bar hairline-top">
            <div className="hero-meta-item">
              <span className="meta-label">Google Rating</span>
              <span className="meta-val highlight-score">
                ★ 4.8 <span className="meta-sub">/ 5 ({ratings.reviewCount} reviews)</span>
              </span>
            </div>
            <div className="hero-meta-item">
              <span className="meta-label">Hours</span>
              <span className="meta-val">Opens 10:00 AM <span className="meta-sub">Daily</span></span>
            </div>
            <div className="hero-meta-item">
              <span className="meta-label">Location</span>
              <span className="meta-val">Shop 39, Bldg 13 <span className="meta-sub">Global City</span></span>
            </div>
          </div>
        </motion.div>

        {/* Hero Visual Slot: Large Portrait Image Offset with Charcoal Logo Panel */}
        <motion.div
          className="hero-visual-slot"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
          variants={fadeUp}
        >
          <div className="hero-composition">
            {/* Real Salon Portrait Image */}
            <div className="hero-image-frame zoom-wrap">
              <img
                src="/gallery/hair-burgundy-waves.webp"
                alt="Hair colour and styling at Head Office salon"
                className="hero-main-photo zoom-image"
                loading="eager"
                width="720"
                height="960"
              />
              <div className="hero-image-overlay" />
            </div>

            {/* Dedicated Charcoal Panel Holding the Rose-Gold Logo */}
            <div className="charcoal-hero-panel">
              <div className="charcoal-panel-badge">
                <span className="panel-badge-kicker">Signature Salon</span>
              </div>

              {/* Logo explicitly rendered on this #1C1B1A charcoal surface */}
              <div className="charcoal-logo-box">
                <Logo variant="mark" imgHeight={44} />
              </div>

              <div className="charcoal-panel-details hairline-top">
                <div className="panel-detail-row">
                  <span className="detail-tag">Format</span>
                  <span className="detail-data">Unisex Family Salon</span>
                </div>
                <div className="panel-detail-row">
                  <span className="detail-tag">Atmosphere</span>
                  <span className="detail-data">Soothing Ambience</span>
                </div>
                <div className="panel-detail-row">
                  <span className="detail-tag">Location</span>
                  <span className="detail-data">Rustomjee Global City</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .hero-section {
          padding-top: clamp(2.5rem, 5vw, 5rem);
          padding-bottom: clamp(3rem, 6vw, 6.5rem);
          background-color: var(--bg);
          position: relative;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(2.5rem, 5vw, 4.5rem);
          align-items: center;
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 960px) {
          .hero-container {
            grid-template-columns: 1.1fr 0.9fr;
          }
        }

        .hero-editorial {
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
        }

        .hero-heading {
          margin-bottom: 1.25rem;
          max-width: 22ch;
          color: var(--ink);
        }

        .hero-copy {
          max-width: 52ch;
          margin-bottom: 2rem;
          color: var(--ink-muted);
        }

        .hero-cta-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
          width: 100%;
        }

        .hero-btn {
          min-width: 135px;
          flex: 0 1 auto;
        }

        @media (max-width: 380px) {
          .hero-cta-group {
            flex-direction: column;
            align-items: stretch;
          }
          .hero-btn {
            width: 100%;
            min-width: 0;
            text-align: center;
          }
        }

        .btn-icon {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
        }

        /* Hero Meta Bar */
        .hero-meta-bar {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 1.25rem;
          padding-top: 1.5rem;
          width: 100%;
          box-sizing: border-box;
        }

        .hero-meta-item {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          min-width: 0;
        }

        .meta-label {
          font-family: var(--font-sans);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--ink-soft);
        }

        .meta-val {
          font-family: var(--font-sans);
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--ink);
        }

        .meta-val.highlight-score {
          color: var(--accent-deep);
          font-weight: 600;
        }

        .meta-sub {
          font-size: 0.78rem;
          font-weight: 400;
          color: var(--ink-muted);
          white-space: nowrap;
        }

        /* Hero Visual Slot: Offset Composition */
        .hero-visual-slot {
          position: relative;
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
        }

        .hero-composition {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .hero-image-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 4;
          border-radius: var(--radius);
          overflow: hidden;
          background: #E8E1D5;
          border: 1px solid rgba(31, 30, 28, 0.1);
        }

        .hero-main-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .hero-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(28, 27, 26, 0.35) 0%, transparent 40%);
          pointer-events: none;
        }

        /* Dedicated Charcoal Panel Holding the Rose-Gold Logo */
        .charcoal-hero-panel {
          background-color: var(--charcoal);
          color: var(--charcoal-text);
          border-radius: var(--radius);
          padding: 1.5rem 1.25rem;
          border: 1px solid rgba(245, 241, 234, 0.12);
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 600px) {
          .charcoal-hero-panel {
            padding: 1.75rem 1.5rem;
          }
        }

        @media (min-width: 960px) {
          .charcoal-hero-panel {
            position: absolute;
            bottom: -20px;
            left: -35px;
            width: calc(100% - 40px);
            max-width: 380px;
            z-index: 10;
          }
        }

        .charcoal-panel-badge {
          margin-bottom: 0.85rem;
        }

        .panel-badge-kicker {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 600;
        }

        .charcoal-logo-box {
          margin-bottom: 1.25rem;
          overflow: hidden;
        }

        .charcoal-panel-details {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          padding-top: 0.85rem;
          border-top-color: rgba(245, 241, 234, 0.12);
        }

        .panel-detail-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.8rem;
          gap: 0.5rem;
        }

        .detail-tag {
          font-family: var(--font-sans);
          color: var(--charcoal-muted);
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          flex-shrink: 0;
        }

        .detail-data {
          font-family: var(--font-sans);
          color: #F5F1EA;
          font-weight: 500;
          text-align: right;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      `}</style>
    </section>
  )
}
