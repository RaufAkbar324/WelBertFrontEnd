import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './CoreValues.css';

const GAP = 24;
const AUTO_INTERVAL = 5500;
const TRANSITION_MS = 600;

const values = [
  {
    title: 'Trust',
    subtitle: 'over process',
    desc: 'If a process increases trust, choose the process. Otherwise, choose trust.',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Value',
    subtitle: 'over profit',
    desc: 'Always ask yourself: "Is my work creating value for someone?" as opposed to "Have I completed what I was asked to do?"',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Collaboration',
    subtitle: 'over competition',
    desc: 'There is no individual glory (or failure) at WelBert. It is crucial that we focus more on team success.',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Effort',
    subtitle: 'over outcome',
    desc: 'We reward action. We take notice of inaction. Your best effort matters. Success and failure take a backseat!',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Excellence',
    subtitle: 'over success',
    desc: 'Pursuit of excellence is about pushing your boundaries everyday. Can you refine what you did yesterday by learning more?',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
];

const loopItems = [...values, ...values];

const CoreValues = () => {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const autoTimerRef = useRef(null);
  const isBusyRef = useRef(false);

  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);
  const count = values.length;

  const measureStep = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const width = viewport.offsetWidth;
    const perView = Number.parseInt(
      getComputedStyle(viewport).getPropertyValue('--cv-per-view'),
      10
    ) || 3;
    const cardWidth = (width - (perView - 1) * GAP) / perView;

    viewport.style.setProperty('--cv-card-width', `${cardWidth}px`);
    setStep(cardWidth + GAP);
  }, []);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    measureStep();

    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const observer = new ResizeObserver(measureStep);
    observer.observe(viewport);
    window.addEventListener('resize', measureStep);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureStep);
    };
  }, [measureStep]);

  const goNext = useCallback(() => {
    if (isBusyRef.current) return;

    const current = indexRef.current;
    if (current >= count) return;

    isBusyRef.current = true;
    setEnableTransition(true);
    setIndex(current + 1);

    window.setTimeout(() => {
      isBusyRef.current = false;
    }, TRANSITION_MS);
  }, [count]);

  const goPrev = useCallback(() => {
    if (isBusyRef.current) return;

    const current = indexRef.current;
    isBusyRef.current = true;

    if (current > 0) {
      setEnableTransition(true);
      setIndex(current - 1);
      window.setTimeout(() => {
        isBusyRef.current = false;
      }, TRANSITION_MS);
      return;
    }

    // Seamless backward wrap: jump to duplicate set, then slide one card back.
    setEnableTransition(false);
    setIndex(count);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setEnableTransition(true);
        setIndex(count - 1);
        window.setTimeout(() => {
          isBusyRef.current = false;
        }, TRANSITION_MS);
      });
    });
  }, [count]);

  const restartAutoPlay = useCallback(() => {
    if (autoTimerRef.current) {
      clearInterval(autoTimerRef.current);
    }
    autoTimerRef.current = window.setInterval(goNext, AUTO_INTERVAL);
  }, [goNext]);

  const handleNext = useCallback(() => {
    goNext();
    restartAutoPlay();
  }, [goNext, restartAutoPlay]);

  const handlePrev = useCallback(() => {
    goPrev();
    restartAutoPlay();
  }, [goPrev, restartAutoPlay]);

  useEffect(() => {
    restartAutoPlay();
    return () => {
      if (autoTimerRef.current) {
        clearInterval(autoTimerRef.current);
      }
    };
  }, [restartAutoPlay]);

  useEffect(() => {
    if (index !== count) return undefined;

    const timeout = window.setTimeout(() => {
      setEnableTransition(false);
      setIndex(0);
    }, TRANSITION_MS);

    return () => clearTimeout(timeout);
  }, [index, count]);

  useEffect(() => {
    if (enableTransition) return undefined;

    const raf = requestAnimationFrame(() => {
      setEnableTransition(true);
    });

    return () => cancelAnimationFrame(raf);
  }, [enableTransition, index]);

  return (
    <section className="core-values" id="values">
      <div className="cv-container">
        <motion.div
          className="cv-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="cv-label">What we stand for</span>
          <h2 className="cv-title">Values that drive us</h2>
        </motion.div>

        <div className="cv-carousel">
          <button
            type="button"
            className="cv-nav cv-nav--left"
            onClick={handlePrev}
            aria-label="Previous value"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="cv-marquee-viewport" ref={viewportRef}>
            <div
              ref={trackRef}
              className="cv-marquee-track"
              style={{
                transform: step ? `translateX(-${index * step}px)` : undefined,
                transition: enableTransition
                  ? `transform ${TRANSITION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`
                  : 'none',
              }}
            >
              {loopItems.map((v, i) => (
                <div key={`${v.title}-${i}`} className="cv-card">
                  <div className="cv-icon-box">
                    <span className="cv-icon-anim">{v.icon}</span>
                  </div>
                  <h3 className="cv-item-title">
                    <span className="cv-item-title--light">{v.title}</span>{' '}
                    <span className="cv-item-title--bold">{v.subtitle}</span>
                  </h3>
                  <p className="cv-item-desc">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="cv-nav cv-nav--right"
            onClick={handleNext}
            aria-label="Next value"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
