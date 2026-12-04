import React from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../data/site'

export default function Reviews() {
  const { reviews, ratings, contact } = siteConfig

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
    <section id="reviews" className="reviews-section section-pad" aria-label="Customer Reviews">
      <div className="container">
        {/* Section Header with Aggregated Score */}
        <motion.div
          className="reviews-header hairline-bottom"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="header-meta">
            <div className="section-kicker">Client Impressions</div>
            <h2 className="reviews-heading">
              Stories of customer delight.
            </h2>
          </div>

          <div className="reviews-score-block">
            <div className="score-stars" aria-hidden="true">
              ★★★★★
            </div>
            <div className="score-summary">
              <span className="score-number">{ratings.score} / {ratings.outOf}</span>
              <span className="score-details">
                from {ratings.reviewCount} Google reviews
              </span>
            </div>
            <span className="score-badge">Verified Local Reviews</span>
          </div>
        </motion.div>

        {/* Large Quote Typography Layout (Not boxed cards) */}
        <div className="reviews-quotes-list">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              className="review-quote-row hairline-bottom"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={idx}
              variants={fadeUp}
            >
              <div className="quote-index-col">
                <span className="quote-roman-index">0{idx + 1}</span>
                <span className="quote-service-tag">{rev.serviceNote}</span>
              </div>

              <div className="quote-main-col">
                <blockquote className="quote-text">
                  “{rev.quote}”
                </blockquote>
                <div className="quote-author-line">
                  <span className="author-name">{rev.author}</span>
                  <span className="author-sep">—</span>
                  <span className="author-verification">Google Reviewer • Global City, Virar</span>
                </div>
              </div>

              <div className="quote-rating-col" aria-label="5 out of 5 stars">
                <span className="star-rating">★★★★★</span>
                <span className="star-numeric">5.0 / 5.0</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Social Proof Bar */}
        <div className="reviews-footer-bar">
          <div className="google-guarantee">
            <span className="guarantee-dot" />
            <span className="guarantee-text">
              Consistently rated {ratings.score} stars for hygiene, attentive consultation, and family hospitality.
            </span>
          </div>

          <a
            href={contact.map.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link reviews-map-link"
          >
            Read all reviews on Google Maps ↗
          </a>
        </div>
      </div>

      <style>{`
        .reviews-section {
          background-color: var(--sand-tint);
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          width: 100%;
          overflow: hidden;
          box-sizing: border-box;
        }

        .reviews-header {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          padding-bottom: 2.5rem;
          margin-bottom: 1rem;
          align-items: end;
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 900px) {
          .reviews-header {
            grid-template-columns: 1.2fr 0.8fr;
          }
        }

        .reviews-heading {
          max-width: 18ch;
        }

        .reviews-score-block {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          background: rgba(31, 30, 28, 0.04);
          padding: 1.25rem 1.45rem;
          border-radius: var(--radius);
          border: 1px solid rgba(31, 30, 28, 0.08);
          box-sizing: border-box;
        }

        .score-stars {
          color: var(--accent-deep);
          letter-spacing: 0.18em;
          font-size: 1.1rem;
        }

        .score-summary {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .score-number {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          font-weight: 500;
          color: var(--ink);
        }

        .score-details {
          font-family: var(--font-sans);
          font-size: 0.88rem;
          color: var(--ink-muted);
          font-weight: 500;
        }

        .score-badge {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--ink-soft);
        }

        /* Large Quote Typography Layout */
        .reviews-quotes-list {
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .review-quote-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
          padding: 2.25rem 0;
          align-items: baseline;
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 860px) {
          .review-quote-row {
            grid-template-columns: 150px 1fr 130px;
            gap: 2.5rem;
            padding: 3rem 0;
          }
        }

        .quote-index-col {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .quote-roman-index {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          color: var(--accent-deep);
        }

        .quote-service-tag {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--ink-soft);
        }

        .quote-main-col {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          min-width: 0;
        }

        .quote-text {
          font-family: var(--font-serif);
          font-size: clamp(1.4rem, 3.8vw, 2.5rem);
          font-weight: 300;
          line-height: 1.22;
          color: var(--ink);
          letter-spacing: -0.015em;
          font-style: italic;
          max-width: 28ch;
          overflow-wrap: break-word;
        }

        .quote-author-line {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          flex-wrap: wrap;
        }

        .author-name {
          font-weight: 600;
          color: var(--ink);
        }

        .author-sep {
          color: var(--ink-soft);
        }

        .author-verification {
          color: var(--ink-muted);
          font-size: 0.8rem;
        }

        .quote-rating-col {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          align-items: flex-start;
        }

        @media (min-width: 860px) {
          .quote-rating-col {
            align-items: flex-end;
          }
        }

        .star-rating {
          color: var(--accent-deep);
          letter-spacing: 0.15em;
          font-size: 0.9rem;
        }

        .star-numeric {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--ink-soft);
        }

        /* Footer Bar */
        .reviews-footer-bar {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding-top: 2rem;
          align-items: flex-start;
          width: 100%;
        }

        @media (min-width: 768px) {
          .reviews-footer-bar {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }

        .google-guarantee {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .guarantee-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent-deep);
          flex-shrink: 0;
        }

        .guarantee-text {
          font-size: 0.85rem;
          color: var(--ink-muted);
        }

        .reviews-map-link {
          font-size: 0.82rem;
          flex-shrink: 0;
        }
      `}</style>
    </section>
  )
}
