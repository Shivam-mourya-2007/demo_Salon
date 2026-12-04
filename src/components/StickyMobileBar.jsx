import React from 'react'
import { siteConfig } from '../data/site'

export default function StickyMobileBar() {
  const { contact } = siteConfig

  return (
    <aside className="sticky-mobile-bar" aria-label="Quick Actions Mobile Bar">
      <div className="sticky-bar-inner">
        {/* Direct Call Button */}
        <a
          href={contact.callHref}
          className="bar-btn bar-call-btn"
          title={`Call Reception: ${contact.callNumberDisplay}`}
          aria-label={`Call Reception at ${contact.callNumberDisplay}`}
        >
          <span className="bar-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </span>
          <span className="bar-label">
            <span className="bar-text-main">Call</span>
            <span className="bar-text-extra">&nbsp;Reception</span>
          </span>
        </a>

        {/* Direct WhatsApp Booking Button */}
        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="bar-btn bar-wa-btn"
          title="Book Appointment via WhatsApp"
          aria-label="Book Appointment via WhatsApp"
        >
          <span className="bar-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </span>
          <span className="bar-label">
            <span className="bar-text-main">WhatsApp</span>
            <span className="bar-text-extra">&nbsp;Book</span>
          </span>
        </a>
      </div>

      <style>{`
        .sticky-mobile-bar {
          display: block;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          width: 100%;
          max-width: 100vw;
          z-index: 99;
          background-color: var(--charcoal);
          border-top: 1px solid rgba(245, 241, 234, 0.16);
          padding: 0.6rem clamp(0.65rem, 3vw, 1rem) env(safe-area-inset-bottom, 0.6rem);
          box-sizing: border-box;
          transform: translateZ(0);
        }

        @media (min-width: 860px) {
          .sticky-mobile-bar {
            display: none !important;
          }
        }

        .sticky-bar-inner {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: clamp(0.45rem, 2vw, 0.75rem);
          max-width: 480px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }

        .bar-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.72rem 0.5rem;
          border-radius: var(--radius);
          font-family: var(--font-sans);
          font-size: clamp(0.72rem, 3.2vw, 0.82rem);
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          text-decoration: none;
          cursor: pointer;
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
          transition: background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
        }

        .bar-btn:active {
          transform: scale(0.98);
        }

        .bar-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .bar-label {
          display: inline-flex;
          align-items: baseline;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          min-width: 0;
        }

        .bar-text-main {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .bar-text-extra {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        @media (max-width: 375px) {
          .bar-text-extra {
            display: none;
          }
          .bar-btn {
            padding: 0.7rem 0.35rem;
            gap: 0.35rem;
          }
        }

        .bar-call-btn {
          background-color: transparent;
          color: #F5F1EA;
          border: 1px solid rgba(245, 241, 234, 0.32);
        }

        .bar-call-btn:hover {
          background-color: #F5F1EA;
          color: var(--charcoal);
          border-color: #F5F1EA;
        }

        .bar-wa-btn {
          background-color: var(--accent);
          color: var(--charcoal);
          border: 1px solid var(--accent);
          font-weight: 600;
        }

        .bar-wa-btn:hover {
          background-color: var(--accent-deep);
          color: #FFFFFF;
          border-color: var(--accent-deep);
        }
      `}</style>
    </aside>
  )
}
