import React, { useState } from 'react';
import './Features.css';

const products = [
  {
    color: '#1463ff',
    bg: 'rgba(20,99,255,0.04)',
    label: 'Visual Designer',
    headline: 'Design with the full power of CSS, visually',
    body: 'Take control of HTML5, CSS3, and JavaScript within a visual canvas. Build flexbox layouts, grids, custom classes, and interactions without writing code.',
    href: '#products',
    stat: { value: '100%', label: 'CSS layout control' },
    visual: (
      <div className="feat-visual feat-visual--payments">
        <div className="pay-card pay-card--visa" style={{ background: '#222', border: '1px solid #333' }}>
          <div className="pay-card__chip" style={{ background: '#ff7a00' }}/><div className="pay-card__stripe">display: grid;</div>
          <div className="pay-card__brand" style={{color:'#1463ff',fontWeight:900,fontSize:'0.65rem'}}>FLEXBOX</div>
        </div>
        <div className="pay-card pay-card--mc" style={{ background: '#1a1a1a', border: '1px solid #333' }}>
          <div className="pay-mc-circles"><div style={{background:'#00d384'}}/><div style={{background:'#1463ff',marginLeft:-7}}/></div>
          <div className="pay-card__stripe">justify: space-between;</div>
        </div>
        <div className="pay-toast" style={{ background: '#1a1a1a', border: '1px solid #333', color: '#fff' }}>
          <span style={{fontSize:'1.1rem',color:'#1463ff'}}>⚡</span>
          <div><div style={{fontWeight:700,fontSize:'0.8rem'}}>Grid system aligned</div><div style={{fontSize:'0.7rem',opacity:.6}}>12-columns grid active</div></div>
        </div>
      </div>
    ),
  },
  {
    color: '#ff7a00',
    bg: 'rgba(255,122,0,0.04)',
    label: 'Dynamic CMS',
    headline: 'Structure and manage structured content',
    body: 'Define custom schemas, link database tables, and design dynamic page templates. Empower marketers and writers to add content directly.',
    href: '#products',
    stat: { value: 'Unlimited', label: 'custom database records' },
    visual: (
      <div className="feat-visual feat-visual--connect">
        <div className="connect-flow">
          {['Schema','CMS Database','Web Page'].map((n,i) => (
            <React.Fragment key={n}>
              {i > 0 && <div className="connect-arrow" style={{color:'#ff7a00'}}>→</div>}
              <div className="connect-node" style={{borderColor: i===1 ? '#ff7a00' : '#333', color: i===1 ? '#ff7a00' : '#888', background: '#111'}}>{n}</div>
            </React.Fragment>
          ))}
        </div>
        <div className="connect-bars">
          {[65,85,45,90,70,55,80].map((h,i) => (
            <div key={i} className="connect-bar" style={{height:`${h}%`, background:'rgba(255,122,0,'+(0.3+i*0.08)+')'}}/>
          ))}
        </div>
      </div>
    ),
  },
  {
    color: '#00d384',
    bg: 'rgba(0,211,132,0.04)',
    label: 'Managed Hosting',
    headline: 'Fast, secure, and globally scale hosting',
    body: 'Launch on a serverless infrastructure powered by AWS and Fastly. Enjoy guaranteed 99.99% uptime, automatic SSL, and HTTP/3 support.',
    href: '#products',
    stat: { value: '99.99%', label: 'guaranteed hosting SLA' },
    visual: (
      <div className="feat-visual feat-visual--billing">
        <div className="billing-card" style={{ background: '#1a1a1a', border: '1px solid #333', color: '#fff' }}>
          <div className="billing-label" style={{ color: '#888' }}>Global CDN Edge Traffic</div>
          <div className="billing-amount" style={{ color: '#fff' }}>940M requests</div>
          <div className="billing-chart">
            {[20,35,28,55,42,68,75,60,82,71,90,85].map((h,i) => (
              <div key={i} className="billing-bar" style={{height:`${h}%`, background: 'linear-gradient(180deg, #00d384, rgba(0,211,132,0.2))'}}/>
            ))}
          </div>
          <div className="billing-row" style={{ color: '#aaa' }}><span>Region Nodes</span><span style={{fontWeight:700,color:'#fff'}}>48 Edge Sites</span></div>
          <div className="billing-row" style={{ color: '#aaa' }}><span>Cache Hit Rate</span><span style={{color:'#00d384',fontWeight:700}}>99.2%</span></div>
        </div>
      </div>
    ),
  },
  {
    color: '#f5339c',
    bg: 'rgba(245,51,156,0.04)',
    label: 'Localization',
    headline: 'Tailor and localize pages per country',
    body: 'Translate text layouts, customize images, and adjust SEO settings for international regions. Serve localized versions of every page instantly.',
    href: '#products',
    stat: { value: '135+', label: 'regions & languages supported' },
    visual: (
      <div className="feat-visual feat-visual--radar">
        <div className="radar-ring radar-ring--3" style={{ borderColor: 'rgba(245,51,156,0.15)' }}/>
        <div className="radar-ring radar-ring--2" style={{ borderColor: 'rgba(245,51,156,0.2)' }}/>
        <div className="radar-ring radar-ring--1" style={{ borderColor: 'rgba(245,51,156,0.3)' }}/>
        <div className="radar-center">🌐</div>
        {[{x:'20%',y:'25%',c:'#00d384'},{x:'70%',y:'15%',c:'#f5339c'},{x:'80%',y:'65%',c:'#f5339c'},{x:'15%',y:'70%',c:'#00d384'},{x:'50%',y:'75%',c:'#f5339c'}].map((d,i) => (
          <div key={i} className="radar-dot" style={{left:d.x,top:d.y,background:d.c}}/>
        ))}
      </div>
    ),
  },
  {
    color: '#ff7a00',
    bg: 'rgba(255,122,0,0.04)',
    label: 'Optimize',
    headline: 'Native A/B testing and AI personalization',
    body: 'Run visual A/B tests, customize content for different target audiences, and optimize layouts for conversion with native AI-powered engines.',
    href: '#products',
    stat: { value: '25%+', label: 'average conversion lift' },
    visual: (
      <div className="feat-visual feat-visual--issuing">
        <div className="issue-card" style={{ background: 'linear-gradient(135deg, #ff7a00, #ff5500)', boxShadow: 'none' }}>
          <div className="issue-card__top">
            <span style={{fontSize:'0.7rem',fontWeight:700,opacity:.8}}>Variant testing</span>
            <div style={{width:28,height:20,background:'rgba(255,255,255,0.25)',borderRadius:4}}/>
          </div>
          <div style={{fontSize:'0.85rem',letterSpacing:'0.1em',margin:'16px 0',opacity:.85}}>A/B OPTIMIZATION</div>
          <div className="issue-card__bottom">
            <div><div style={{fontSize:'0.55rem',opacity:.5,textTransform:'uppercase',letterSpacing:'0.08em'}}>WINNING VARIANT</div><div style={{fontWeight:700,fontSize:'0.75rem'}}>Variant B (+28%)</div></div>
            <div className="issue-card__logo">📈</div>
          </div>
        </div>
        <div className="issue-limit" style={{ background: '#1a1a1a', border: '1px solid #333', color: '#fff' }}>
          <div style={{fontSize:'0.75rem',fontWeight:600,marginBottom:6}}>Experiment Progress</div>
          <div className="issue-limit-bar" style={{ background: '#333' }}><div style={{width:'85%', background:'#ff7a00'}}/></div>
          <div style={{fontSize:'0.7rem',color:'#888',marginTop:4}}>92,400 visitors reached</div>
        </div>
      </div>
    ),
  },
  {
    color: '#1463ff',
    bg: 'rgba(20,99,255,0.04)',
    label: 'Analyze',
    headline: 'Understand layout activity with native reports',
    body: 'Monitor traffic counts, track button clicks, measure conversions, and study page scroll heights — all without cookies or third-party tags.',
    href: '#products',
    stat: { value: 'Privacy', label: 'first native analytics' },
    visual: (
      <div className="feat-visual feat-visual--treasury">
        {[{label:'Page Views',val:'1.2M views',icon:'👁️'},{label:'Click-Through',val:'8.4%',icon:'🖱️'},{label:'Bounce Rate',val:'32%',icon:'📉'}].map((r,i)=>(
          <div key={i} className="treasury-row" style={{ background: '#1a1a1a', border: '1px solid #333', color: '#fff' }}>
            <span>{r.icon}</span>
            <span style={{flex:1,fontSize:'0.8rem',fontWeight:500,color:'#bbb'}}>{r.label}</span>
            <span style={{fontSize:'0.85rem',fontWeight:700,color: i===1?'#1463ff':undefined}}>{r.val}</span>
          </div>
        ))}
      </div>
    ),
  },
];

