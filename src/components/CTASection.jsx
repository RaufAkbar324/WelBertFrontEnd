import React from "react";
import "./CTASection.css";

const CTASection = () => {
  const badges = [
    { icon: "🔒", text: "ISO 27001 Secure" },
    { icon: "🛡️", text: "SOC 2 Type II Certified" },
    { icon: "⚡", text: "Fastly & AWS Global edge" },
    { icon: "📈", text: "Native AEO AI search rank" },
  ];

  const chartPath =
    "M0,70 L25,56 L50,62 L75,44 L100,48 L125,32 L150,37 L175,22 L200,26 L225,12 L250,17 L275,8 L300,14";
  const chartFill = chartPath + " L300,80 L0,80Z";

  return (
    <section className="cta-section" style={{ background: "#000" }}>
      <div className="cta-section__bg">
        <div
          className="cta-blob cta-blob--1"
          style={{
            background:
              "radial-gradient(circle, rgba(20,99,255,0.2) 0%, transparent 70%)",
          }}
        />
        <div
          className="cta-blob cta-blob--2"
          style={{
            background:
              "radial-gradient(circle, rgba(0,211,132,0.15) 0%, transparent 70%)",
          }}
        />
        <div
          className="cta-grid"
          style={{
            backgroundImage:
              "linear-gradient(rgba(20,99,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(20,99,255,0.03) 1px, transparent 1px)",
          }}
        />
      </div>

      <div className="container cta-section__inner">
        {/* ── Left: Copy ── */}
        <div className="cta-section__content">
          <p
            className="label-sm mb-4"
            style={{ color: "rgba(255,255,255,0.4)" }}
            data-reveal
          >
            Get Started
          </p>
          <h2 className="cta-section__title" data-reveal data-delay="80">
            Create the website
            <br />
            you want.
          </h2>
          <p className="cta-section__subtitle" data-reveal data-delay="160">
            Design, build, and optimize digital brands visually. Start building
            on WelBert subdomain for free and scale as your traffic climbs.
          </p>

          <div className="cta-section__actions" data-reveal data-delay="240">
            <a
              href="#contact"
              className="btn btn--primary cta-section__btn-primary"
              id="cta-start"
              style={{ borderRadius: "6px" }}
            >
              Get started — free
            </a>
            <a
              href="#contact"
              className="btn btn--dark-outline"
              id="cta-sales"
              style={{ borderRadius: "6px" }}
            >
              Contact sales
            </a>
          </div>

          <div className="cta-section__badges" data-reveal data-delay="320">
            {badges.map((b, i) => (
              <div className="cta-badge" key={i}>
                <span>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Edge visual ── */}
        <div
          className="cta-section__visual"
          data-reveal="right"
          data-delay="100"
        >
          {/* Dashboard card */}
          <div
            className="cta-dashboard"
            style={{ background: "#111", border: "1px solid #333" }}
          >
            <div className="cta-dashboard__header">
              <div>
                <div className="cta-dashboard__title" style={{ color: "#fff" }}>
                  Analytics Dashboard
                </div>
                <div
                  className="cta-dashboard__subtitle"
                  style={{ color: "#888" }}
                >
                  Layout conversion stats
                </div>
              </div>
              <div
                className="cta-dashboard__period"
                style={{ background: "#222", color: "#aaa" }}
              >
                <span
                  className="cta-live-dot"
                  style={{ background: "#00d384" }}
                />
                Active Test
              </div>
            </div>

            <div className="cta-dashboard__amount" style={{ color: "#fff" }}>
              +28.4%
            </div>
            <div className="cta-dashboard__change" style={{ color: "#00d384" }}>
              <svg viewBox="0 0 10 10" width="12" height="12" fill="none">
                <path d="M5 1L9 5H1L5 1z" fill="#00d384" />
              </svg>
              Optimized variant B vs A
            </div>

            {/* Sparkline chart */}
            <div className="cta-chart">
              <svg
                viewBox="0 0 300 80"
                className="cta-chart__svg"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1463ff" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#1463ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={chartFill} fill="url(#cg)" />
                <path
                  d={chartPath}
                  fill="none"
                  stroke="#1463ff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Endpoint dot */}
                <circle cx="300" cy="14" r="4" fill="#1463ff" />
                <circle
                  cx="300"
                  cy="14"
                  r="8"
                  fill="none"
                  stroke="#1463ff"
                  strokeWidth="1.5"
                  opacity="0.4"
                >
                  <animate
                    attributeName="r"
                    values="4;12;4"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.5;0;0.5"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>

            {/* Bottom stats */}
            <div
              className="cta-dashboard__stats"
              style={{ borderTop: "1px solid #333" }}
            >
              {[
                {
                  label: "Visitor sessions",
                  value: "142,500",
                  change: "+12%",
                  color: "#1463ff",
                },
                {
                  label: "Click rate",
                  value: "8.42%",
                  change: "+2.8%",
                  color: "#00d384",
                },
                {
                  label: "Bounce reduction",
                  value: "-14%",
                  change: "Stable",
                  color: "#ff7a00",
                },
              ].map((s, i) => (
                <div className="cta-dash-stat" key={i}>
                  <div
                    className="cta-dash-stat__label"
                    style={{ color: "#666" }}
                  >
                    {s.label}
                  </div>
                  <div
                    className="cta-dash-stat__value"
                    style={{ color: "#fff" }}
                  >
                    {s.value}
                  </div>
                  <div
                    className="cta-dash-stat__change"
                    style={{ color: s.color }}
                  >
                    {s.change}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating page element style card */}
          <div
            className="cta-card animate-float"
            style={{
              background: "linear-gradient(135deg, #1463ff 0%, #004ee6 100%)",
              borderRadius: "8px",
            }}
          >
            <div className="cta-card__top">
              <span className="cta-card__bank">Style panel visual</span>
              <div
                className="cta-card__chip"
                style={{ background: "rgba(255,255,255,0.1)" }}
              >
                <div className="chip-grid" />
              </div>
            </div>
            <div className="cta-card__number">selector: .heading-1</div>
            <div className="cta-card__bottom">
              <div>
                <div className="cta-card__meta-label">font-weight</div>
                <div className="cta-card__meta-value">900 (black)</div>
              </div>
              <div>
                <div className="cta-card__meta-label">size</div>
                <div className="cta-card__meta-value">64px</div>
              </div>
              <div className="cta-card__logo">🎨</div>
            </div>
          </div>

          {/* Success toast */}
          <div
            className="cta-toast"
            style={{
              background: "#111",
              border: "1px solid #333",
              color: "#fff",
            }}
          >
            <div className="cta-toast__icon">✅</div>
            <div>
              <div className="cta-toast__title">CMS Collection Sync</div>
              <div className="cta-toast__sub">12 articles loaded · now</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
