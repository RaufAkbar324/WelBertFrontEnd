import React from 'react';
import BeneathLogo from '../assets/BeneathLogo.jpg';
import './AboutSnapshot.css';

const AboutSnapshot = () => (
  <section className="about" id="about">
    <div className="about__container">
      
      {/* ── Left Side: Typography & CTA ── */}
      <div className="about__left" data-reveal="left">
        <div className="about__tag">
          Who We Are
        </div>
        
        <h2 className="about__heading">
          Building tomorrow's<br />
          digital products —<br />
          <span className="about__heading-em">today.</span>
        </h2>

        <p className="about__body">
          WelBert is an AI-native technology and consulting firm that partners with ambitious businesses to design, build, and scale transformative digital solutions.
        </p>

        <p className="about__body">
          We combine deep technical expertise with a client-first mindset to turn complex challenges into competitive advantages — on time and on budget.
        </p>

        <a href="#contact" className="about__btn">
          <span className="about__btn-text">Get in touch</span>
          <span className="about__btn-icon">↗</span>
        </a>
      </div>

      {/* ── Right Side: Visual Composition ── */}
      <div className="about__right" data-reveal="right">
        <div className="about__visual-wrapper">
          
          {/* Subtle background lines (matching screenshot) */}
          <div className="about__visual-bg-lines" />
          
          {/* Main shape with image */}
          <div className="about__visual-shape">
            <img src={BeneathLogo} alt="WelBert Projects" className="about__visual-img" />
          </div>

          {/* 3D Floating Stats to replace the crane image */}
          <div className="about__floating-stat about__floating-stat--1">
            <h3>150+</h3>
            <p>Projects Delivered</p>
          </div>
          
          <div className="about__floating-stat about__floating-stat--2">
            <h3>98%</h3>
            <p>Client Satisfaction</p>
          </div>
          
          <div className="about__floating-stat about__floating-stat--3">
            <h3>40+</h3>
            <p>Expert Engineers</p>
          </div>

          {/* Bottom bold blue label (matching screenshot) */}
          <h3 className="about__visual-label">Engineering Excellence</h3>
          
        </div>
      </div>

    </div>
  </section>
);

export default AboutSnapshot;