const Features = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="features section section--light" id="products">
      <div className="container">

        {/* Header */}
        <div className="features__header" data-reveal="fade">
          <p className="label-sm mb-4" style={{ color: '#1463ff' }}>The Webflow Platform</p>
          <h2 className="heading-lg mb-6">
            Make your website a growth engine
          </h2>
          <p className="body-lg" style={{ maxWidth: 520, margin: '0 auto' }}>
            AI has raised the stakes: Now websites need to resonate with humans, rank in AI search, and drive real revenue. Webflow is the platform modern teams choose to build sites that do it all.
          </p>
        </div>

        {/* Bento grid */}
        <div className="features__grid">
          {products.map((p, i) => (
            <div
              key={i}
              className={`feat-card ${hovered === i ? 'feat-card--hovered' : ''}`}
              data-reveal
              data-delay={i * 70}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ '--feat-color': p.color, '--feat-bg': p.bg, borderColor: hovered === i ? p.color : undefined }}
            >
              <div className="feat-card__bar" />

              {/* Visual wrapper */}
              <div className="feat-card__visual" style={{ background: '#111' }}>{p.visual}</div>

              {/* Copy */}
              <div className="feat-card__body">
                <span className="feat-card__label" style={{ color: p.color }}>{p.label}</span>
                <h3 className="feat-card__title" style={{ fontSize: '1.05rem', fontWeight: 800 }}>{p.headline}</h3>
                <p className="feat-card__desc">{p.body}</p>
                <div className="feat-card__footer">
                  <div className="feat-card__stat">
                    <span className="feat-card__stat-val" style={{ color: p.color }}>{p.stat.value}</span>
                    <span className="feat-card__stat-label">{p.stat.label}</span>
                  </div>
                  <a href={p.href} className="btn-link feat-card__link" style={{ color: p.color }}>
                    Explore {p.label.toLowerCase()}
                    <svg viewBox="0 0 10 10" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M0.5 5.5h7"/><path d="M1.5 1.5l4 4-4 4"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
