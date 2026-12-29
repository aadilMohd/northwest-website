import React from 'react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { SITE, NAV_LINKS } from '../seo/site';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollWithOffset = (el) => {
    const yCoordinate = el.getBoundingClientRect().top + window.pageYOffset;
    const yOffset = -80;
    window.scrollTo({ top: yCoordinate + yOffset, behavior: 'smooth' });
  };

  // Hash targets on the homepage need HashLink, real routes need Link.
  const linkFor = (item) =>
    item.path.includes('#') ? (
      <HashLink smooth to={item.path} scroll={scrollWithOffset} className="footer-link">
        {item.label}
      </HashLink>
    ) : (
      <Link to={item.path} className="footer-link">
        {item.label}
      </Link>
    );

  const homepageAnchors = [
    { path: '/#home', label: 'Home' },
    { path: '/#catalogue', label: 'Catalogue' },
    { path: '/#gallery', label: 'Gallery' },
    { path: '/#clients', label: 'Clients' },
    { path: '/#about', label: 'About Us' },
    { path: '/#contact', label: 'Contact' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-brand">NORTHWEST</h3>
            <p className="footer-text">
              Quality textiles and uniform solutions since {SITE.foundingDate}, providing
              premium garments for every industry with exceptional craftsmanship.
            </p>
          </div>

          <nav aria-label="Site sections">
            <h4 className="footer-heading">QUICK LINKS</h4>
            <ul className="footer-links">
              {homepageAnchors.map((item) => (
                <li key={item.label}>{linkFor(item)}</li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Main pages">
            <h4 className="footer-heading">OUR PAGES</h4>
            <ul className="footer-links">
              {NAV_LINKS.filter((item) => item.path !== '/').map((item) => (
                <li key={item.path}>{linkFor(item)}</li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="footer-heading">CONTACT INFO</h4>
            <address className="footer-address">
              <p>
                {SITE.address.streetAddress}
                <br />
                {SITE.address.addressLocality}, {SITE.address.addressRegion}{' '}
                {SITE.address.postalCode}
              </p>
              <p>
                <a href={`tel:${SITE.telephone}`} className="footer-link">
                  {SITE.telephoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="footer-link">
                  {SITE.email}
                </a>
              </p>
              <p>
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  View on Google Maps
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="footer-divider">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div
            className="back-to-top"
            onClick={scrollToTop}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && scrollToTop()}
            aria-label="Back to top"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
