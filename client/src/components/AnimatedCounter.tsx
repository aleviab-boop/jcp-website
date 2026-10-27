import { useEffect, useRef, useState, useCallback, useMemo } from "react";

/**
 * AnimatedCounter — scroll-triggered rolling digit counter
 * Each digit rolls independently like a slot machine, with staggered timing.
 * Supports integers, decimals, prefixes (₹, $), and suffixes (+, %, ×, B+, etc.)
 * Uses IntersectionObserver to trigger once when scrolled into view.
 */

/* ── Types ─────────────────────────────────────────────────────────────────── */

interface AnimatedCounterProps {
  /** The final display string, e.g. "100+", "99.9%", "1B+", "2.5×", "₹26.64 Cr" */
  value: string;
  /** Animation duration in ms (default 2000) */
  duration?: number;
  /** Delay before starting in ms (default 0) */
  delay?: number;
  /** Extra className for the wrapper span */
  className?: string;
  /** Extra style for the wrapper span */
  style?: React.CSSProperties;
  /** Whether to only trigger once (default true) */
  once?: boolean;
  /** If true, start animation immediately without waiting for IntersectionObserver */
  autoStart?: boolean;
}

/* ── Helpers ────────────────────────────────────────────────────────────────── */

/** Parse a display string into prefix, numeric part, and suffix */
function parseValue(raw: string): {
  prefix: string;
  numericStr: string;
  number: number;
  decimals: number;
  suffix: string;
  hasComma: boolean;
} {
  const trimmed = raw.trim();
  const match = trimmed.match(
    /^([₹$€£¥]?\s*)?(-?[\d,]*\.?\d+)\s*(.*)$/
  );
  if (!match) {
    return { prefix: "", numericStr: "0", number: 0, decimals: 0, suffix: trimmed, hasComma: false };
  }
  const prefix = (match[1] || "").trim();
  const numericStr = match[2];
  const cleanNum = numericStr.replace(/,/g, "");
  const number = parseFloat(cleanNum);
  const decimals = cleanNum.includes(".") ? cleanNum.split(".")[1].length : 0;
  const suffix = match[3] || "";
  const hasComma = numericStr.includes(",");
  return { prefix, numericStr, number, decimals, suffix, hasComma };
}

/** easeOutExpo — fast start, smooth deceleration */
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/** Format number with optional commas (Indian locale) and fixed decimals */
function formatNumber(n: number, decimals: number, useComma: boolean): string {
  const fixed = n.toFixed(decimals);
  if (!useComma) return fixed;
  const [intPart, decPart] = fixed.split(".");
  const withCommas = parseInt(intPart).toLocaleString("en-IN");
  return decPart !== undefined ? `${withCommas}.${decPart}` : withCommas;
}

/* ── Rolling Digit Component ───────────────────────────────────────────────── */

const DIGITS = "0123456789";

