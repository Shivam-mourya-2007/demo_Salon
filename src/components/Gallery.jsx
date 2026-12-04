import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../data/site'
import Lightbox from './Lightbox'

export default function Gallery() {
  const { gallery } = siteConfig
  const [activeItemIndex, setActiveItemIndex] = useState(null)

  const activeItem = activeItemIndex !== null ? gallery[activeItemIndex] : null

  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: (custom = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: custom * 0.06,
      },
    }),
  }

  return (
    <section id="gallery" className="gallery-section section-pad" aria-label="Salon Gallery">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="gallery-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="section-kicker">Visual Archive</div>
          <div className="gallery-header-grid">
            <h2 className="gallery-heading">
              Our work & salon atmosphere.
            </h2>
            <p className="gallery-sublead lead">
              Real client cuts, colour, waves, and grooming photographed at Head Office salon in Rustomjee Global City.
            </p>
          </div>
        </motion.div>

        {/* Real Photo Masonry-Style Grid */}
        <div className="gallery-masonry-grid">
          {gallery.map((item, index) => (
            <motion.div
              key={item.id}
              className={`gallery-card aspect-${item.aspect} zoom-wrap`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={index}
              variants={fadeUp}
              onClick={() => setActiveItemIndex(index)}
              tabIndex={0}
              role="button"
              aria-label={`View photo: ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveItemIndex(index)
                }
              }}
            >
              <div className="gallery-media-container">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="gallery-real-img zoom-image"
                  loading="lazy"
                  width={item.width || 720}
                  height={item.height || 960}
                />
              </div>

              {/* Editorial Caption Bar */}
              <div className="gallery-card-caption">
                <div className="caption-text-group">
                  <span className="caption-index">0{index + 1}</span>
                  <span className="caption-title">{item.title}</span>
                </div>
                <span className="caption-tag">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note on Photography */}
        <div className="gallery-bottom-note hairline-top">
          <span className="note-text-small">
            Photographs taken on site at Head Office – A Family Salon, Virar West.
          </span>
          <span className="note-text-small">
            Click any image for full view.
          </span>
        </div>
      </div>

      {/* Lightbox Dialog */}
      {activeItem && (
        <Lightbox
          item={activeItem}
          onClose={() => setActiveItemIndex(null)}
          onPrev={() => setActiveItemIndex((prev) => (prev > 0 ? prev - 1 : prev))}
          onNext={() =>
            setActiveItemIndex((prev) =>
              prev < gallery.length - 1 ? prev + 1 : prev
            )
          }
          hasPrev={activeItemIndex > 0}
          hasNext={activeItemIndex < gallery.length - 1}
        />
      )}

      <style>{`
        .gallery-section {
          background-color: var(--bg);
          width: 100%;
          overflow: hidden;
          box-sizing: border-box;
        }

        .gallery-header {
          margin-bottom: 2.75rem;
          width: 100%;
        }

        .gallery-header-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
          align-items: baseline;
          width: 100%;
        }

        @media (min-width: 900px) {
          .gallery-header-grid {
            grid-template-columns: 1.2fr 0.8fr;
          }
        }

        .gallery-heading {
          max-width: 20ch;
        }

        .gallery-sublead {
          color: var(--ink-muted);
        }

        /* Masonry Grid */
        .gallery-masonry-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 600px) {
          .gallery-masonry-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.75rem;
          }
        }

        @media (min-width: 1000px) {
          .gallery-masonry-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 2.25rem;
          }
        }

        .gallery-card {
          display: flex;
          flex-direction: column;
          cursor: pointer;
          background: transparent;
          border-radius: var(--radius);
          width: 100%;
          box-sizing: border-box;
        }

        .gallery-card:focus-visible {
          outline: 2px solid var(--accent-deep);
          outline-offset: 4px;
        }

        .gallery-media-container {
          position: relative;
          width: 100%;
          border-radius: var(--radius);
          overflow: hidden;
          background: #E8E1D5;
          border: 1px solid rgba(31, 30, 28, 0.1);
          box-sizing: border-box;
        }

        .aspect-portrait .gallery-media-container {
          aspect-ratio: 3 / 4;
        }

        .aspect-square .gallery-media-container {
          aspect-ratio: 1 / 1;
        }

        .gallery-real-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Card Caption Underneath */
        .gallery-card-caption {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          padding-top: 0.75rem;
          border-bottom: 1px solid var(--line);
          padding-bottom: 0.45rem;
          gap: 0.5rem;
        }

        .caption-text-group {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          min-width: 0;
        }

        .caption-index {
          font-family: var(--font-sans);
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--accent-deep);
          flex-shrink: 0;
        }

        .caption-title {
          font-family: var(--font-serif);
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--ink);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .caption-tag {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          color: var(--ink-soft);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          flex-shrink: 0;
        }

        /* Bottom Note */
        .gallery-bottom-note {
          margin-top: 3rem;
          padding-top: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          color: var(--ink-soft);
          width: 100%;
        }

        @media (min-width: 640px) {
          .gallery-bottom-note {
            flex-direction: row;
            justify-content: space-between;
          }
        }

        .note-text-small {
          font-size: 0.8rem;
        }
      `}</style>
    </section>
  )
}
