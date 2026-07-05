import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import logo from "../assets/Logo.png";

const NavIcon = ({ name }) => {
  const icons = {
    code: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    globe: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    mobile: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    ai: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    cloud: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
    design: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="13.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="10.5" r="2.5" />
        <circle cx="8.5" cy="7.5" r="2.5" />
        <circle cx="6.5" cy="12.5" r="2.5" />
        <path d="M12 22c4.4 0 8-3.6 8-8 0-1.2-.3-2.3-.8-3.3L12 22z" />
      </svg>
    ),
    check: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    tool: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    star: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    book: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
    users: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    building: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </svg>
    ),
    settings: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
    heart: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    cart: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
    grad: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    home: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    briefcase: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    info: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
    target: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    sync: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </svg>
    ),
    bulb: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M15.09 14A5 5 0 0 0 16 9a6 6 0 0 0-6-6 6 6 0 0 0-6 6 5 5 0 0 0 1 5" />
      </svg>
    ),
    rocket: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
    news: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
        <line x1="10" y1="6" x2="18" y2="6" />
        <line x1="10" y1="10" x2="18" y2="10" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    default: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  };

  return icons[name] || icons.default;
};

const dropdownMeta = {
  services: { subtitle: "End-to-end development expertise" },
  portfolio: { subtitle: "Proof of work and client impact" },
  solutions: { subtitle: "Industry-specific digital products" },
  company: { subtitle: "Who we are and how we work" },
};

