import { useEffect, useRef } from 'react';

/**
 * useScrollReveal - attaches IntersectionObserver to add .visible class
 * to all elements with data-reveal attribute inside the given container ref
 */
const useScrollReveal = (threshold = 0.12) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
              entry.target.classList.add('revealed');
            }, Number(delay));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -48px 0px' }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [threshold]);

  return containerRef;
};

export default useScrollReveal;
