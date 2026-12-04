import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../data/site'

export default function Services() {
  const { serviceGroups, contact } = siteConfig
  const [activeGroup, setActiveGroup] = useState(serviceGroups[0].id)

  const scrollToGroup = (id) => {
    setActiveGroup(id)
    const element = document.getElementById(`service-group-${id}`)
    if (element) {
      const yOffset = -90
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: (custom = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: custom * 0.05,
      },
    }),
  }

  return (
    <section id="services" className="services-section section-pad" aria-label="Services Menu">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="services-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="section-kicker">Service Menu</div>
          <div className="services-title-lockup">
            <h2 className="services-heading">
              Services & Pricing
            </h2>
            <p className="services-intro lead">
              Precision haircuts, bespoke colour, facials, bridal dressing, nail care, and family grooming at Rustomjee Global City.
            </p>
          </div>
        </motion.div>

        {/* Editorial Two-Column Section */}
        <div className="services-editorial-layout">
          {/* Left: Sticky Directory of Service Groups */}
          <aside className="services-sidebar">
            <div className="sidebar-sticky-inner">
              <span className="sidebar-label">Directory</span>
              <nav className="groups-nav" aria-label="Service categories navigation">
                {serviceGroups.map((group, idx) => (
                  <button
                    key={group.id}
                    type="button"
                    className={`group-nav-item ${activeGroup === group.id ? 'is-active' : ''}`}
                    onClick={() => scrollToGroup(group.id)}
                  >
                    <span className="group-nav-num">0{idx + 1}</span>
                    <span className="group-nav-text">{group.title}</span>
                    {group.hasPhoto && <span className="group-photo-badge" title="Features photo gallery">●</span>}
                  </button>
                ))}
              </nav>

              <div className="sidebar-consult-card hairline-top">
                <span className="consult-title">Appointments & Inquiries</span>
                <p className="consult-text">
                  Call the desk or message us on WhatsApp for exact pricing based on hair length, density, and preferred stylist.
                </p>
                <div className="consult-actions">
                  <a href={contact.callHref} className="btn btn-outline sidebar-call-btn">
                    Call Reception
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Right: Service Groups Display */}
          <div className="services-content-col">
            {serviceGroups.map((group, groupIdx) => (
              <motion.div
                key={group.id}
                id={`service-group-${group.id}`}
                className={`service-group-section ${group.hasPhoto ? 'group-with-photo' : 'group-text-only'}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                custom={groupIdx % 3}
                variants={fadeUp}
                onViewportEnter={() => setActiveGroup(group.id)}
              >
                {/* Photo Tile for Groups that have a photo */}
                {group.hasPhoto && (
                  <div className="group-photo-tile zoom-wrap">
                    <img
                      src={group.image}
                      alt={group.alt}
                      className="group-tile-image zoom-image"
                      loading="lazy"
                      width="720"
                      height="480"
                    />
                    <div className="group-tile-fade">
                      <span className="tile-category-index">0{groupIdx + 1}</span>
                      <h3 className="tile-group-title">{group.title}</h3>
                      <p className="tile-group-subline">{group.tagline}</p>
                    </div>
                  </div>
                )}

                {/* Header for Text-Only Groups */}
                {!group.hasPhoto && (
                  <div className="group-text-header hairline-top">
                    <div className="text-header-top">
                      <span className="text-group-num">0{groupIdx + 1}</span>
                      <h3 className="text-group-title">{group.title}</h3>
                    </div>
                    <p className="text-group-subline">{group.tagline}</p>
                  </div>
                )}

                {/* Clean Service Items Rows with Hairline Dividers */}
                <ul className="service-rows-list">
                  {group.items.map((item) => (
                    <li key={item.name} className="service-row hairline-bottom">
                      <span className="service-item-name">{item.name}</span>
                      <div className="service-item-meta">
                        <span className="service-price-tag">{item.price}</span>
                        <a
                          href={`${contact.whatsappHref}&text=Hi,%20I'd%20like%20to%20book%20an%20appointment%20for%20${encodeURIComponent(item.name)}.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="service-book-link"
                          title={`Book ${item.name} via WhatsApp`}
                        >
                          Book ↗
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Bottom Service Terms Note */}
            <div className="services-bottom-card hairline-top">
              <span className="bottom-card-kicker">Consultations</span>
              <p className="bottom-card-text">
                All prices are confirmed prior to commencement following consultation. To book bridal packages, technical colour, or multiple family services, please reach out in advance.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .services-section {
          background-color: var(--bg);
          width: 100%;
          overflow: hidden;
          box-sizing: border-box;
        }

        .services-header {
          margin-bottom: 2.75rem;
          width: 100%;
        }

        .services-title-lockup {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          align-items: baseline;
          width: 100%;
        }

        @media (min-width: 900px) {
          .services-title-lockup {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
          }
        }

        .services-heading {
          max-width: 18ch;
        }

        .services-intro {
          color: var(--ink-muted);
        }

        /* Two-Column Editorial Structure */
        .services-editorial-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 960px) {
          .services-editorial-layout {
            grid-template-columns: 280px 1fr;
            gap: 4rem;
          }
        }

        @media (min-width: 1100px) {
          .services-editorial-layout {
            grid-template-columns: 310px 1fr;
            gap: 5rem;
          }
        }

        /* Left Sticky Sidebar */
        .services-sidebar {
          width: 100%;
        }

        .sidebar-sticky-inner {
          display: flex;
          flex-direction: column;
        }

        @media (min-width: 960px) {
          .sidebar-sticky-inner {
            position: sticky;
            top: 96px;
            max-height: calc(100vh - 120px);
            overflow-y: auto;
            padding-right: 1rem;
          }
        }

        .sidebar-label {
          font-family: var(--font-sans);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--accent-deep);
          margin-bottom: 0.85rem;
          display: block;
        }

        /* Mobile horizontal scroll / Desktop vertical stack */
        .groups-nav {
          display: flex;
          gap: 0.45rem;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          padding-bottom: 0.85rem;
          margin-bottom: 1.5rem;
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 960px) {
          .groups-nav {
            flex-direction: column;
            gap: 0.25rem;
            overflow-x: visible;
            padding-bottom: 0;
            margin-bottom: 2rem;
          }
        }

        .group-nav-item {
          background: transparent;
          border: 1px solid var(--line);
          border-radius: var(--radius);
          padding: 0.5rem 0.85rem;
          font-family: var(--font-sans);
          font-size: 0.78rem;
          color: var(--ink-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.65rem;
          white-space: nowrap;
          text-align: left;
          transition: all var(--transition-fast);
          flex-shrink: 0;
        }

        @media (min-width: 960px) {
          .group-nav-item {
            border: none;
            border-left: 2px solid transparent;
            border-radius: 0;
            padding: 0.6rem 0.75rem;
            font-size: 0.88rem;
          }
        }

        .group-nav-item:hover {
          color: var(--ink);
          background-color: rgba(228, 220, 207, 0.3);
        }

        .group-nav-item.is-active {
          background-color: var(--charcoal);
          color: #F5F1EA;
          border-color: var(--charcoal);
        }

        @media (min-width: 960px) {
          .group-nav-item.is-active {
            background-color: rgba(228, 220, 207, 0.4);
            color: var(--ink);
            border-left-color: var(--accent-deep);
            font-weight: 500;
          }
        }

        .group-nav-num {
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--accent-deep);
        }

        .group-nav-item.is-active .group-nav-num {
          color: var(--accent);
        }

        @media (min-width: 960px) {
          .group-nav-item.is-active .group-nav-num {
            color: var(--accent-deep);
          }
        }

        .group-nav-text {
          flex: 1;
        }

        .group-photo-badge {
          font-size: 0.5rem;
          color: var(--accent);
          opacity: 0.8;
        }

        /* Sidebar Consult Card */
        .sidebar-consult-card {
          display: none;
          padding-top: 1.5rem;
          margin-top: 1rem;
        }

        @media (min-width: 960px) {
          .sidebar-consult-card {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
          }
        }

        .consult-title {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--ink);
        }

        .consult-text {
          font-size: 0.82rem;
          color: var(--ink-muted);
          line-height: 1.5;
        }

        .consult-actions {
          margin-top: 0.5rem;
        }

        .sidebar-call-btn {
          width: 100%;
          font-size: 0.75rem;
          padding: 0.65rem 1rem;
        }

        /* Right Content Column */
        .services-content-col {
          display: flex;
          flex-direction: column;
          gap: 3.5rem;
          width: 100%;
          min-width: 0;
        }

        .service-group-section {
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        /* Photo Tiles for Hair, Colour & Waves, Men's Grooming, Nails */
        .group-photo-tile {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          min-height: 220px;
          border-radius: var(--radius);
          overflow: hidden;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(31, 30, 28, 0.1);
        }

        @media (min-width: 600px) {
          .group-photo-tile {
            aspect-ratio: 21 / 9;
            min-height: 260px;
          }
        }

        .group-tile-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Bottom charcoal fade */
        .group-tile-fade {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(28, 27, 26, 0.94) 0%,
            rgba(28, 27, 26, 0.65) 45%,
            transparent 100%
          );
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: clamp(1rem, 3.5vw, 1.75rem);
          color: #F5F1EA;
        }

        .tile-category-index {
          font-family: var(--font-sans);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 0.25rem;
        }

        .tile-group-title {
          font-family: var(--font-serif);
          font-size: clamp(1.6rem, 3.5vw, 2.3rem);
          font-weight: 400;
          color: #F5F1EA;
          line-height: 1.1;
          margin-bottom: 0.25rem;
        }

        .tile-group-subline {
          font-family: var(--font-sans);
          font-size: clamp(0.78rem, 1.8vw, 0.88rem);
          color: rgba(245, 241, 234, 0.85);
          max-width: 54ch;
        }

        /* Text-Only Header for Groups without photo */
        .group-text-header {
          padding-top: 1.75rem;
          margin-bottom: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .text-header-top {
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
        }

        .text-group-num {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          color: var(--accent-deep);
        }

        .text-group-title {
          font-family: var(--font-serif);
          font-size: clamp(1.45rem, 3vw, 2rem);
          font-weight: 400;
          color: var(--ink);
        }

        .text-group-subline {
          font-size: 0.85rem;
          color: var(--ink-muted);
        }

        /* Service Rows List */
        .service-rows-list {
          list-style: none;
          width: 100%;
        }

        .service-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.95rem 0;
          gap: 1rem;
          width: 100%;
          box-sizing: border-box;
          transition: background-color var(--transition-fast);
        }

        .service-row:hover {
          background-color: rgba(228, 220, 207, 0.25);
          padding-left: 0.35rem;
          padding-right: 0.35rem;
        }

        .service-item-name {
          font-family: var(--font-serif);
          font-size: clamp(1.05rem, 2.2vw, 1.25rem);
          color: var(--ink);
          font-weight: 500;
          letter-spacing: -0.01em;
        }

        .service-item-meta {
          display: flex;
          align-items: center;
          gap: clamp(0.75rem, 2vw, 1.25rem);
          flex-shrink: 0;
        }

        .service-price-tag {
          font-family: var(--font-sans);
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--ink-soft);
          white-space: nowrap;
        }

        .service-book-link {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent-deep);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-xs);
          border: 1px solid rgba(169, 98, 95, 0.3);
          transition: all var(--transition-fast);
          white-space: nowrap;
        }

        .service-book-link:hover {
          background-color: var(--accent-deep);
          color: #FFFFFF;
          border-color: var(--accent-deep);
        }

        /* Bottom Card */
        .services-bottom-card {
          padding-top: 1.5rem;
          margin-top: 1rem;
        }

        .bottom-card-kicker {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent-deep);
          display: block;
          margin-bottom: 0.25rem;
        }

        .bottom-card-text {
          font-size: 0.85rem;
          color: var(--ink-muted);
          line-height: 1.55;
          max-width: 65ch;
        }
      `}</style>
    </section>
  )
}