const navItems = [
  { label: "Home", key: "home", href: "#hero" },
  {
    label: "Services",
    key: "services",
    items: [
      {
        icon: "code",
        label: "Software Development",
        desc: "Custom software solutions for your business",
        href: "#services",
      },
      {
        icon: "globe",
        label: "Web Development",
        desc: "Responsive and scalable web applications",
        href: "#services",
      },
      {
        icon: "mobile",
        label: "Mobile App Development",
        desc: "Native and cross-platform mobile apps",
        href: "#services",
      },
      {
        icon: "ai",
        label: "AI & Machine Learning",
        desc: "Intelligent automation and predictive models",
        href: "#services",
      },
      {
        icon: "cloud",
        label: "Cloud & DevOps",
        desc: "Cloud infrastructure and CI/CD pipelines",
        href: "#services",
      },
      {
        icon: "design",
        label: "UI/UX Design",
        desc: "User-centric and beautiful interfaces",
        href: "#services",
      },
      {
        icon: "check",
        label: "Quality Assurance",
        desc: "Automated and manual testing services",
        href: "#services",
      },
      {
        icon: "tool",
        label: "Maintenance & Support",
        desc: "Ongoing maintenance and technical support",
        href: "#services",
      },
    ],
  },
  {
    label: "Portfolio",
    key: "portfolio",
    items: [
      {
        icon: "star",
        label: "Featured Projects",
        desc: "Explore our best and most impactful work",
        href: "#projects",
      },
      {
        icon: "book",
        label: "Case Studies",
        desc: "In-depth looks at how we solve complex problems",
        href: "#projects",
      },
      {
        icon: "users",
        label: "Client Success Stories",
        desc: "Testimonials and results from our partners",
        href: "#testimonials",
      },
      {
        icon: "building",
        label: "Industries Served",
        desc: "Tailored solutions across various sectors",
        href: "#projects",
      },
      {
        icon: "settings",
        label: "Technologies Used",
        desc: "The modern stacks powering our projects",
        href: "#projects",
      },
    ],
  },
  {
    label: "Solutions",
    key: "solutions",
    items: [
      {
        icon: "heart",
        label: "Healthcare Solutions",
        desc: "Secure platforms for medical providers",
        href: "#services",
      },
      {
        icon: "briefcase",
        label: "Fintech Solutions",
        desc: "Innovative financial technology and banking apps",
        href: "#services",
      },
      {
        icon: "cart",
        label: "E-commerce Solutions",
        desc: "Scalable online stores and marketplaces",
        href: "#services",
      },
      {
        icon: "grad",
        label: "Education Platforms",
        desc: "E-learning and school management systems",
        href: "#services",
      },
      {
        icon: "home",
        label: "Real Estate Systems",
        desc: "Property management and listing platforms",
        href: "#services",
      },
      {
        icon: "building",
        label: "Enterprise Solutions",
        desc: "Large-scale software for corporate needs",
        href: "#services",
      },
    ],
  },
  {
    label: "Company",
    key: "company",
    items: [
      {
        icon: "info",
        label: "About Us",
        desc: "Discover our story, mission, and core values",
        href: "#about",
      },
      {
        icon: "target",
        label: "Mission & Vision",
        desc: "Our long-term goals and guiding principles",
        href: "#values",
      },
      {
        icon: "users",
        label: "Leadership Team",
        desc: "Meet the experts driving our innovation",
        href: "#about",
      },
      {
        icon: "sync",
        label: "Our Process",
        desc: "How we deliver success from start to finish",
        href: "#services",
      },
      {
        icon: "bulb",
        label: "Why Choose Us",
        desc: "The unique advantages of working with us",
        href: "#why-choose-us",
      },
      {
        icon: "rocket",
        label: "Careers",
        desc: "Join our growing team of professionals",
        href: "#contact",
      },
      {
        icon: "users",
        label: "Partners",
        desc: "Collaborating with industry-leading organizations",
        href: "#testimonials",
      },
      {
        icon: "news",
        label: "News & Insights (Blog)",
        desc: "Latest updates, articles, and industry news",
        href: "#about",
      },
    ],
  },
  { label: "Contact", key: "contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [dockToTop, setDockToTop] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 12);
      setDockToTop(currentY > 20);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleMouseEnter = (key) => {
    clearTimeout(timerRef.current);
    setActiveMenu(key);
  };

  const handleMouseLeave = () => {
    timerRef.current = setTimeout(() => setActiveMenu(null), 120);
  };

  return (
    <header
      className={`navbar ${scrolled ? "navbar--scrolled" : ""} ${dockToTop ? "navbar--docked" : ""} ${mobileOpen ? "navbar--mobile-open" : ""}`}
      ref={navRef}
    >
      <div className="navbar__inner">
        <a href="/" className="navbar__brand" aria-label="WelBert Home">
          <img src={logo} alt="WelBert" className="navbar__logo-img" />
        </a>

        <nav className="navbar__nav" aria-label="Main navigation">
          <ul className="navbar__list">
            {navItems.map((item) => (
              <li
                key={item.key}
                className={`navbar__item ${activeMenu === item.key ? "navbar__item--open" : ""}`}
                onMouseEnter={() => item.items && handleMouseEnter(item.key)}
                onMouseLeave={handleMouseLeave}
              >
                {item.items ? (
                  <>
                    <button
                      type="button"
                      className="navbar__trigger"
                      aria-expanded={activeMenu === item.key}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <svg
                        className="navbar__chevron"
                        viewBox="0 0 16 16"
                        width="12"
                        height="12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 6l4 4 4-4"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    {activeMenu === item.key && (
                      <div
                        className="navbar__dropdown"
                        onMouseEnter={() => handleMouseEnter(item.key)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="navbar__dropdown-header">
                          <span className="navbar__dropdown-title">
                            {item.label}
                          </span>
                          <span className="navbar__dropdown-subtitle">
                            {dropdownMeta[item.key]?.subtitle}
                          </span>
                        </div>
                        <div className="navbar__dropdown-grid">
                          {item.items.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              className="navbar__dropdown-item"
                            >
                              <span className="navbar__dropdown-icon">
                                <NavIcon name={sub.icon} />
                              </span>
                              <span className="navbar__dropdown-body">
                                <span className="navbar__dropdown-label">
                                  {sub.label}
                                  {sub.badge && (
                                    <span className="navbar__badge">
                                      {sub.badge}
                                    </span>
                                  )}
                                </span>
                                <span className="navbar__dropdown-desc">
                                  {sub.desc}
                                </span>
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={item.href}
                    className={`navbar__trigger navbar__trigger--link${item.key === "home" ? " navbar__trigger--active" : ""}`}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a href="#contact" className="navbar__signin" id="nav-signin">
            Contact us
          </a>
          <a href="#contact" className="navbar__start" id="nav-start">
            Book a call
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4 10h12M11 5l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <button
          type="button"
          className={`navbar__hamburger ${mobileOpen ? "open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile">
          {navItems.map((item) => (
            <div key={item.key} className="navbar__mobile-group">
              {item.items ? (
                <>
                  <div className="navbar__mobile-title">{item.label}</div>
                  {item.items.map((sub) => (
                    <a
                      key={sub.label}
                      href={sub.href}
                      className="navbar__mobile-item"
                      onClick={() => setMobileOpen(false)}
                    >
                      {sub.label}
                    </a>
                  ))}
                </>
              ) : (
                <a
                  href={item.href}
                  className="navbar__mobile-title navbar__mobile-title--link"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}
          <div className="navbar__mobile-actions">
            <a
              href="#contact"
              className="navbar__mobile-signin"
              onClick={() => setMobileOpen(false)}
            >
              Contact us
            </a>
            <a
              href="#contact"
              className="navbar__mobile-start"
              onClick={() => setMobileOpen(false)}
            >
              Book a call
              <svg
                viewBox="0 0 20 20"
                width="14"
                height="14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 10h12M11 5l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
