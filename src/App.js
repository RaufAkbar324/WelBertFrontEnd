import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSnapshot from './components/AboutSnapshot';
import ServicesOverview from './components/ServicesOverview';
import FeaturedProjects from './components/FeaturedProjects';
import WhyChooseUs from './components/WhyChooseUs';
import CoreValues from './components/CoreValues';
import ClientTestimonials from './components/ClientTestimonials';
import GetInTouch from './components/GetInTouch';
import Footer from './components/Footer';
import useScrollReveal from './hooks/useScrollReveal';
import './App.css';

function App() {
  useScrollReveal(0.1);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <div
          className="main-content-wrapper"
          style={{
            position: 'relative',
            zIndex: '10',
            background: 'var(--color-bg, #ffffff)',
          }}
        >
          <AboutSnapshot />
          <ServicesOverview />
          <FeaturedProjects />
          <WhyChooseUs />
          <CoreValues />
          <ClientTestimonials />
          <GetInTouch />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
