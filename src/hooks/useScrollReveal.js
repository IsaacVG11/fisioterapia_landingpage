import { useEffect, useRef } from "react";

/**
 * useScrollReveal
 * Attaches an IntersectionObserver to the returned `ref`.
 * When the element enters the viewport, the class `reveal-visible`
 * is added so CSS transitions kick in.
 *
 * @param {object}  options
 * @param {number}  options.threshold   - 0..1, default 0.15
 * @param {string}  options.rootMargin  - default "0px 0px -60px 0px"
 * @param {number}  options.delay       - extra inline delay-ms (stagger helper)
 */
const useScrollReveal = ({
  threshold = 0.15,
  rootMargin = "0px 0px -60px 0px",
  delay = 0,
} = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (delay) el.style.transitionDelay = `${delay}ms`;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("reveal-visible");
          observer.unobserve(el); // animate only once
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, delay]);

  return ref;
};

export default useScrollReveal;