function RollingDigit({
  target,
  duration,
  delay,
  started,
}: {
  target: number;
  duration: number;
  delay: number;
  started: boolean;
}) {
  const [currentDigit, setCurrentDigit] = useState(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    if (!started) return;

    const startTime = performance.now() + delay;
    const totalCycles = 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed < 0) {
        animRef.current = requestAnimationFrame(step);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);
      const totalDistance = totalCycles * 10 + target;
      const currentPos = eased * totalDistance;
      const digit = Math.floor(currentPos) % 10;
      setCurrentDigit(digit);
      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        setCurrentDigit(target);
      }
    };

    animRef.current = requestAnimationFrame(step);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [started, target, duration, delay]);

  // Use translateY approach with proper sizing
  const translateY = -(currentDigit);

  return (
    <span
      style={{
        display: 'inline-block',
        overflow: 'hidden',
        height: '1.15em',
        width: '0.62em',
        verticalAlign: 'top',
        position: 'relative',
        lineHeight: 1,
      }}
    >
      <span
        style={{
          display: 'flex',
          flexDirection: 'column',
          transform: `translateY(${translateY * 1.15}em)`,
          transition: started ? 'transform 80ms ease-out' : 'none',
          lineHeight: '1.15',
          willChange: 'transform',
        }}
      >
        {DIGITS.split("").map((d) => (
          <span
            key={d}
            style={{
              display: 'block',
              textAlign: 'center',
              height: '1.15em',
              lineHeight: '1.15em',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ── Main AnimatedCounter Component ────────────────────────────────────────── */

export function AnimatedCounter({
  value,
  duration = 2000,
  delay = 0,
  className = "",
  style,
  once = true,
  autoStart = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(autoStart);
  const hasTriggered = useRef(autoStart);

  const { prefix, number: targetNumber, decimals, suffix, hasComma } = useMemo(
    () => parseValue(value),
    [value]
  );

  const targetStr = useMemo(
    () => formatNumber(targetNumber, decimals, hasComma),
    [targetNumber, decimals, hasComma]
  );

  // IntersectionObserver trigger (skip if autoStart)
  useEffect(() => {
    if (autoStart) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && (!hasTriggered.current || !once)) {
            hasTriggered.current = true;
            setStarted(true);
            if (once) observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [once, autoStart]);

  // Check reduced motion preference
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Capability labels use the same metric layout without a fabricated numeric prefix.
  if (!/^([₹$€£¥]?\s*)?-?[\d,]*\.?\d+/.test(value.trim())) {
    return <span ref={ref} className={className} style={style}>{value}</span>;
  }

  if (prefersReducedMotion) {
    return (
      <span ref={ref} className={className} style={style}>
        {prefix}
        {prefix ? " " : ""}
        {targetStr}
        {suffix}
      </span>
    );
  }

  const chars = targetStr.split("");
  let digitIndex = 0;

  return (
    <span
      ref={ref}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
    >
      {prefix && (
        <span
          style={{
            opacity: started ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          {prefix}
        </span>
      )}
      {chars.map((char, i) => {
        if (/\d/.test(char)) {
          const dIdx = digitIndex++;
          const staggerDelay = delay + dIdx * 80;
          return (
            <RollingDigit
              key={`${i}-${char}`}
              target={parseInt(char)}
              duration={duration}
              delay={staggerDelay}
              started={started}
            />
          );
        }
        // Non-digit characters (commas, dots, etc.)
        return (
          <span
            key={`${i}-${char}`}
            style={{
              opacity: started ? 1 : 0,
              transition: `opacity 0.3s ease ${delay + 200}ms`,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {char}
          </span>
        );
      })}
      {suffix && (
        <span
          style={{
            opacity: started ? 1 : 0,
            transition: `opacity 0.4s ease ${delay + duration * 0.7}ms`,
          }}
        >
          {suffix}
        </span>
      )}
    </span>
  );
}

/* ── Simple count-up variant (no rolling digits, just number interpolation) ── */

export function CountUpNumber({
  value,
  duration = 2000,
  delay = 0,
  className = "",
  style,
}: Omit<AnimatedCounterProps, "once">) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState("0");
  const hasAnimated = useRef(false);
  const animFrameRef = useRef<number>(0);

  const { prefix, number: targetNumber, decimals, suffix, hasComma } = useMemo(
    () => parseValue(value),
    [value]
  );

  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now() + delay;

    const step = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed < 0) {
        animFrameRef.current = requestAnimationFrame(step);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutExpo(progress);
      const currentValue = easedProgress * targetNumber;
      setDisplayValue(formatNumber(currentValue, decimals, hasComma));
      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        setDisplayValue(formatNumber(targetNumber, decimals, hasComma));
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  }, [targetNumber, decimals, duration, delay, hasComma]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [animate]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums', ...style }}>
      {prefix}
      {prefix ? " " : ""}
      {displayValue}
      {suffix}
    </span>
  );
}

export default AnimatedCounter;
