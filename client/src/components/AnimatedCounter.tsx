import { useEffect, useRef, useState, useCallback, useMemo } from "react";

/**
 * AnimatedCounter — scroll-triggered rolling digit counter
 * Inspired by PureCounter / Webflow animated number counter reference.
 *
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

  // Match: optional currency prefix, then number (with optional commas/decimals), then suffix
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
  const stripRef = useRef<HTMLSpanElement>(null);
  const [currentDigit, setCurrentDigit] = useState(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    if (!started) return;

    const startTime = performance.now() + delay;
    // Roll through multiple full cycles + land on target
    const totalCycles = 2; // roll through 0-9 twice before landing

    const step = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed < 0) {
        animRef.current = requestAnimationFrame(step);
        return;
      }

      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);

      // Total "distance" in digits: full cycles + final target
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

  // Slot-machine vertical strip — use em units (each digit is 1em tall)
  const translateY = -(currentDigit);

  return (
    <span
      className="inline-block overflow-hidden relative"
      style={{ height: "1em", width: "0.65em", verticalAlign: "top" }}
    >
      <span
        ref={stripRef}
        className="inline-flex flex-col"
        style={{
          transform: `translateY(${translateY}em)`,
          transition: started ? "transform 80ms ease-out" : "none",
          lineHeight: 1,
        }}
      >
        {DIGITS.split("").map((d) => (
          <span
            key={d}
            className="block text-center"
            style={{ height: "1em", lineHeight: "1em" }}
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
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);
  const hasTriggered = useRef(false);

  const { prefix, number: targetNumber, decimals, suffix, hasComma } = useMemo(
    () => parseValue(value),
    [value]
  );

  // Format the final target string to know which characters to render
  const targetStr = useMemo(
    () => formatNumber(targetNumber, decimals, hasComma),
    [targetNumber, decimals, hasComma]
  );

  // IntersectionObserver trigger
  useEffect(() => {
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
  }, [once]);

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

  // Build character array from target string
  const chars = targetStr.split("");

  // Count only digits for stagger calculation
  let digitIndex = 0;

  return (
    <span ref={ref} className={`inline-flex items-baseline ${className}`} style={style}>
      {prefix && (
        <span
          style={{
            opacity: started ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          {prefix}
          {prefix.endsWith(" ") ? "" : ""}
        </span>
      )}
      {chars.map((char, i) => {
        if (/\d/.test(char)) {
          const dIdx = digitIndex++;
          const staggerDelay = delay + dIdx * 80; // stagger each digit by 80ms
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
        // Non-digit characters (commas, dots) — render static
        return (
          <span
            key={`${i}-${char}`}
            style={{
              opacity: started ? 1 : 0,
              transition: `opacity 0.3s ease ${delay + 200}ms`,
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
    <span ref={ref} className={className} style={style}>
      {prefix}
      {prefix ? " " : ""}
      {displayValue}
      {suffix}
    </span>
  );
}

export default AnimatedCounter;
