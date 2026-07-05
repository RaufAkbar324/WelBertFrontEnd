import React from "react";
import { motion } from "framer-motion";
import "./ServicesOverview.css";

// Import images from assets
import Service1 from "../assets/Service1.jpg";
import Service2 from "../assets/Service2.jpg";
import Service3 from "../assets/Service3.jpg";
import Service4 from "../assets/Service4.jpg";
import Service5 from "../assets/Service5.jpg";
import Service6 from "../assets/Service6.jpg";

const ServiceIcon = ({ name }) => {
  const icons = {
    code: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    globe: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    mobile: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    ai: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    cloud: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
    design: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="13.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="10.5" r="2.5" />
        <circle cx="8.5" cy="7.5" r="2.5" />
        <circle cx="6.5" cy="12.5" r="2.5" />
        <path d="M12 22c4.4 0 8-3.6 8-8 0-1.2-.3-2.3-.8-3.3L12 22z" />
      </svg>
    ),
  };

  return icons[name] || icons.code;
};

const services = [
  {
    icon: "code",
    title: "Software Development",
    desc: "Custom-built software that scales with your business — from MVPs to full enterprise platforms.",
    tags: ["React", "Node.js", ".NET"],
    image: Service1,
  },
  {
    icon: "globe",
    title: "Web Development",
    desc: "Responsive, high-performance web applications designed to convert and retain users.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: Service2,
  },
  {
    icon: "mobile",
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps that deliver seamless experiences on every device.",
    tags: ["React Native", "Flutter", "iOS / Android"],
    image: Service3,
  },
  {
    icon: "ai",
    title: "AI & Machine Learning",
    desc: "Intelligent automation, predictive analytics, and LLM-powered products built for scale.",
    tags: ["Python", "TensorFlow", "OpenAI"],
    image: Service4,
  },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    desc: "Scalable cloud infrastructure with CI/CD pipelines and zero-downtime deployments.",
    tags: ["AWS", "Docker", "Kubernetes"],
    image: Service5,
  },
  {
    icon: "design",
    title: "UI/UX Design",
    desc: "User-centered interfaces that are intuitive, beautiful, and optimized for engagement.",
    tags: ["Figma", "Prototyping", "Research"],
    image: Service6,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 20,
    },
  },
};

const ServicesOverview = () => {
  return (
    <section className="services" id="services">
      <div className="services__container">
        {/* Animated Header */}
        <motion.div
          className="services__header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="section-tag">What We Do</span>
          <h2 className="services__heading">
            End-to-end services for <em>modern businesses</em>
          </h2>
          <p className="services__sub">
            From concept to deployment — we cover every layer of the technology
            stack so you can focus on growth.
          </p>
        </motion.div>

        {/* Animated Staggered Grid */}
        <motion.div
          className="services__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((s) => {
            return (
              <motion.div
                key={s.title}
                variants={cardVariants}
                initial="rest"
                whileHover="hover"
                animate="rest"
                className="service-card"
              >
                {/* Image Wrapper at Top - Completely Visible, No shading */}
                <div className="service-card__image-wrapper">
                  <motion.img
                    src={s.image}
                    alt={s.title}
                    className="service-card__image"
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.04 },
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </div>

                {/* Content Panel at Bottom */}
                <div className="service-card__content">
                  <div className="service-card__header-row">
                    <h3 className="service-card__title">{s.title}</h3>
                    <motion.div
                      className="service-card__icon-wrapper"
                      variants={{
                        rest: { rotate: 0, scale: 1 },
                        hover: { rotate: 10, scale: 1.1 },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 12,
                      }}
                    >
                      <span className="service-card__icon">
                        <ServiceIcon name={s.icon} />
                      </span>
                    </motion.div>
                  </div>

                  {/* Expandable Details Container */}
                  <motion.div
                    className="service-card__details"
                    variants={{
                      rest: { height: 0, opacity: 0 },
                      hover: { height: "auto", opacity: 1 },
                    }}
                    transition={{
                      height: { type: "spring", stiffness: 100, damping: 18 },
                      opacity: { duration: 0.25, ease: "easeInOut" },
                    }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="service-card__details-inner">
                      <p className="service-card__desc">{s.desc}</p>
                      <div className="service-card__tags">
                        {s.tags.map((t) => (
                          <span key={t} className="service-card__tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesOverview;
