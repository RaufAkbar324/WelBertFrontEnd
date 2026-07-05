import React from 'react';
import './HowItWorks.css';

const steps = [
  {
    num: '01',
    color: '#1463ff',
    title: 'Design Visually',
    desc: 'Build layouts on a responsive visual canvas. Construct custom grids, align elements, and define CSS classes without writing manual files.',
    icon: (
      <svg viewBox="0 0 40 40" width="40" height="40" fill="none">
        <rect width="40" height="40" rx="6" fill="rgba(20,99,255,0.1)"/>
        <path d="M14 20l4 4 8-8" stroke="#1463ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="10" y="10" width="20" height="20" rx="2" stroke="#1463ff" strokeWidth="1.5" strokeDasharray="3 2"/>
      </svg>
    ),
  },
  {
    num: '02',
    color: '#ff7a00',
    title: 'Publish with CMS',
    desc: 'Structure dynamic content templates. Link database schemas directly to design elements, allowing marketers to publish pages instantly.',
    icon: (
      <svg viewBox="0 0 40 40" width="40" height="40" fill="none">
        <rect width="40" height="40" rx="6" fill="rgba(255,122,0,0.1)"/>
        <circle cx="20" cy="20" r="10" stroke="#ff7a00" strokeWidth="1.5"/>
        <path d="M10 20h20M20 10c-3 4-3 6-3 10s0 6 3 10M20 10c3 4 3 6 3 10s0 6-3 10" stroke="#ff7a00" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    num: '03',
    color: '#00d384',
    title: 'Optimize & Scale',
    desc: 'Host globally on Fastly edges with one click. Use native AI A/B testing and localized translations to maximize your conversion rates.',
    icon: (
      <svg viewBox="0 0 40 40" width="40" height="40" fill="none">
        <rect width="40" height="40" rx="6" fill="rgba(0,211,132,0.1)"/>
        <path d="M10 28l7-8 5 4 8-12" stroke="#00d384" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="30" cy="12" r="2" fill="#00d384"/>
      </svg>
    ),
  },
];

const HowItWorks = () => (
  <section className="how section section--light">
    <div className="container">
      <div className="how__header text-center" data-reveal="fade">
        <p className="label-sm mb-4" style={{ color: '#1463ff' }}>Publishing Lifecycle</p>
        <h2 className="heading-lg mb-6">
          How to build a web growth engine
        </h2>
      </div>

      <div className="how__steps">
        {steps.map((step, i) => (
          <div
            className="how-step"
            key={i}
            data-reveal
            data-delay={i * 100}
          >
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className="how-step__connector">
                <div
                  className="how-step__connector-line"
                  style={{ background: `linear-gradient(90deg, ${step.color}, ${steps[i + 1].color})` }}
                />
                <div className="how-step__connector-arrow" style={{ color: steps[i + 1].color }}>›</div>
              </div>
            )}

            {/* Card */}
            <div className="how-step__card" style={{ '--step-color': step.color }}>
              <div className="how-step__num" style={{ color: step.color }}>{step.num}</div>
              <div className="how-step__icon">{step.icon}</div>
              <h3 className="how-step__title">{step.title}</h3>
              <p className="how-step__desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="how__cta text-center" data-reveal="fade" data-delay="300">
        <a href="#contact" className="btn btn--primary" id="how-get-started">
          Get started for free
        </a>
        <a href="#services" className="btn btn--secondary" id="how-docs">Explore layout designer</a>
      </div>
    </div>
  </section>
);

export default HowItWorks;
