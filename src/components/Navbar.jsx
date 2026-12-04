import React, { useState, useEffect } from 'react'
import Logo from './Logo'
import { siteConfig } from '../data/site'

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  return (
    <header className={`navbar-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand Logo on Charcoal Surface: logo-mark.png + Cormorant caps wordmark */}
        <a href="#home" className="navbar-brand" onClick={() => setMobileMenuOpen(false)}>
          <Logo variant="mark" imgHeight={34} />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="navbar-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {siteConfig.navigation.map((item) => {
              const sectionId = item.href.replace('#', '')
              const isActive = activeSection === sectionId
              return (
                <li key={item.label} className="nav-item">
                  <a
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                    {isActive && <span className="active-dot" aria-hidden="true" />}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Action CTAs */}
        <div className="navbar-actions">
          <a
            href={siteConfig.contact.callHref}
            className="navbar-phone-link"
            title="Call reception"
          >
            <span className="phone-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span className="phone-text">{siteConfig.contact.callNumberDisplay}</span>
          </a>

          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent navbar-cta-btn"
          >
            Book via WhatsApp
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger-bar ${mobileMenuOpen ? 'bar-open-top' : ''}`} />
            <span className={`hamburger-bar ${mobileMenuOpen ? 'bar-open-bot' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
        <div className="mobile-menu-inner">
          <div className="mobile-menu-header">
            <Logo variant="mark" imgHeight={30} />
            <button
              type="button"
              className="mobile-close-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <ul className="mobile-nav-list">
            {siteConfig.navigation.map((item, idx) => {
              const sectionId = item.href.replace('#', '')
              const isActive = activeSection === sectionId
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="mobile-nav-index">0{idx + 1}</span>
                    <span className="mobile-nav-text">{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="mobile-menu-footer">
            <div className="mobile-info-block">
              <span className="mobile-info-label">Address</span>
              <p className="mobile-info-text">{siteConfig.contact.address.full}</p>
            </div>
            <div className="mobile-info-block">
              <span className="mobile-info-label">Hours</span>
              <p className="mobile-info-text">{siteConfig.contact.hours.display}</p>
            </div>
            <div className="mobile-actions-grid">
              <a href={siteConfig.contact.callHref} className="btn btn-charcoal-outline">
                Call {siteConfig.contact.callNumber}
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                WhatsApp Booking
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .navbar-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background-color: var(--charcoal);
          border-bottom: 1px solid rgba(245, 241, 234, 0.12);
          transition: border-color var(--transition-fast), background-color var(--transition-fast);
          width: 100%;
          max-width: 100vw;
          box-sizing: border-box;
        }

        .navbar-header.is-scrolled {
          border-bottom-color: rgba(245, 241, 234, 0.22);
        }

        .navbar-container {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0.75rem var(--gutter);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          box-sizing: border-box;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          text-decoration: none;
          min-width: 0;
          flex-shrink: 1;
        }

        .navbar-nav {
          display: none;
        }

        @media (min-width: 960px) {
          .navbar-nav {
            display: block;
          }
        }

        .nav-list {
          display: flex;
          align-items: center;
          gap: 2rem;
          list-style: none;
        }

        .nav-link {
          position: relative;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(245, 241, 234, 0.72);
          transition: color var(--transition-fast);
          padding: 0.35rem 0;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #F5F1EA;
        }

        .active-dot {
          display: inline-block;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: var(--accent);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-shrink: 0;
        }

        .navbar-phone-link {
          display: none;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-sans);
          font-size: 0.82rem;
          letter-spacing: 0.05em;
          color: rgba(245, 241, 234, 0.85);
          transition: color var(--transition-fast);
        }

        .navbar-phone-link:hover {
          color: #F5F1EA;
        }

        @media (min-width: 1100px) {
          .navbar-phone-link {
            display: inline-flex;
          }
        }

        .navbar-cta-btn {
          display: none;
          padding: 0.55rem 1.15rem;
          font-size: 0.76rem;
        }

        @media (min-width: 768px) {
          .navbar-cta-btn {
            display: inline-flex;
          }
        }

        .mobile-toggle {
          background: transparent;
          border: none;
          cursor: pointer;
          width: 36px;
          height: 36px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          padding: 0;
          flex-shrink: 0;
        }

        @media (min-width: 960px) {
          .mobile-toggle {
            display: none;
          }
        }

        .hamburger-bar {
          display: block;
          width: 20px;
          height: 1.5px;
          background-color: #F5F1EA;
          transition: transform var(--transition-smooth), opacity var(--transition-smooth);
        }

        .bar-open-top {
          transform: translateY(3.25px) rotate(45deg);
        }

        .bar-open-bot {
          transform: translateY(-3.25px) rotate(-45deg);
        }

        /* Mobile Menu Drawer */
        .mobile-menu-drawer {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          background-color: var(--charcoal);
          z-index: 200;
          transform: translateY(-100%);
          transition: transform var(--transition-smooth);
          overflow-y: auto;
          box-sizing: border-box;
        }

        .mobile-menu-drawer.is-open {
          transform: translateY(0);
        }

        .mobile-menu-inner {
          min-height: 100%;
          display: flex;
          flex-direction: column;
          padding: 1.25rem var(--gutter) 2.5rem;
          max-width: 540px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .mobile-menu-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid rgba(245, 241, 234, 0.15);
        }

        .mobile-close-btn {
          background: transparent;
          border: 1px solid rgba(245, 241, 234, 0.25);
          color: #F5F1EA;
          font-size: 1rem;
          width: 36px;
          height: 36px;
          border-radius: var(--radius);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-nav-list {
          list-style: none;
          padding: 1.75rem 0;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .mobile-nav-link {
          display: flex;
          align-items: baseline;
          gap: 1.25rem;
          padding: 0.65rem 0;
          color: rgba(245, 241, 234, 0.8);
          border-bottom: 1px solid rgba(245, 241, 234, 0.08);
          transition: color var(--transition-fast), padding-left var(--transition-fast);
        }

        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          color: #F5F1EA;
          padding-left: 0.5rem;
        }

        .mobile-nav-index {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          color: var(--accent);
        }

        .mobile-nav-text {
          font-family: var(--font-serif);
          font-size: clamp(1.4rem, 4.5vw, 1.85rem);
          font-weight: 300;
          letter-spacing: 0.02em;
        }

        .mobile-menu-footer {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(245, 241, 234, 0.15);
        }

        .mobile-info-block {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .mobile-info-label {
          font-size: 0.68rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(245, 241, 234, 0.5);
        }

        .mobile-info-text {
          font-size: 0.85rem;
          color: rgba(245, 241, 234, 0.85);
          line-height: 1.45;
        }

        .mobile-actions-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 0.65rem;
          margin-top: 0.5rem;
        }

        @media (max-width: 360px) {
          .mobile-actions-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </header>
  )
}
