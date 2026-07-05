import React from 'react';
import './Footer.css';
import logo from '../assets/Logo.png';

const footerLinks = [
  {
    title: 'Platform',
    links: [
      { label: 'Visual Designer',       badge: null },
      { label: 'Dynamic CMS',           badge: null },
      { label: 'Managed Hosting',       badge: null },
      { label: 'Localization',          badge: null },
      { label: 'A/B Optimize',          badge: 'New' },
      { label: 'Native Analyze',        badge: null },
      { label: 'Apps & API',            badge: null },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'For Marketers',         badge: null },
      { label: 'For Designers',         badge: null },
      { label: 'For Developers',         badge: null },
      { label: 'For Agencies',          badge: null },
      { label: 'For Enterprise',        badge: null },
      { label: 'Customer Stories',      badge: null },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Webflow University',    badge: null },
      { label: 'Platform Blog',         badge: null },
      { label: 'Video Guides',          badge: null },
      { label: 'Ebooks & Whitepapers',  badge: null },
      { label: 'Community Forum',       badge: null },
      { label: 'App Directory',         badge: null },
      { label: 'Hire an Expert',        badge: null },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About WelBert',        badge: null },
      { label: 'Careers',             badge: '12 open' },
      { label: 'Press & Media',        badge: null },
      { label: 'Terms of Service',     badge: null },
      { label: 'Privacy Policy',       badge: null },
      { label: 'System Status',        badge: null },
    ],
  },
];

const socials = [
  { name: 'X (Twitter)',
    icon: <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor"><path d="M11.99 8.53L18.1 1.5h-1.46l-5.3 6.17L7.08 1.5H2.5l6.42 9.34L2.5 18.5h1.46l5.61-6.52 4.48 6.52H18.5L11.99 8.53zm-1.99 2.32l-.65-.93L4.16 2.7h2.23l4.17 5.97.65.93 5.42 7.76h-2.23l-4.4-6.51z"/></svg> },
  { name: 'LinkedIn',
    icon: <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor"><path d="M17.5 1.5H2.5A1 1 0 001.5 2.5v15a1 1 0 001 1h15a1 1 0 001-1v-15a1 1 0 00-1-1zM6.5 16.5H4v-8h2.5v8zM5.25 7.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zM16.5 16.5h-2.5V12c0-.94-.02-2.14-1.3-2.14-1.31 0-1.51 1.02-1.51 2.08v4.56H8.7v-8H11v1.09h.03c.33-.62 1.13-1.28 2.32-1.28 2.48 0 2.94 1.63 2.94 3.75v4.44z"/></svg> },
  { name: 'GitHub',
    icon: <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor"><path d="M10 1.5a8.5 8.5 0 00-2.69 16.57c.43.08.59-.18.59-.4v-1.43c-2.38.51-2.88-1.15-2.88-1.15-.39-1-.95-1.26-.95-1.26-.77-.53.06-.52.06-.52.85.06 1.3.87 1.3.87.76 1.3 2 .92 2.48.7.08-.55.3-.92.54-1.13-1.9-.22-3.9-.95-3.9-4.23 0-.93.33-1.7.87-2.3-.09-.22-.38-1.09.08-2.27 0 0 .71-.23 2.33.87a8.1 8.1 0 014.24 0c1.62-1.1 2.33-.87 2.33-.87.46 1.18.17 2.05.08 2.27.54.6.87 1.37.87 2.3 0 3.29-2 4.01-3.91 4.22.31.27.58.79.58 1.6v2.37c0 .22.15.48.59.4A8.5 8.5 0 0010 1.5z"/></svg> },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        {/* Main footer grid */}
        <div className="footer__main">

          {/* Brand column */}
          <div className="footer__brand" data-reveal="fade">
            <a href="/" className="footer__logo" aria-label="WelBert Home">
              <img src={logo} alt="WelBert" className="footer__logo-img" />
            </a>
            <p className="footer__tagline">
              The visual web development platform for modern scaling businesses. Design, build, optimize, and publish visually.
            </p>

            {/* Social links */}
            <div className="footer__socials">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href="#contact"
                  className="footer__social"
                  aria-label={s.name}
                  title={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="footer__links-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {footerLinks.map((col, ci) => (
              <div
                className="footer__col"
                key={col.title}
                data-reveal
                data-delay={ci * 60}
              >
                <h3 className="footer__col-title">{col.title}</h3>
                <ul className="footer__col-links">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href="#about" className="footer__link">
                        {link.label}
                        {link.badge && (
                          <span className="footer__link-badge">{link.badge}</span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} WelBert Technologies, Inc. All rights reserved.
          </p>
          <nav className="footer__legal" aria-label="Legal links">
            {['Terms of Service', 'Privacy Policy', 'Cookie Settings', 'Security Logs'].map((l) => (
              <a key={l} href="#contact" className="footer__legal-link">{l}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
