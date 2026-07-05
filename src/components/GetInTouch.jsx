import React, { useState, useRef, useEffect } from 'react';
import './GetInTouch.css';

const perks = [
  'Free initial consultation',
  'No-commitment project scoping',
  'Response within 24 hours',
];

const services = [
  'Software Development',
  'Web Development',
  'Mobile App Development',
  'AI & Machine Learning',
  'Cloud & DevOps',
  'UI/UX Design',
  'Other',
];

const ServiceSelect = ({ value, onChange, required }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (service) => {
    onChange(service);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false);
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen((o) => !o);
    }
  };

  return (
    <div className="contact__select" ref={wrapRef}>
      <button
        type="button"
        id="contact-service"
        className={`contact__select-trigger${open ? ' contact__select-trigger--open' : ''}${!value ? ' contact__select-trigger--placeholder' : ''}`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{value || 'Select a service'}</span>
        <svg className="contact__select-chevron" viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul className="contact__select-menu" role="listbox" aria-label="Service options">
          {services.map((service) => (
            <li key={service} role="option" aria-selected={value === service}>
              <button
                type="button"
                className={`contact__select-option${value === service ? ' contact__select-option--active' : ''}`}
                onClick={() => handleSelect(service)}
              >
                {service}
              </button>
            </li>
          ))}
        </ul>
      )}

      {required && (
        <input
          type="text"
          tabIndex={-1}
          aria-hidden="true"
          value={value}
          onChange={() => {}}
          required
          className="contact__select-hidden"
        />
      )}
    </div>
  );
};

const GetInTouch = () => {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__bg" aria-hidden="true">
        <div className="contact__glow contact__glow--1" />
        <div className="contact__glow contact__glow--2" />
        <div className="contact__grid-pattern" />
      </div>

      <div className="contact__container">
        <div className="contact__left" data-reveal="left">
          <span className="section-tag section-tag--light">Let's Talk</span>
          <h2 className="contact__heading">
            Ready to build something <em>great?</em>
          </h2>
          <p className="contact__body">
            Whether you have a clear vision or just a rough idea — we'll help you
            shape it into a product that wins. Drop us a message and we'll get back
            within 24 hours.
          </p>

          <ul className="contact__perks">
            {perks.map((perk) => (
              <li key={perk} className="contact__perk">
                <span className="contact__perk-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="none">
                    <path
                      d="M16.667 5.833L8.333 14.167 3.333 9.167"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="contact__right" data-reveal="right">
          {sent ? (
            <div className="contact__success">
              <span className="contact__success-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M15 24.5l6 6 12-13"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3>Message received!</h3>
              <p>We'll reach out within 24 hours. Looking forward to talking!</p>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__row">
                <div className="contact__field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-service">Service</label>
                <ServiceSelect
                  value={form.service}
                  onChange={(service) => setForm((f) => ({ ...f, service }))}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your project…"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact__submit">
                <span>Send Message</span>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4 10h12M11 5l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
