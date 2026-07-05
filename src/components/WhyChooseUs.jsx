import React from "react";
import "./WhyChooseUs.css";

const WhyIcon = ({ name }) => {
  const icons = {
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
    clock: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    chart: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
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
  };

  return icons[name] || icons.settings;
};

const reasons = [
  {
    icon: "settings",
    title: "Deep Technical Expertise",
    desc: "Our team of 40+ engineers, architects, and designers brings decades of combined experience across every major technology stack.",
  },
  {
    icon: "clock",
    title: "On-Time Delivery",
    desc: "We follow agile methodologies with transparent roadmaps and weekly reporting, ensuring your project ships on schedule — every time.",
  },
  {
    icon: "chart",
    title: "Scalable Solutions",
    desc: "Everything we build is architected for growth. Our systems are designed to handle 10× your current load without breaking a sweat.",
  },
  {
    icon: "users",
    title: "Client-First Partnership",
    desc: "We act as a true extension of your team — not a vendor. Direct access to engineers, transparent communication, and zero hand-waiving.",
  },
];

const WhyChooseUs = () => (
  <section className="why" id="why-choose-us">
    <div className="why__container">
      <div className="why__left" data-reveal="left">
        <span className="section-tag">Why WelBert</span>
        <h2 className="why__heading">
          The team that <em>delivers</em> — not just promises
        </h2>
        <p className="why__body">
          We've worked with startups, scale-ups, and enterprise organizations
          across every industry. Our results speak for themselves — and so do
          our clients.
        </p>
        <a href="#contact" className="btn-primary">
          Schedule a free call →
        </a>
      </div>

      <div className="why__right">
        {reasons.map((r, i) => (
          <div
            key={r.title}
            className="why-card"
            data-reveal="right"
            data-delay={i * 70}
          >
            <div className="why-card__icon">
              <WhyIcon name={r.icon} />
            </div>
            <div className="why-card__content">
              <h3 className="why-card__title">{r.title}</h3>
              <p className="why-card__desc">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
