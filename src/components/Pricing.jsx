import React, { useState } from "react";
import "./Pricing.css";

const plans = [
  {
    name: "Starter",
    desc: "Learn the platform basics and build free staging sites.",
    price: { monthly: 0, annual: 0 },
    unit: "/mo",
    cta: "Start for free",
    ctaId: "pricing-starter",
    featured: false,
    features: [
      "2 web pages",
      "WelBert staging subdomain",
      "50 CMS database items",
      "1,000 monthly page views",
      "Standard template access",
    ],
    notIncluded: [
      "Custom domain connection",
      "Custom HTML/CSS export",
      "Collab branching & reviews",
    ],
  },
  {
    name: "Core",
    desc: "For designers and teams launching production-ready custom landing pages.",
    price: { monthly: 19, annual: 14 },
    unit: "/mo",
    badge: "Most popular",
    cta: "Get Core plan",
    ctaId: "pricing-growth",
    featured: true,
    features: [
      "Custom domain connection",
      "Unlimited web pages",
      "2,000 CMS database items",
      "50,000 monthly page views",
      "Custom HTML/CSS export",
      "Advanced form sync",
      "12 languages translation",
      "Email support within 24h",
    ],
    notIncluded: ["Collab branching & reviews"],
  },
  {
    name: "Growth",
    desc: "For scaling brands needing localized sites and dynamic CMS pipelines.",
    price: { monthly: 45, annual: 35 },
    unit: "/mo",
    cta: "Get Growth plan",
    ctaId: "pricing-enterprise",
    featured: false,
    features: [
      "Everything in Core",
      "10,000 CMS database items",
      "250,000 monthly page views",
      "Unlimited team editors",
      "Staging code reviews & branch merges",
      "Native site Optimize tools",
      "SOC 2 compliance logs",
      "Priority 4h tech support",
    ],
    notIncluded: [],
  },
];

const Pricing = () => {
  const [annual, setAnnual] = useState(false);

  return (
    <section className="pricing section" id="pricing">
      <div className="container">
        {/* Header */}
        <div className="pricing__header text-center" data-reveal="fade">
          <p className="label-sm mb-4" style={{ color: "#1463ff" }}>
            Pricing Plans
          </p>
          <h2 className="heading-lg mb-6">Simple, growth-driven pricing</h2>
          <p
            className="body-lg mb-8"
            style={{ maxWidth: "480px", margin: "0 auto 32px" }}
          >
            Build visually, host globally. Connect custom domains and scale
            content as your team grows.
          </p>

          {/* Toggle */}
          <div className="pricing__toggle" style={{ borderRadius: "8px" }}>
            <span
              className={`pricing__toggle-label ${!annual ? "active" : ""}`}
            >
              Monthly
            </span>
            <button
              className={`pricing__switch ${annual ? "active" : ""}`}
              onClick={() => setAnnual(!annual)}
              aria-label="Toggle annual billing"
              id="pricing-toggle"
            >
              <span className="pricing__switch-thumb" />
            </button>
            <span className={`pricing__toggle-label ${annual ? "active" : ""}`}>
              Annual
              <span
                className="pricing__save-badge"
                style={{
                  background: "rgba(20,99,255,0.1)",
                  color: "#1463ff",
                  border: "1px solid rgba(20,99,255,0.2)",
                }}
              >
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="pricing__grid">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card ${plan.featured ? "pricing-card--featured" : ""}`}
              data-reveal
              data-delay={i * 100}
              style={{
                borderRadius: "8px",
                borderColor: plan.featured ? "#1463ff" : undefined,
              }}
            >
              {plan.badge && (
                <div
                  className="pricing-card__badge"
                  style={{
                    background: "#1463ff",
                    boxShadow: "0 4px 12px rgba(20,99,255,0.25)",
                  }}
                >
                  {plan.badge}
                </div>
              )}

              <div className="pricing-card__header">
                <div
                  className="pricing-card__name"
                  style={{ color: plan.featured ? "#1463ff" : undefined }}
                >
                  {plan.name}
                </div>
                <p className="pricing-card__desc">{plan.desc}</p>
              </div>

              <div className="pricing-card__price">
                <span className="pricing-card__currency">$</span>
                <span className="pricing-card__amount">
                  {annual ? plan.price.annual : plan.price.monthly}
                </span>
                <span className="pricing-card__unit">{plan.unit}</span>
              </div>

              <a
                href="#contact"
                className={`btn pricing-card__cta ${plan.featured ? "btn--primary" : "btn--secondary"}`}
                id={plan.ctaId}
                style={{ borderRadius: "6px" }}
              >
                {plan.cta}
              </a>

              <div className="pricing-card__divider" />

              <ul className="pricing-card__features">
                {plan.features.map((f, fi) => (
                  <li
                    key={fi}
                    className="pricing-card__feature pricing-card__feature--included"
                  >
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                      <path
                        d="M3 8l4 4 6-7"
                        stroke={plan.featured ? "#1463ff" : "#00d384"}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
                {plan.notIncluded.map((f, fi) => (
                  <li
                    key={fi}
                    className="pricing-card__feature pricing-card__feature--excluded"
                  >
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                      <path
                        d="M4 4l8 8M12 4l-8 8"
                        stroke="#c8d0d9"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="pricing__note">
          Need custom compliance SLA, dedicated accounts, or higher hosting
          volumes?
          <a
            href="#contact"
            style={{ color: "#1463ff", fontWeight: 600, marginLeft: 4 }}
          >
            Explore WelBert Enterprise →
          </a>
        </p>
      </div>
    </section>
  );
};

export default Pricing;
