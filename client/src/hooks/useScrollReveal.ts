import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * useScrollReveal — IntersectionObserver-driven scroll reveal
 * Adds 'visible' class to element when it enters viewport.
 * threshold: 0.12 (triggers early, before fully visible)
 * once: true (only triggers once by default)
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options?: { threshold?: number; once?: boolean; rootMargin?: string }
) {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (options?.once !== false) {
            observer.unobserve(el);
          }
        } else if (options?.once === false) {
          setIsVisible(false);
        }
      },
      {
        threshold: options?.threshold ?? 0.12,
        rootMargin: options?.rootMargin ?? '0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options?.threshold, options?.once, options?.rootMargin]);

  return { ref, isVisible };
}

/**
 * useScrollRevealAll — observe multiple children of a container
 * Adds 'visible' class with stagger delay to each child
 */
export function useScrollRevealAll(
  containerRef: React.RefObject<HTMLElement | null>,
  options?: { threshold?: number; staggerMs?: number; selector?: string }
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const selector = options?.selector ?? '.sr, .sr-left, .sr-right, .service-row, .insight-row, .divider-draw, .quote-mark-drop';
    const stagger = options?.staggerMs ?? 100;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            // Find index among siblings for stagger
            const parent = el.parentElement;
            if (parent) {
              const siblings = Array.from(parent.querySelectorAll(selector));
              const idx = siblings.indexOf(el);
              const delay = idx >= 0 ? idx * stagger : 0;
              setTimeout(() => el.classList.add('visible'), delay);
            } else {
              el.classList.add('visible');
            }
            observer.unobserve(el);
          }
        });
      },
      { threshold: options?.threshold ?? 0.12 }
    );

    const elements = container.querySelectorAll(selector);
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [containerRef, options?.threshold, options?.staggerMs, options?.selector]);
}

/**
 * useCountUp — animate a number from 0 to target
 * Returns the current display value
 */
export function useCountUp(
  target: number,
  isVisible: boolean,
  options?: { duration?: number; decimals?: number }
) {
  const [value, setValue] = useState(0);
  const duration = options?.duration ?? 2200;
  const decimals = options?.decimals ?? 0;

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let raf: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Quartic ease-out: 1 - (1-p)^4
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = eased * target;

      setValue(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current));

      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      }
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [isVisible, target, duration, decimals]);

  return value;
}

/**
 * ScrollReveal wrapper component — adds 'sr' class and triggers visibility
 */
export function useStaggerReveal(containerRef: React.RefObject<HTMLElement | null>, staggerMs = 100) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const children = container.querySelectorAll('.sr, .sr-left, .sr-right');
          children.forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * staggerMs);
          });
          observer.unobserve(container);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef, staggerMs]);
}
