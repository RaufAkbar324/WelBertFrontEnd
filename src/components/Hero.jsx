import React, { useState, useEffect, useRef } from "react";
import HomeHeroVideo from "../assets/HomeHero.mp4";
import Home3 from "../assets/Home3.jpg";
import Home2 from "../assets/Home2.jpg";
import "./Hero.css";

const SLIDE_DURATION = 5000; // ms per slide

const slides = [
  {
    heading: (
      <>
        Leading change
        <br />
        through AI-native
        <br />
        technology
      </>
    ),
    subtitle: (
      <>
        Strategy, consulting, and technology services{" "}
        <em className="hero__highlight">built</em> for the next era of
        enterprise growth.
      </>
    ),
    cta: "LEAD WITH AI",
    bgType: "video",
    bg: null,
  },
  {
    heading: (
      <>
        Make your website
        <br />a growth engine.
      </>
    ),
    subtitle: (
      <>
        Design, build, and launch responsive websites{" "}
        <em className="hero__highlight">visually</em> — at scale, without code.
      </>
    ),
    cta: "GET STARTED",
    bgType: "image",
    bg: null,
  },
  {
    heading: (
      <>
        Powering the next
        <br />
        generation of the web.
      </>
    ),
    subtitle: (
      <>
        Full layout control, dynamic CMS databases, and global cloud hosting{" "}
        <em className="hero__highlight">together</em>.
      </>
    ),
    cta: "EXPLORE NOW",
    bgType: "image",
    bg: null,
  },
];

slides[0].bg = HomeHeroVideo;
slides[1].bg = Home3;
slides[2].bg = Home2;

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [progress, setProgress] = useState(0);
  const autoPlayRef = useRef(null);
  const progressRef = useRef(null);
  const startTimeRef = useRef(null);

  const goTo = (index) => {
    if (animating || index === current) return;
    setAnimating(true);
    setProgress(0);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 380);
  };

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  // Auto-advance every SLIDE_DURATION ms
  useEffect(() => {
    setProgress(0);
    startTimeRef.current = performance.now();

    // Progress animation
    const tick = (now) => {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        progressRef.current = requestAnimationFrame(tick);
      }
    };
    progressRef.current = requestAnimationFrame(tick);

    // Auto-advance
    autoPlayRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setAnimating(true);
      setTimeout(() => setAnimating(false), 380);
    }, SLIDE_DURATION);

    return () => {
      clearTimeout(autoPlayRef.current);
      cancelAnimationFrame(progressRef.current);
    };
  }, [current]);

  const slide = slides[current];

  return (
    <section className="hero" id="hero">
      {slides.map((s, i) => (
        <div
          key={i}
          className={
            "hero__bg-layer" + (i === current ? " hero__bg-layer--active" : "")
          }
        >
          {s.bgType === "video" ? (
            <video
              className="hero__media"
              src={s.bg}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img
              className="hero__media"
              src={s.bg}
              alt={"Slide " + (i + 1) + " background"}
            />
          )}
        </div>
      ))}

      <div className="hero__overlay" />

      <div
        className={
          "hero__content " +
          (animating ? "hero__content--out" : "hero__content--in")
        }
      >
        <h1 className="hero__title">{slide.heading}</h1>
        <p className="hero__subtitle">{slide.subtitle}</p>
        <a href="#contact" className="hero__cta">
          {slide.cta} <span className="hero__cta-arrow">&#8594;</span>
        </a>
      </div>

      <button
        className="hero__nav hero__nav--prev"
        onClick={prev}
        aria-label="Previous slide"
      >
        &#8249;
      </button>

      <button
        className="hero__nav hero__nav--next"
        onClick={next}
        aria-label="Next slide"
      >
        &#8250;
      </button>

      <div className="hero__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={
              "hero__dot" + (i === current ? " hero__dot--active" : "")
            }
            onClick={() => goTo(i)}
            aria-label={"Go to slide " + (i + 1)}
          >
            {i === current && (
              <span
                className="hero__dot-progress"
                style={{ width: progress + "%" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
