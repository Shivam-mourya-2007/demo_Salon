import React from 'react'
import Logo from './Logo'
import { siteConfig } from '../data/site'

export default function Footer() {
  const { contact, navigation, footer, brand } = siteConfig

  return (
    <footer className="footer-charcoal-bar" aria-label="Site Footer">
      <div className="container footer-container">
        {/* Top Tier: Logo & Navigation */}
        <div className="footer-top-tier">
          {/* Logo on Charcoal Surface using logo-full.png */}
          <div className="footer-brand-col">
            <Logo variant="full" imgHeight={46} />
            <p className="footer-brand-bio">
              A unisex family salon dedicated to gentle grooming, precision hair craft, and quiet salon care at Agarwal Lifestyle, Rustomjee Global City, Virar West.
            </p>
          </div>

          {/* Quick Links Navigation */}
          <div className="footer-links-col">
            <span className="footer-heading">Directory</span>
            <ul className="footer-nav-list">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="footer-nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="footer-contact-col">
            <span className="footer-heading">Inquiries & Desk</span>
            <div className="footer-contact-items">
              <a href={contact.callHref} className="footer-contact-link">
                <span className="contact-prefix">Reception:</span> {contact.callNumberDisplay}
              </a>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <span className="contact-prefix">WhatsApp:</span> {contact.whatsappDisplay}
              </a>
              <p className="footer-hours-text">
                {contact.hours.schedule} • Opens {contact.hours.opens}
              </p>
            </div>
          </div>
        </div>

        {/* Middle Tier: Full Address Line */}
        <div className="footer-address-bar hairline-top">
          <span className="address-label">Address</span>
          <p className="address-full">{contact.address.full}</p>
        </div>

        {/* Bottom Tier: Copyright & Credit Placeholder */}
        <div className="footer-bottom-tier hairline-top">
          <div className="footer-copyright">
            © {footer.copyrightYear} {brand.legalName}. All rights reserved.
          </div>

          <div className="footer-credit">
            <span className="credit-placeholder">{footer.credit}</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-charcoal-bar {
          background-color: var(--charcoal);
          color: var(--charcoal-text);
          padding-top: clamp(3rem, 6vw, 5rem);
          padding-bottom: clamp(2rem, 4vw, 3.5rem);
          border-top: 1px solid rgba(245, 241, 234, 0.12);
          width: 100%;
          overflow: hidden;
          box-sizing: border-box;
        }

        .footer-container {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          width: 100%;
          box-sizing: border-box;
        }

        .footer-top-tier {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.25rem;
          width: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 860px) {
          .footer-top-tier {
            grid-template-columns: 1.4fr 0.8fr 1fr;
            gap: 3.5rem;
          }
        }

        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          min-width: 0;
        }

        .footer-brand-bio {
          font-size: 0.85rem;
          color: var(--charcoal-muted);
          max-width: 44ch;
          line-height: 1.6;
        }

        .footer-heading {
          display: block;
          font-family: var(--font-sans);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 1rem;
        }

        .footer-nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .footer-nav-link {
          font-size: 0.85rem;
          color: var(--charcoal-muted);
          transition: color var(--transition-fast), padding-left var(--transition-fast);
        }

        .footer-nav-link:hover {
          color: #F5F1EA;
          padding-left: 0.25rem;
        }

        .footer-contact-items {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .footer-contact-link {
          font-size: clamp(0.85rem, 2.5vw, 0.92rem);
          color: #F5F1EA;
          transition: color var(--transition-fast);
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .footer-contact-link:hover {
          color: var(--accent);
        }

        .contact-prefix {
          font-size: 0.72rem;
          color: var(--charcoal-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-right: 0.35rem;
        }

        .footer-hours-text {
          font-size: 0.8rem;
          color: var(--charcoal-muted);
          margin-top: 0.25rem;
        }

        /* Middle Address Bar */
        .footer-address-bar {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          padding-top: 1.5rem;
          border-top-color: rgba(245, 241, 234, 0.12);
        }

        @media (min-width: 680px) {
          .footer-address-bar {
            flex-direction: row;
            align-items: baseline;
            gap: 1.5rem;
          }
        }

        .address-label {
          font-family: var(--font-sans);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent);
          flex-shrink: 0;
        }

        .address-full {
          font-size: 0.85rem;
          color: var(--charcoal-muted);
          line-height: 1.5;
        }

        /* Bottom Tier */
        .footer-bottom-tier {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          padding-top: 1.5rem;
          border-top-color: rgba(245, 241, 234, 0.12);
          align-items: flex-start;
          font-size: 0.78rem;
          color: rgba(245, 241, 234, 0.5);
        }

        @media (min-width: 680px) {
          .footer-bottom-tier {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }

        .credit-placeholder {
          font-family: var(--font-sans);
          font-size: 0.78rem;
          letter-spacing: 0.06em;
          color: rgba(245, 241, 234, 0.7);
        }
      `}</style>
    </footer>
  )
}
