/**
 * AnimatedOverlay.tsx
 * ───────────────────
 * A library of GIF-style looping animation primitives that layer on top of
 * existing images/graphics without modifying the base visuals.
 *
 * Usage: wrap any image container with `relative overflow-hidden` and drop
 * one or more overlay components inside as absolute-positioned children.
 */

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* ─── types ─────────────────────────────────────────────────────────────── */
interface OverlayProps {
  color?: string;
  className?: string;
}

/* ─── 1. OrbitRing ──────────────────────────────────────────────────────── */
/** A spinning dashed ring that orbits the centre of its container. */
export function OrbitRing({
  color = "#3635F1",
  size = 180,
  speed = 8,
  dashed = true,
  opacity = 0.35,
  className = "",
}: {
  color?: string;
  size?: number;
  speed?: number;
  dashed?: boolean;
  opacity?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: `2px ${dashed ? "dashed" : "solid"} ${color}`,
        opacity,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%) translateZ(0)",
        willChange: "transform",
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
    />
  );
}

/** Two counter-rotating rings for a gyroscope effect. */
export function DoubleOrbitRing({
  color = "#3635F1",
  innerSize = 120,
  outerSize = 200,
  className = "",
}: {
  color?: string;
  innerSize?: number;
  outerSize?: number;
  className?: string;
}) {
  return (
    <>
      <OrbitRing color={color} size={outerSize} speed={10} opacity={0.25} className={className} />
      <OrbitRing color={color} size={innerSize} speed={6} opacity={0.35} dashed={false} className={className} />
    </>
  );
}

/* ─── 2. PulseDot ───────────────────────────────────────────────────────── */
/** A glowing dot that pulses with a ripple ring. */
export function PulseDot({
  color = "#3635F1",
  size = 10,
  x = "50%",
  y = "50%",
  delay = 0,
  className = "",
}: {
  color?: string;
  size?: number;
  x?: string;
  y?: string;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={`absolute pointer-events-none ${className}`}
      style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
    >
      {/* Ripple rings */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: size,
            height: size,
            border: `1.5px solid ${color}`,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{ scale: [1, 3.5], opacity: [0.7, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            delay: delay + i * 0.7,
            ease: "easeOut",
          }}
        />
      ))}
      {/* Core dot */}
      <motion.div
        className="rounded-full"
        style={{ width: size, height: size, background: color, willChange: "transform" }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, delay, ease: "easeInOut" }}
      />
    </div>
  );
}

/* ─── 3. ScanLine ───────────────────────────────────────────────────────── */
/** A horizontal scan line that sweeps top-to-bottom repeatedly. */
export function ScanLine({
  color = "#3635F1",
  opacity = 0.18,
  speed = 3,
  className = "",
}: {
  color?: string;
  opacity?: number;
  speed?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`absolute inset-x-0 pointer-events-none ${className}`}
      style={{
        height: 2,
        background: `linear-gradient(90deg, transparent 0%, ${color} 30%, ${color} 70%, transparent 100%)`,
        opacity,
        top: 0,
      }}
      animate={{ top: ["0%", "100%"] }}
      transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
    />
  );
}

