import React, { useEffect, useCallback } from 'react'

export default function Lightbox({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onPrev()
      } else if (e.key === 'ArrowRight' && hasNext) {
        onNext()
      }
    },
    [onClose, onPrev, onNext, hasPrev, hasNext]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKeyDown])

  if (!item) return null

  return (
    <div
      className="lightbox-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        {/* Top Control Bar */}
        <div className="lightbox-bar">
          <div className="lightbox-meta">
            <span className="lightbox-cat">{item.category}</span>
            <span className="lightbox-sep">•</span>
            <span className="lightbox-title">{item.title}</span>
          </div>

          <button
            type="button"
            className="lightbox-close-btn"
            onClick={onClose}
            aria-label="Close image lightbox"
          >
            ✕
          </button>
        </div>

        {/* Media Display Area */}
        <div className="lightbox-media-wrap">
          <img
            src={item.src}
            alt={item.alt}
            className="lightbox-img"
            width={item.width || 720}
            height={item.height || 960}
          />

          {/* Navigation Arrows */}
          {hasPrev && (
            <button
              type="button"
              className="lightbox-nav-btn prev-btn"
              onClick={onPrev}
              aria-label="Previous image"
            >
              ←
            </button>
          )}

          {hasNext && (
            <button
              type="button"
              className="lightbox-nav-btn next-btn"
              onClick={onNext}
              aria-label="Next image"
            >
              →
            </button>
          )}
        </div>

        {/* Caption & Details Footer */}
        <div className="lightbox-footer">
          <p className="lightbox-caption">{item.caption}</p>
          <span className="lightbox-hint">Esc to close • ← → to navigate</span>
        </div>
      </div>

      <style>{`
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          z-index: 500;
          background: rgba(18, 17, 16, 0.95);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(0.75rem, 3vw, 1.5rem);
          box-sizing: border-box;
        }

        .lightbox-content {
          width: 100%;
          max-width: 860px;
          background: var(--charcoal);
          color: #F5F1EA;
          border: 1px solid rgba(245, 241, 234, 0.15);
          border-radius: var(--radius);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
        }

        .lightbox-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 1.25rem;
          border-bottom: 1px solid rgba(245, 241, 234, 0.12);
        }

        .lightbox-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          min-width: 0;
          overflow: hidden;
        }

        .lightbox-cat {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 600;
          flex-shrink: 0;
        }

        .lightbox-sep {
          color: rgba(245, 241, 234, 0.3);
        }

        .lightbox-title {
          font-family: var(--font-serif);
          font-size: 1.1rem;
          font-weight: 400;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .lightbox-close-btn {
          background: transparent;
          border: 1px solid rgba(245, 241, 234, 0.25);
          color: #F5F1EA;
          font-size: 0.95rem;
          width: 32px;
          height: 32px;
          border-radius: var(--radius-xs);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color var(--transition-fast), color var(--transition-fast);
          flex-shrink: 0;
        }

        .lightbox-close-btn:hover {
          background-color: #F5F1EA;
          color: var(--charcoal);
        }

        .lightbox-media-wrap {
          position: relative;
          width: 100%;
          min-height: 280px;
          max-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #141312;
          overflow: hidden;
        }

        .lightbox-img {
          max-width: 100%;
          max-height: 70vh;
          width: auto;
          height: auto;
          object-fit: contain;
          display: block;
        }

        .lightbox-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          background: rgba(28, 27, 26, 0.85);
          color: #F5F1EA;
          border: 1px solid rgba(245, 241, 234, 0.2);
          width: 42px;
          height: 42px;
          border-radius: var(--radius-xs);
          cursor: pointer;
          font-size: 1.15rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color var(--transition-fast);
        }

        .lightbox-nav-btn:hover {
          background-color: var(--accent);
          color: var(--charcoal);
          border-color: var(--accent);
        }

        .prev-btn {
          left: 0.85rem;
        }

        .next-btn {
          right: 0.85rem;
        }

        .lightbox-footer {
          padding: 0.85rem 1.25rem;
          background: var(--charcoal);
          border-top: 1px solid rgba(245, 241, 234, 0.12);
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        @media (min-width: 640px) {
          .lightbox-footer {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }

        .lightbox-caption {
          font-size: 0.88rem;
          color: #F5F1EA;
        }

        .lightbox-hint {
          font-size: 0.72rem;
          color: rgba(245, 241, 234, 0.5);
        }
      `}</style>
    </div>
  )
}
