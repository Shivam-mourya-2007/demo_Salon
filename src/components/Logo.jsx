import React, { useState } from 'react'

/**
 * Logo Component
 * Uses rose-gold transparent logo marks strictly on charcoal (#1C1B1A) surfaces.
 * - Navbar: logo-mark.png + Cormorant caps wordmark "HEAD OFFICE"
 * - Hero Panel: logo-mark.png or logo-full.png
 * - Footer: logo-full.png
 */
export default function Logo({
  variant = 'mark', // 'mark' (mark + wordmark), 'full' (logo-full.png), 'compact'
  imgHeight = 38,
  className = '',
}) {
  const [imageError, setImageError] = useState(false)

  if (variant === 'full') {
    return (
      <div className={`brand-lockup brand-full ${className}`}>
        {!imageError ? (
          <img
            src="/logo/logo-full.png"
            alt="Head Office – A Family Salon"
            className="brand-full-img"
            style={{ height: `${imgHeight}px`, width: 'auto' }}
            onError={() => setImageError(true)}
            loading="eager"
            width="220"
            height={imgHeight}
          />
        ) : (
          <div className="brand-text-fallback">
            <span className="brand-name">HEAD OFFICE</span>
            <span className="brand-tagline">A FAMILY SALON</span>
          </div>
        )}
        <style>{`
          .brand-full {
            display: inline-flex;
            align-items: center;
          }
          .brand-full-img {
            object-fit: contain;
            display: block;
            max-width: 100%;
          }
          .brand-text-fallback {
            display: flex;
            flex-direction: column;
            line-height: 1.05;
          }
          .brand-text-fallback .brand-name {
            font-family: var(--font-serif);
            font-size: 1.35rem;
            font-weight: 500;
            letter-spacing: 0.16em;
            color: var(--accent);
          }
          .brand-text-fallback .brand-tagline {
            font-family: var(--font-sans);
            font-size: 0.58rem;
            letter-spacing: 0.24em;
            color: rgba(245, 241, 234, 0.7);
            text-transform: uppercase;
            margin-top: 3px;
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className={`brand-lockup brand-${variant} ${className}`}>
      {!imageError ? (
        <div className="brand-mark-wrapper" aria-hidden="true">
          <img
            src="/logo/logo-mark.png"
            alt="Head Office Monogram"
            className="brand-mark-img"
            style={{ height: `${imgHeight}px`, width: 'auto' }}
            onError={() => setImageError(true)}
            loading="eager"
            width={imgHeight}
            height={imgHeight}
          />
        </div>
      ) : (
        <div className="brand-mark-fallback" aria-label="Head Office Monogram">
          <span className="monogram-letter">H</span>
        </div>
      )}

      <div className="brand-text">
        <span className="brand-name">HEAD OFFICE</span>
        <span className="brand-tagline">A FAMILY SALON</span>
      </div>

      <style>{`
        .brand-lockup {
          display: inline-flex;
          align-items: center;
          gap: clamp(0.6rem, 2vw, 0.85rem);
          text-decoration: none;
          color: #F5F1EA;
          user-select: none;
          max-width: 100%;
        }

        .brand-mark-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .brand-mark-img {
          object-fit: contain;
          display: block;
        }

        .brand-mark-fallback {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #252422;
          border: 1px solid rgba(201, 138, 134, 0.3);
          border-radius: var(--radius-xs);
          color: var(--accent);
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 400;
          flex-shrink: 0;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.05;
          min-width: 0;
        }

        .brand-name {
          font-family: var(--font-serif);
          font-size: clamp(0.98rem, 3.8vw, 1.25rem);
          font-weight: 500;
          letter-spacing: clamp(0.12em, 2vw, 0.22em);
          color: #F5F1EA;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .brand-tagline {
          font-family: var(--font-sans);
          font-size: clamp(0.48rem, 1.8vw, 0.58rem);
          font-weight: 500;
          letter-spacing: clamp(0.16em, 2.5vw, 0.32em);
          color: var(--accent);
          text-transform: uppercase;
          margin-top: 2px;
          white-space: nowrap;
        }

        .brand-compact .brand-name {
          font-size: clamp(0.92rem, 3.4vw, 1.1rem);
          letter-spacing: clamp(0.1em, 1.8vw, 0.18em);
        }

        .brand-compact .brand-tagline {
          font-size: clamp(0.46rem, 1.6vw, 0.52rem);
          letter-spacing: clamp(0.14em, 2.2vw, 0.26em);
        }
      `}</style>
    </div>
  )
}