/* ─── 4. FloatingParticles ──────────────────────────────────────────────── */
/** Small dots that drift upward and fade out, like floating data particles. */
export function FloatingParticles({
  color = "#3635F1",
  count = 12,
  className = "",
}: {
  color?: string;
  count?: number;
  className?: string;
}) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: `${5 + (i * 8.5) % 90}%`,
    size: 3 + (i % 3),
    delay: (i * 0.4) % 3,
    duration: 3 + (i % 4),
  }));
  return (
    <>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full pointer-events-none ${className}`}
          style={{
            width: p.size,
            height: p.size,
            background: color,
            left: p.x,
            bottom: "10%",
            opacity: 0,
          }}
          animate={{
            y: [0, -(80 + p.size * 20)],
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </>
  );
}

/* ─── 5. RippleCircle ───────────────────────────────────────────────────── */
/** Expanding concentric circles from the centre — like a sonar ping. */
export function RippleCircle({
  color = "#3635F1",
  rings = 3,
  maxSize = 200,
  speed = 2.5,
  x = "50%",
  y = "50%",
  className = "",
}: {
  color?: string;
  rings?: number;
  maxSize?: number;
  speed?: number;
  x?: string;
  y?: string;
  className?: string;
}) {
  return (
    <div
      className={`absolute pointer-events-none ${className}`}
      style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
    >
      {Array.from({ length: rings }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            border: `1.5px solid ${color}`,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            width: [0, maxSize],
            height: [0, maxSize],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: speed,
            repeat: Infinity,
            repeatDelay: 0.1,
            delay: (i * speed) / rings,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

/* ─── 6. GlowHalo ───────────────────────────────────────────────────────── */
/** A soft radial glow that breathes in and out. */
export function GlowHalo({
  color = "#3635F1",
  size = 300,
  opacity = 0.12,
  speed = 4,
  x = "50%",
  y = "50%",
  className = "",
}: {
  color?: string;
  size?: number;
  opacity?: number;
  speed?: number;
  x?: string;
  y?: string;
  className?: string;
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        left: x,
        top: y,
        transform: "translate(-50%, -50%) translateZ(0)",
        opacity,
        willChange: "transform",
      }}
      animate={{ scale: [1, 1.18, 1] }}
      transition={{ duration: speed, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ─── 7. DataStream ─────────────────────────────────────────────────────── */
/** Vertical lines of dashes that stream downward like falling data. */
export function DataStream({
  color = "#3635F1",
  columns = 6,
  className = "",
}: {
  color?: string;
  columns?: number;
  className?: string;
}) {
  return (
    <>
      {Array.from({ length: columns }).map((_, i) => (
        <motion.div
          key={i}
          className={`absolute pointer-events-none ${className}`}
          style={{
            left: `${8 + i * (84 / columns)}%`,
            top: 0,
            width: 1,
            height: "40%",
            background: `linear-gradient(to bottom, transparent, ${color}60, transparent)`,
            opacity: 0.4,
          }}
          animate={{ top: ["-40%", "110%"] }}
          transition={{
            duration: 2.5 + (i % 3) * 0.5,
            repeat: Infinity,
            delay: i * 0.35,
            ease: "linear",
          }}
        />
      ))}
    </>
  );
}

/* ─── 8. CornerBrackets ─────────────────────────────────────────────────── */
/** Animated corner brackets that pulse — like a targeting reticle. */
export function CornerBrackets({
  color = "#3635F1",
  size = 20,
  thickness = 2,
  className = "",
}: {
  color?: string;
  size?: number;
  thickness?: number;
  className?: string;
}) {
  const corners = [
    { top: 8, left: 8, borderTop: thickness, borderLeft: thickness, borderRight: 0, borderBottom: 0 },
    { top: 8, right: 8, borderTop: thickness, borderRight: thickness, borderLeft: 0, borderBottom: 0 },
    { bottom: 8, left: 8, borderBottom: thickness, borderLeft: thickness, borderRight: 0, borderTop: 0 },
    { bottom: 8, right: 8, borderBottom: thickness, borderRight: thickness, borderLeft: 0, borderTop: 0 },
  ];
  return (
    <>
      {corners.map((c, i) => (
        <motion.div
          key={i}
          className={`absolute pointer-events-none ${className}`}
          style={{
            width: size,
            height: size,
            borderColor: color,
            borderStyle: "solid",
            ...c,
          }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
        />
      ))}
    </>
  );
}

/* ─── 9. NetworkNodes ───────────────────────────────────────────────────── */
/** A mini animated network graph overlay with nodes and connecting lines. */
export function NetworkNodes({
  color = "#3635F1",
  nodeCount = 5,
  className = "",
}: {
  color?: string;
  nodeCount?: number;
  className?: string;
}) {
  const nodes = Array.from({ length: nodeCount }, (_, i) => ({
    x: 15 + (i * 17) % 70,
    y: 20 + (i * 23) % 60,
    delay: i * 0.4,
  }));
  return (
    <>
      {/* Connection lines */}
      <svg className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} style={{ opacity: 0.3 }}>
        {nodes.slice(0, -1).map((n, i) => (
          <motion.line
            key={i}
            x1={`${n.x}%`} y1={`${n.y}%`}
            x2={`${nodes[i + 1].x}%`} y2={`${nodes[i + 1].y}%`}
            stroke={color} strokeWidth={1} strokeDasharray="4 3"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </svg>
      {/* Nodes */}
      {nodes.map((n, i) => (
        <PulseDot key={i} color={color} size={6} x={`${n.x}%`} y={`${n.y}%`} delay={n.delay} />
      ))}
    </>
  );
}

/* ─── 10. StatusBeacon ──────────────────────────────────────────────────── */
/** A small "LIVE" beacon indicator with a pulsing green dot. */
export function StatusBeacon({
  label = "LIVE",
  color = "#10B981",
  x = "auto",
  y = "auto",
  top,
  right,
  bottom,
  left,
  className = "",
}: {
  label?: string;
  color?: string;
  x?: string;
  y?: string;
  top?: string | number;
  right?: string | number;
  bottom?: string | number;
  left?: string | number;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex items-center gap-1.5 px-2.5 py-1 rounded-full pointer-events-none ${className}`}
      style={{
        background: "rgba(255,255,255,0.92)",
        border: `1px solid ${color}30`,
        boxShadow: `0 2px 12px ${color}20`,
        top, right, bottom, left,
        backdropFilter: "blur(8px)",
      }}
    >
      <motion.div
        className="rounded-full"
        style={{ width: 7, height: 7, background: color }}
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />
      <span style={{ fontSize: 10, fontWeight: 700, color, letterSpacing: "0.05em" }}>{label}</span>
    </div>
  );
}

/* ─── 11. AnimatedBorderGlow ────────────────────────────────────────────── */
/** A glowing animated border that rotates around the container edge. */
export function AnimatedBorderGlow({
  color = "#3635F1",
  speed = 4,
  className = "",
}: {
  color?: string;
  speed?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`absolute inset-0 pointer-events-none rounded-2xl ${className}`}
      style={{
        background: `conic-gradient(from 0deg, transparent 0%, ${color}40 25%, transparent 50%, ${color}20 75%, transparent 100%)`,
        opacity: 0.5,
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
    />
  );
}

/* ─── 12. HexGrid ───────────────────────────────────────────────────────── */
/** Faint animated hexagonal grid overlay — tech/data aesthetic. */
export function HexGrid({
  color = "#3635F1",
  opacity = 0.06,
  className = "",
}: {
  color?: string;
  opacity?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 66L0 50V17L28 0l28 17v33z' fill='none' stroke='${encodeURIComponent(color)}' stroke-width='0.8'/%3E%3Cpath d='M28 100L0 83V50l28-17 28 17v33z' fill='none' stroke='${encodeURIComponent(color)}' stroke-width='0.8'/%3E%3C/svg%3E")`,
        backgroundSize: "56px 100px",
        opacity,
      }}
      animate={{ opacity: [opacity, opacity * 1.8, opacity] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
