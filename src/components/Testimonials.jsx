import React, { useState } from 'react';
import './Testimonials.css';
import testimonial1 from '../assets/Testimonial1.jpg';
import testimonial2 from '../assets/Testimonial2.jpg';
import testimonial3 from '../assets/Testimonial3.jpg';
import testimonial4 from '../assets/Testimonial4.jpg';

const testimonials = [
  {
    quote: "WelBert helped us launch faster, look sharper, and convert more visitors without slowing the team down. The experience felt premium from day one.",
    author: "Rob Alfano",
    role: "VP of Digital Marketing",
    company: "Verifone",
    rating: 5,
    image: testimonial1,
    highlight: "Boosted conversion rate by 38%",
  },
  {
    quote: "Our team finally had a beautiful, fast website that sales and marketing could both own. It made every launch feel polished and effortless.",
    author: "Elizabeth Walton Egan",
    role: "CMO",
    company: "Lattice",
    rating: 5,
    image: testimonial2,
    highlight: "Improved engagement across all campaigns",
  },
  {
    quote: "What stood out most was how simple it became for designers and writers to collaborate. The workflow feels intuitive and incredibly efficient.",
    author: "Theresa Ma",
    role: "Associate Creative Director, Brand",
    company: "Dropbox",
    rating: 5,
    image: testimonial3,
    highlight: "Cut content handoff time in half",
  },
  {
    quote: "The final product felt modern, strategic, and trustworthy. Our clients noticed the difference immediately and so did our revenue.",
    author: "Nina Patel",
    role: "Founder",
    company: "Northstar Studio",
    rating: 5,
    image: testimonial4,
    highlight: "Raised customer trust and retention",
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const currentTestimonial = testimonials[active];

  return (
    <section className="testimonials section section--gray" id="customers">
      <div className="container">
        <div className="testimonials__intro" data-reveal="fade">
          <p className="testimonials__eyebrow">Client love</p>
          <h2 className="heading-lg">Loved by ambitious teams worldwide</h2>
          <p className="body-lg testimonials__intro-copy">
            Brands trust WelBert to turn their ideas into polished digital experiences that feel premium and perform beautifully.
          </p>
        </div>

        <div className="testimonials__layout">
          <article className="testimonial-feature" data-reveal="scale" data-delay="150">
            <div className="testimonial-feature__media">
              <img src={currentTestimonial.image} alt={currentTestimonial.author} />
              <div className="testimonial-feature__badge">Featured review</div>
            </div>

            <div className="testimonial-feature__content">
              <div className="testimonial-feature__stars">
                {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              <p className="testimonial-feature__quote">“{currentTestimonial.quote}”</p>

              <div className="testimonial-feature__footer">
                <div>
                  <div className="testimonial-feature__author">{currentTestimonial.author}</div>
                  <div className="testimonial-feature__role">
                    {currentTestimonial.role} at <strong>{currentTestimonial.company}</strong>
                  </div>
                </div>
                <div className="testimonial-feature__highlight">{currentTestimonial.highlight}</div>
              </div>
            </div>
          </article>

          <div className="testimonials__selector-list" data-reveal="fade" data-delay="200">
            {testimonials.map((testimonial, i) => (
              <button
                key={i}
                className={`testimonial-selector ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`View testimonial from ${testimonial.author}`}
              >
                <img src={testimonial.image} alt={testimonial.author} className="testimonial-selector__image" />
                <div className="testimonial-selector__details">
                  <span className="testimonial-selector__name">{testimonial.author}</span>
                  <span className="testimonial-selector__company">{testimonial.company}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
