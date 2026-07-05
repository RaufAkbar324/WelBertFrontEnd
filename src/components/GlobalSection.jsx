import React from "react";
import "./GlobalSection.css";

const regions = [
  {
    name: "US-East Node",
    status: "Operational",
    color: "#1463ff",
    coords: { x: "22%", y: "35%" },
  },
  {
    name: "EU-West Node",
    status: "Operational",
    color: "#00d384",
    coords: { x: "47%", y: "28%" },
  },
  {
    name: "APAC-East Node",
    status: "Operational",
    color: "#ff7a00",
    coords: { x: "75%", y: "35%" },
  },
  {
    name: "LATAM-South Node",
    status: "Operational",
    color: "#f5339c",
    coords: { x: "28%", y: "62%" },
  },
  {
    name: "ME-North Node",
    status: "Operational",
    color: "#1463ff",
    coords: { x: "57%", y: "47%" },
  },
  {
    name: "AF-South Node",
    status: "Operational",
    color: "#00d384",
    coords: { x: "48%", y: "58%" },
  },
];

const stats = [
  { val: "1.4B+", label: "Monthly edge page views", icon: "🌍" },
  { val: "99.99%", label: "Guaranteed Hosting SLA", icon: "⚡" },
  { val: "300K+", label: "Scaling teams using us", icon: "👥" },
  { val: "100+", label: "Global edge datacenters", icon: "🏢" },
];

const GlobalSection = () => (
  <section className="global section">
    <div className="container">
      <div className="global__layout">
        {/* ── Left ── */}
        <div className="global__content">
          <p className="label-sm mb-4" style={{ color: "#1463ff" }} data-reveal>
            Scale & Security
          </p>
          <h2 className="heading-lg mb-6" data-reveal data-delay="80">
            Enterprise-grade hosting.
            <br />
            Global-scale delivery.
          </h2>
          <p
            className="body-lg mb-8"
            data-reveal
            data-delay="160"
            style={{ maxWidth: 440 }}
          >
            Launch on a serverless hosting network designed to process billions
            of monthly hits with zero maintenance downtime or server configs.
          </p>

          <div className="global__stats-grid">
            {stats.map((s, i) => (
              <div
                key={i}
                className="global__stat"
                data-reveal
                data-delay={240 + i * 60}
                style={{ borderRadius: "8px" }}
              >
                <div className="global__stat-icon">{s.icon}</div>
                <div
                  className="global__stat-val"
                  style={{
                    background: "linear-gradient(135deg, #1463ff, #00d384)",
                  }}
                >
                  {s.val}
                </div>
                <div className="global__stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <a
            href="#services"
            className="btn btn--primary mt-8"
            id="global-infra"
            data-reveal
            data-delay="480"
            style={{ width: "fit-content" }}
          >
            Learn about our infrastructure
          </a>
        </div>

        {/* ── Right: Globe ── */}
        <div className="global__visual" data-reveal="right" data-delay="100">
          <div className="global__globe-wrap">
            {/* SVG Globe */}
            <svg viewBox="0 0 400 400" className="globe-svg" aria-hidden="true">
              <defs>
                <radialGradient id="sphereGrad" cx="38%" cy="35%" r="55%">
                  <stop offset="0%" stopColor="#121212" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#1e1e1e" stopOpacity="0.4" />
                </radialGradient>
                <filter id="glowFilter">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <circle
                cx="200"
                cy="200"
                r="185"
                fill="url(#sphereGrad)"
                stroke="#333"
                strokeWidth="1.5"
              />

              {[-120, -80, -40, 0, 40, 80, 120].map((dy, i) => {
                const r = Math.sqrt(Math.max(0, 185 * 185 - dy * dy));
                return r > 5 ? (
                  <ellipse
                    key={i}
                    cx="200"
                    cy="200+dy"
                    rx={r}
                    ry={Math.max(2, r * 0.06)}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />
                ) : null;
              })}

              {[0, 30, 60, 90, 120, 150].map((a, i) => (
                <ellipse
                  key={i}
                  cx="200"
                  cy="200"
                  rx={Math.abs(Math.sin((a * Math.PI) / 180)) * 185 || 1}
                  ry="185"
                  fill="none"
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="1"
                />
              ))}

              {[
                {
                  d: "M 120 160 Q 175 120 240 170",
                  c: "rgba(20,99,255,0.4)",
                  dur: "3s",
                },
                {
                  d: "M 240 170 Q 295 155 310 180",
                  c: "rgba(0,211,132,0.3)",
                  dur: "2.8s",
                },
                {
                  d: "M 120 160 Q 135 210 150 240",
                  c: "rgba(255,122,0,0.3)",
                  dur: "3.5s",
                },
                {
                  d: "M 240 170 Q 255 215 240 250",
                  c: "rgba(245,51,156,0.3)",
                  dur: "2.5s",
                },
                {
                  d: "M 150 240 Q 195 270 240 250",
                  c: "rgba(20,99,255,0.2)",
                  dur: "4s",
                },
              ].map((arc, i) => (
                <path
                  key={i}
                  d={arc.d}
                  fill="none"
                  stroke={arc.c}
                  strokeWidth="1.8"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="0"
                    to="-20"
                    dur={arc.dur}
                    repeatCount="indefinite"
                  />
                </path>
              ))}

              {[
                { cx: 120, cy: 160, color: "#1463ff", size: 5, delay: "0s" },
                { cx: 240, cy: 170, color: "#00d384", size: 6, delay: "0.8s" },
                { cx: 300, cy: 180, color: "#ff7a00", size: 5, delay: "1.5s" },
                { cx: 150, cy: 240, color: "#f5339c", size: 4, delay: "0.4s" },
                { cx: 240, cy: 250, color: "#1463ff", size: 5, delay: "1.2s" },
                { cx: 190, cy: 145, color: "#00d384", size: 4, delay: "0.7s" },
                { cx: 330, cy: 215, color: "#ff7a00", size: 4, delay: "2s" },
              ].map((dot, i) => (
                <g key={i} filter="url(#glowFilter)">
                  <circle
                    cx={dot.cx}
                    cy={dot.cy}
                    r={dot.size}
                    fill={dot.color}
                    opacity="0.9"
                  />
                  <circle
                    cx={dot.cx}
                    cy={dot.cy}
                    r={dot.size}
                    fill="none"
                    stroke={dot.color}
                    strokeWidth="1"
                    opacity="0"
                  >
                    <animate
                      attributeName="r"
                      values={`${dot.size};${dot.size + 12};${dot.size}`}
                      dur="2.5s"
                      begin={dot.delay}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.7;0;0.7"
                      dur="2.5s"
                      begin={dot.delay}
                      repeatCount="indefinite"
                    />
                  </circle>
                </g>
              ))}
            </svg>

            {/* Live badge */}
            <div className="globe-badge" style={{ borderRadius: "8px" }}>
              <span className="status-dot" style={{ background: "#00d384" }} />
              Live Edge Routing Active
            </div>
          </div>

          {/* Region status grid */}
          <div className="global__regions">
            {regions.map((r, i) => (
              <div
                className="global__region"
                key={i}
                data-reveal
                data-delay={180 + i * 50}
                style={{ borderRadius: "8px" }}
              >
                <span
                  className="global__region-dot"
                  style={{ background: r.color }}
                />
                <span className="global__region-name">{r.name}</span>
                <span className="global__region-status">
                  <span
                    className="status-dot"
                    style={{ background: "#00d384" }}
                  />
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default GlobalSection;
