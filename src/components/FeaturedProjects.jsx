import React from 'react';
import { motion } from 'framer-motion';
import './FeaturedProjects.css';

// Import real project images from assets
import Project1Img from '../assets/Project1.jpg';
import Project2Img from '../assets/Project2.jpg';
import Project3Img from '../assets/Project3.jpg';

const projects = [
  {
    category: 'WordPress Plugin',
    title: 'AI Content Replacer',
    desc: 'A smart WordPress plugin that automatically detects and replaces website content while preserving the existing page structure — no manual editing required.',
    metric: 'Auto Content Sync',
    image: Project1Img,
    accentColor: '#3F72AF',
    glowColor: 'rgba(63, 114, 175, 0.20)',
    badgeBg: 'rgba(63, 114, 175, 0.10)',
  },
  {
    category: 'Web Development',
    title: 'Radix Education & Immigration',
    desc: 'A full-featured consultancy website for Radix — an educational consultant offering student visa services, university admissions guidance, and immigration support.',
    metric: 'Education & Visa',
    image: Project2Img,
    accentColor: '#112D4E',
    glowColor: 'rgba(17, 45, 78, 0.20)',
    badgeBg: 'rgba(17, 45, 78, 0.08)',
  },
  {
    category: 'Mobile App',
    title: 'Flutter Payment App',
    desc: 'A cross-platform mobile payment application built with Flutter and Firebase — featuring real-time transactions, secure authentication, and an intuitive user experience.',
    metric: 'Flutter & Firebase',
    image: Project3Img,
    accentColor: '#3F72AF',
    glowColor: 'rgba(63, 114, 175, 0.20)',
    badgeBg: 'rgba(63, 114, 175, 0.10)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: 'spring', 
      stiffness: 80, 
      damping: 20 
    } 
  }
};

const FeaturedProjects = () => (
  <section className="projects" id="projects">
    <div className="projects__container">
      
      {/* Animated Header */}
      <motion.div 
        className="projects__header"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <a href="#projects" className="btn-outline projects__label-btn">Our Work</a>
        <h2 className="projects__heading">
          Projects that <em>move the needle</em>
        </h2>
        <p className="projects__sub">
          Real results for real businesses. Here are three of our most impactful engagements.
        </p>
      </motion.div>

      {/* Animated Projects Grid */}
      <motion.div 
        className="projects__grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
      >
        {projects.map((p) => {
          return (
            <motion.div
              key={p.title}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                borderColor: p.accentColor,
                boxShadow: `0 24px 60px ${p.glowColor}`
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="project-card"
            >
              {/* Image Container */}
              <div className="project-card__visual-container">
                <div className="project-card__image-wrapper">
                  <motion.img 
                    src={p.image} 
                    alt={p.title} 
                    className="project-card__image"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>

              {/* Card Text Content */}
              <div className="project-card__body">
                <div className="project-card__meta-row">
                  <span className="project-card__category">{p.category}</span>
                </div>
                
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>
                
                <a href="#contact" className="project-card__link">
                  View case study 
                  <motion.span 
                    className="project-card__link-arrow"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    →
                  </motion.span>
                </a>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* CTA Button */}
      <motion.div 
        className="projects__cta"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <a href="#contact" className="btn-outline">See all projects →</a>
      </motion.div>
    </div>
  </section>
);

export default FeaturedProjects;





