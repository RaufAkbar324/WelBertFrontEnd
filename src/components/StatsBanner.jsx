import React from 'react';
import './StatsBanner.css';

const stats = [
  {
    value: '$817B+',
    label: 'Total payment volume',
    sub: 'processed in 2023',
    color: '#635bff',
  },
  {
    value: '250M+',
    label: 'API requests per day',
    sub: 'at peak throughput',
    color: '#0073e6',
  },
  {
    value: '500+',
    label: 'Payments integrations',
    sub: 'in the Stripe App Marketplace',
    color: '#00c896',
  },
  {
    value: '135+',
    label: 'Currencies supported',
    sub: 'across 195+ countries',
    color: '#ff8c42',
  },
];

const StatsBanner = () => (
  <div className="stats-banner">
    <div className="stats-banner__inner container">
      {stats.map((s, i) => (
        <div
          className="stats-banner__item"
          key={i}
          data-reveal="scale"
          data-delay={i * 80}
        >
          {i > 0 && <div className="stats-banner__divider" />}
          <div className="stats-banner__value" style={{ color: s.color }}>
            {s.value}
          </div>
          <div className="stats-banner__label">{s.label}</div>
          <div className="stats-banner__sub">{s.sub}</div>
        </div>
      ))}
    </div>
  </div>
);

export default StatsBanner;
