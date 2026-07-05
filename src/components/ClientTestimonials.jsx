import React from 'react';
import { motion } from 'framer-motion';
import './ClientTestimonials.css';
import testimonial1 from '../assets/Testimonial1.jpg';
import testimonial3 from '../assets/Testimonial3.jpg';
import testimonial4 from '../assets/Testimonial4.jpg';

const testimonials = [
  {
    quote: "WelBert didn't just build us software — they transformed how we operate. Our AI platform went live 3 weeks ahead of schedule and is already saving us millions.",
    name: 'George Smith',
    role: 'CTO',
    company: 'NovaCorp Inc.',
    image: testimonial1,
  },
  {
    quote: "From day one, the team treated our product like their own. The attention to detail, the proactive communication — it's unlike any vendor relationship we've had.",
    name: 'James Okonkwo',
    role: 'Head of Product',
    company: 'Meridian Health',
    image: testimonial4,
  },
  {
    quote: "We scaled from 50K to 2M daily users in under a year. WelBert's architecture made that possible. I can't recommend them highly enough.",
    name: 'William Taylor',
    role: 'VP Engineering',
    company: 'ShopSphere Global',
    image: testimonial3,
  },
];

const trustStats = [
  { value: '4.9', suffix: '/5', label: 'Average client rating' },
  { value: '120', suffix: '+', label: 'Projects delivered' },
  { value: '98', suffix: '%', label: 'Client retention rate' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 20,
    },
  },
};

const statVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
};

const TestimonialCard = ({ t }) => (
  <motion.article
    className="t-card"
    variants={cardVariants}
    whileHover={{ y: -8, scale: 1.01 }}
    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
  >
    <motion.div
      className="t-card__media"
      whileHover={{ scale: 1.025 }}
      transition={{ duration: 0.4 }}
    >
      <img src={t.image} alt={`${t.name} client review`} loading="lazy" />
    </motion.div>

    <div className="t-card__body">
      <div className="t-card__stars" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, starIndex) => (
          <span key={starIndex} className="t-card__star">
            ★
          </span>
        ))}
      </div>

      <p className="t-card__quote">{t.quote}</p>

      <div className="t-card__author-row">
        <div className="t-card__author-info">
          <span className="t-card__name">{t.name}</span>
          <span className="t-card__role">{t.role}</span>
        </div>
      </div>
    </div>
  </motion.article>
);

const ClientTestimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__glow" aria-hidden="true" />

      <div className="testimonials__container">
        <motion.div
          className="testimonials__header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="section-tag">Client Love</span>
          <h2 className="testimonials__heading">
            What our clients <em>say about us</em>
          </h2>
        </motion.div>

        <motion.div
          className="testimonials__stats"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {trustStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="testimonials__stat"
              custom={i}
              variants={statVariants}
            >
              <div className="testimonials__stat-value">
                {stat.value}
                <span className="testimonials__stat-suffix">{stat.suffix}</span>
              </div>
              <span className="testimonials__stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="testimonials__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientTestimonials;
