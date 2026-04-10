/**
 * SolutionsHubGraphic — High-Quality Isometric Commerce Hub
 *
 * 30° isometric projection with multi-face shading, gradient layering,
 * ambient occlusion shadows, and professional color palette.
 *
 * Scene: JCP unified commerce platform hub
 * - CENTER: Central cylindrical server tower (the platform core)
 * - LEFT: D2C Storefront — isometric laptop/screen with storefront UI
 * - RIGHT: Analytics Dashboard — isometric monitor with bar charts
 * - BOTTOM: Marketplace Network — isometric building with connected nodes
 * - Floating data cubes, cards, and connection paths
 */

import { useCallback, useEffect, useRef, useState } from "react";

/* ─── Color palette (from prompt) ─── */
const P = {
  // Structural darks
  dark1: "#2B2B2B",
  dark2: "#3C3C3B",
  dark3: "#484848",
  shadow: "#3D3D40",
  // Neutral surfaces
  white: "#FCFCFC",
  offWhite: "#F9F9F9",
  cream: "#EDEAE0",
  warmBg: "#FEFDFB",
  // Warm accent
  gold: "#E8BA65",
  goldLt: "#F0D08A",
  goldDk: "#C99A3D",
  // Cool accent
  purple: "#7C7CE9",
  purpleLt: "#8282EB",
  purpleDk: "#6262C7",
  purpleGlow: "#9B9BF5",
  // Teal accent
  teal: "#63C2AC",
  tealLt: "#8AD4C2",
  tealDk: "#4AA08C",
};

/* ─── Station data ─── */
const STATIONS = [
  {
    id: "d2c",
    label: "D2C & Brand Commerce",
    description:
      "Launch and scale your direct-to-consumer brand with a fully customisable storefront, native checkout, and built-in marketing tools — all powered by JCP.",
    color: P.purple,
    hitArea: { x: 50, y: 280, w: 320, h: 260 },
    tooltipSide: "right" as const,
    tooltipAnchor: { x: 240, y: 400 },
  },
  {
    id: "analytics",
    label: "Analytics & Insights",
    description:
      "Real-time dashboards, cohort analysis, and AI-driven forecasting to help you understand customer behaviour and optimise every funnel stage.",
    color: P.teal,
    hitArea: { x: 700, y: 280, w: 320, h: 260 },
    tooltipSide: "left" as const,
    tooltipAnchor: { x: 860, y: 400 },
  },
  {
    id: "marketplace",
    label: "Marketplace & B2B",
    description:
      "Multi-vendor marketplace engine with seller onboarding, commission management, bulk ordering, and B2B pricing tiers — ready for enterprise scale.",
    color: P.gold,
    hitArea: { x: 380, y: 560, w: 320, h: 240 },
    tooltipSide: "top" as const,
    tooltipAnchor: { x: 540, y: 600 },
  },
] as const;

const VW = 1256;
const VH = 904;

/* ─── Isometric helpers ─── */
// 30° isometric: x-axis goes right-down, y-axis goes left-down, z goes up
const ISO_COS = Math.cos(Math.PI / 6); // ~0.866
const ISO_SIN = 0.5;

function isoPoint(cx: number, cy: number, ix: number, iy: number, iz: number = 0): string {
  const sx = cx + (ix - iy) * ISO_COS;
  const sy = cy + (ix + iy) * ISO_SIN - iz;
  return `${sx.toFixed(1)},${sy.toFixed(1)}`;
}

/* ─── Isometric Box (3 visible faces) ─── */
function IsoBox({
  cx, cy, w, d, h,
  topColor, leftColor, rightColor,
  strokeColor = P.dark1,
  strokeW = 1.5,
  opacity = 1,
}: {
  cx: number; cy: number; w: number; d: number; h: number;
  topColor: string; leftColor: string; rightColor: string;
  strokeColor?: string; strokeW?: number; opacity?: number;
}) {
  // Top face
  const topPts = [
    isoPoint(cx, cy, -w/2, -d/2, h),
    isoPoint(cx, cy, w/2, -d/2, h),
    isoPoint(cx, cy, w/2, d/2, h),
    isoPoint(cx, cy, -w/2, d/2, h),
  ].join(" ");
  // Left face
  const leftPts = [
    isoPoint(cx, cy, -w/2, d/2, h),
    isoPoint(cx, cy, w/2, d/2, h),
    isoPoint(cx, cy, w/2, d/2, 0),
    isoPoint(cx, cy, -w/2, d/2, 0),
  ].join(" ");
  // Right face
  const rightPts = [
    isoPoint(cx, cy, w/2, -d/2, h),
    isoPoint(cx, cy, w/2, d/2, h),
    isoPoint(cx, cy, w/2, d/2, 0),
    isoPoint(cx, cy, w/2, -d/2, 0),
  ].join(" ");

  return (
    <g opacity={opacity}>
      <polygon points={leftPts} fill={leftColor} stroke={strokeColor} strokeWidth={strokeW} strokeLinejoin="round" />
      <polygon points={rightPts} fill={rightColor} stroke={strokeColor} strokeWidth={strokeW} strokeLinejoin="round" />
      <polygon points={topPts} fill={topColor} stroke={strokeColor} strokeWidth={strokeW} strokeLinejoin="round" />
    </g>
  );
}

/* ─── Ambient occlusion shadow ─── */
function AmbientShadow({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return (
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={P.dark1} opacity={0.12} />
  );
}

/* ─── Central Platform Tower ─── */
function CentralTower() {
  const cx = 540;
  const cy = 340;

  return (
    <g>
      {/* Base disc shadow */}
      <AmbientShadow cx={cx} cy={cy + 60} rx={120} ry={40} />

      {/* Base disc — bottom ring */}
      <ellipse cx={cx} cy={cy + 30} rx={100} ry={35} fill={P.dark2} stroke={P.dark1} strokeWidth={1.5} />
      {/* Base disc — side */}
      <path d={`M ${cx - 100} ${cy + 15} L ${cx - 100} ${cy + 30} A 100 35 0 0 0 ${cx + 100} ${cy + 30} L ${cx + 100} ${cy + 15} A 100 35 0 0 1 ${cx - 100} ${cy + 15}`}
        fill={P.cream} stroke={P.dark1} strokeWidth={1.5} />
      {/* Base disc — top */}
      <ellipse cx={cx} cy={cy + 15} rx={100} ry={35} fill={P.white} stroke={P.dark1} strokeWidth={1.5} />

      {/* Purple ring band */}
      <path d={`M ${cx - 90} ${cy + 5} L ${cx - 90} ${cy + 15} A 90 32 0 0 0 ${cx + 90} ${cy + 15} L ${cx + 90} ${cy + 5} A 90 32 0 0 1 ${cx - 90} ${cy + 5}`}
        fill={P.purple} stroke={P.dark1} strokeWidth={1.5} opacity={0.85} />

      {/* Middle cylinder — side */}
      <path d={`M ${cx - 50} ${cy - 40} L ${cx - 50} ${cy + 10} A 50 18 0 0 0 ${cx + 50} ${cy + 10} L ${cx + 50} ${cy - 40} A 50 18 0 0 1 ${cx - 50} ${cy - 40}`}
        fill={P.dark3} stroke={P.dark1} strokeWidth={1.5} />
      {/* Teal stripes on cylinder */}
      {[-30, -15, 0].map((yOff, i) => (
        <path key={`stripe-${i}`}
          d={`M ${cx - 48} ${cy + yOff - 5} L ${cx - 48} ${cy + yOff} A 48 17 0 0 0 ${cx + 48} ${cy + yOff} L ${cx + 48} ${cy + yOff - 5}`}
          fill={P.teal} opacity={0.5} />
      ))}
      {/* Middle cylinder — top */}
      <ellipse cx={cx} cy={cy - 40} rx={50} ry={18} fill={P.offWhite} stroke={P.dark1} strokeWidth={1.5} />

      {/* Upper drum */}
      <path d={`M ${cx - 35} ${cy - 70} L ${cx - 35} ${cy - 45} A 35 12 0 0 0 ${cx + 35} ${cy - 45} L ${cx + 35} ${cy - 70} A 35 12 0 0 1 ${cx - 35} ${cy - 70}`}
        fill={P.cream} stroke={P.dark1} strokeWidth={1.5} />
      {/* Gold band on upper drum */}
      <path d={`M ${cx - 34} ${cy - 60} L ${cx - 34} ${cy - 52} A 34 11 0 0 0 ${cx + 34} ${cy - 52} L ${cx + 34} ${cy - 60}`}
        fill={P.gold} opacity={0.7} />
      {/* Upper drum top */}
      <ellipse cx={cx} cy={cy - 70} rx={35} ry={12} fill={P.white} stroke={P.dark1} strokeWidth={1.5} />

      {/* Top cap / antenna base */}
      <ellipse cx={cx} cy={cy - 80} rx={18} ry={6} fill={P.teal} stroke={P.dark1} strokeWidth={1.2} />
      <path d={`M ${cx - 18} ${cy - 85} L ${cx - 18} ${cy - 80} A 18 6 0 0 0 ${cx + 18} ${cy - 80} L ${cx + 18} ${cy - 85}`}
        fill={P.tealDk} stroke={P.dark1} strokeWidth={1.2} />
      <ellipse cx={cx} cy={cy - 85} rx={18} ry={6} fill={P.tealLt} stroke={P.dark1} strokeWidth={1.2} />

      {/* Antenna */}
      <line x1={cx} y1={cy - 91} x2={cx} y2={cy - 140} stroke={P.dark2} strokeWidth={2} />
      <circle cx={cx} cy={cy - 142} r={3} fill={P.teal} stroke={P.dark1} strokeWidth={1} />

      {/* Small cubes on disc edge */}
      <IsoBox cx={cx - 70} cy={cy + 8} w={14} d={14} h={14} topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} strokeW={1} />
      <IsoBox cx={cx + 75} cy={cy + 5} w={14} d={14} h={14} topColor={P.tealLt} leftColor={P.tealDk} rightColor={P.teal} strokeW={1} />
      <IsoBox cx={cx - 30} cy={cy + 25} w={12} d={12} h={12} topColor={P.goldLt} leftColor={P.goldDk} rightColor={P.gold} strokeW={1} />
      <IsoBox cx={cx + 40} cy={cy + 22} w={12} d={12} h={12} topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} strokeW={1} />
    </g>
  );
}

/* ─── D2C Storefront — Isometric laptop/screen with storefront ─── */
function StorefrontStation({ highlighted }: { highlighted: boolean }) {
  const cx = 240;
  const cy = 440;

  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 20px ${P.purple})` : "none", transition: "filter 0.3s" }}>
      {/* Shadow */}
      <AmbientShadow cx={cx} cy={cy + 50} rx={90} ry={30} />

      {/* Base platform */}
      <IsoBox cx={cx} cy={cy + 20} w={140} d={100} h={12}
        topColor={P.white} leftColor={P.cream} rightColor={P.dark3} />

      {/* Screen back panel */}
      <polygon
        points={`${cx - 50},${cy - 80} ${cx + 30},${cy - 110} ${cx + 30},${cy - 20} ${cx - 50},${cy + 10}`}
        fill={P.dark2} stroke={P.dark1} strokeWidth={1.5} strokeLinejoin="round"
      />
      {/* Screen bezel */}
      <polygon
        points={`${cx - 45},${cy - 75} ${cx + 25},${cy - 103} ${cx + 25},${cy - 25} ${cx - 45},${cy + 3}`}
        fill={P.purpleDk} stroke={P.dark1} strokeWidth={1} strokeLinejoin="round"
      />
      {/* Screen content area */}
      <polygon
        points={`${cx - 40},${cy - 70} ${cx + 20},${cy - 96} ${cx + 20},${cy - 30} ${cx - 40},${cy - 4}`}
        fill={P.purpleLt} stroke="none" opacity={0.3}
      />
      {/* Storefront UI lines on screen */}
      <line x1={cx - 35} y1={cy - 60} x2={cx + 15} y2={cy - 83} stroke={P.white} strokeWidth={1.5} opacity={0.6} />
      <line x1={cx - 35} y1={cy - 50} x2={cx + 5} y2={cy - 68} stroke={P.white} strokeWidth={1} opacity={0.4} />
      <line x1={cx - 35} y1={cy - 40} x2={cx + 10} y2={cy - 56} stroke={P.white} strokeWidth={1} opacity={0.4} />
      {/* Product grid squares on screen */}
      <rect x={cx - 35} y={cy - 30} width={18} height={12} rx={2} fill={P.gold} opacity={0.5}
        transform={`skewY(-33) translate(${cx - 35 - (cx - 35)}, 0)`} />

      {/* Shopping bag next to screen */}
      <IsoBox cx={cx + 55} cy={cy - 5} w={22} d={18} h={28}
        topColor={P.goldLt} leftColor={P.gold} rightColor={P.goldDk} />
      {/* Bag handle */}
      <path d={`M ${cx + 50} ${cy - 35} Q ${cx + 55} ${cy - 48} ${cx + 60} ${cy - 35}`}
        fill="none" stroke={P.dark2} strokeWidth={1.5} />

      {/* Small cube */}
      <IsoBox cx={cx - 60} cy={cy + 5} w={10} d={10} h={10}
        topColor={P.tealLt} leftColor={P.tealDk} rightColor={P.teal} strokeW={1} />
    </g>
  );
}

/* ─── Analytics Dashboard — Isometric monitor with charts ─── */
function AnalyticsStation({ highlighted }: { highlighted: boolean }) {
  const cx = 860;
  const cy = 440;

  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 20px ${P.teal})` : "none", transition: "filter 0.3s" }}>
      {/* Shadow */}
      <AmbientShadow cx={cx} cy={cy + 50} rx={90} ry={30} />

      {/* Base platform */}
      <IsoBox cx={cx} cy={cy + 20} w={140} d={100} h={12}
        topColor={P.white} leftColor={P.cream} rightColor={P.dark3} />

      {/* Monitor stand */}
      <IsoBox cx={cx} cy={cy - 5} w={16} d={12} h={20}
        topColor={P.offWhite} leftColor={P.cream} rightColor={P.dark3} strokeW={1} />

      {/* Monitor back */}
      <polygon
        points={`${cx - 55},${cy - 90} ${cx + 35},${cy - 120} ${cx + 35},${cy - 25} ${cx - 55},${cy + 5}`}
        fill={P.dark2} stroke={P.dark1} strokeWidth={1.5} strokeLinejoin="round"
      />
      {/* Monitor screen */}
      <polygon
        points={`${cx - 50},${cy - 85} ${cx + 30},${cy - 113} ${cx + 30},${cy - 30} ${cx - 50},${cy}`}
        fill={P.dark3} stroke={P.dark1} strokeWidth={1} strokeLinejoin="round"
      />

      {/* Bar chart on screen */}
      {[
        { x: -42, h: 25, color: P.teal },
        { x: -32, h: 35, color: P.tealLt },
        { x: -22, h: 20, color: P.gold },
        { x: -12, h: 42, color: P.teal },
        { x: -2, h: 30, color: P.goldLt },
        { x: 8, h: 38, color: P.tealLt },
        { x: 18, h: 28, color: P.gold },
      ].map((bar, i) => (
        <line key={`bar-${i}`}
          x1={cx + bar.x} y1={cy - 35 - (bar.x * 0.37)}
          x2={cx + bar.x} y2={cy - 35 - (bar.x * 0.37) - bar.h}
          stroke={bar.color} strokeWidth={6} strokeLinecap="round" opacity={0.85}
        />
      ))}

      {/* Trend line */}
      <polyline
        points={`${cx - 42},${cy - 55} ${cx - 30},${cy - 65} ${cx - 18},${cy - 58} ${cx - 5},${cy - 75} ${cx + 8},${cy - 70} ${cx + 20},${cy - 82}`}
        fill="none" stroke={P.purpleLt} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      />

      {/* KPI badge */}
      <rect x={cx + 30} y={cy - 55} width={36} height={20} rx={4}
        fill={P.teal} stroke={P.dark1} strokeWidth={1} />
      <text x={cx + 48} y={cy - 42} textAnchor="middle" fill={P.white}
        fontSize={9} fontWeight={700} fontFamily="Inter, sans-serif">+24%</text>

      {/* Small floating cubes */}
      <IsoBox cx={cx + 55} cy={cy - 10} w={10} d={10} h={10}
        topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} strokeW={1} />
      <IsoBox cx={cx - 55} cy={cy + 10} w={8} d={8} h={8}
        topColor={P.goldLt} leftColor={P.goldDk} rightColor={P.gold} strokeW={1} />
    </g>
  );
}

/* ─── Marketplace Network — Isometric building with seller nodes ─── */
function MarketplaceStation({ highlighted }: { highlighted: boolean }) {
  const cx = 540;
  const cy = 680;

  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 20px ${P.gold})` : "none", transition: "filter 0.3s" }}>
      {/* Shadow */}
      <AmbientShadow cx={cx} cy={cy + 40} rx={100} ry={35} />

      {/* Base platform */}
      <IsoBox cx={cx} cy={cy + 10} w={160} d={110} h={14}
        topColor={P.white} leftColor={P.cream} rightColor={P.dark3} />

      {/* Main building body */}
      <IsoBox cx={cx} cy={cy - 30} w={80} d={60} h={50}
        topColor={P.offWhite} leftColor={P.cream} rightColor={P.dark3} />

      {/* Building front face detail — door */}
      <polygon
        points={`${cx + 40 * ISO_COS},${cy - 30 + 40 * ISO_SIN - 50 + 20} ${cx + 40 * ISO_COS + 15 * ISO_COS},${cy - 30 + 40 * ISO_SIN - 50 + 20 + 15 * ISO_SIN} ${cx + 40 * ISO_COS + 15 * ISO_COS},${cy - 30 + 40 * ISO_SIN + 15 * ISO_SIN} ${cx + 40 * ISO_COS},${cy - 30 + 40 * ISO_SIN}`}
        fill={P.tealDk} stroke={P.dark1} strokeWidth={1} opacity={0.6}
      />

      {/* Building windows on left face */}
      {[0, 1].map((row) =>
        [0, 1].map((col) => {
          const wx = -40 + col * 22;
          const wy = -30 + row * 18;
          return (
            <polygon key={`win-${row}-${col}`}
              points={`
                ${isoPoint(cx, cy - 55 + wy, wx, 30, 0)}
                ${isoPoint(cx, cy - 55 + wy, wx + 14, 30, 0)}
                ${isoPoint(cx, cy - 55 + wy + 12, wx + 14, 30, 0)}
                ${isoPoint(cx, cy - 55 + wy + 12, wx, 30, 0)}
              `}
              fill={P.purpleLt} stroke={P.dark1} strokeWidth={0.8} opacity={0.4}
            />
          );
        })
      )}

      {/* Roof accent */}
      <polygon
        points={`
          ${isoPoint(cx, cy - 30, -40, -30, 50)}
          ${isoPoint(cx, cy - 30, 40, -30, 50)}
          ${isoPoint(cx, cy - 30, 40, 30, 50)}
          ${isoPoint(cx, cy - 30, -40, 30, 50)}
        `}
        fill={P.gold} stroke={P.dark1} strokeWidth={1} opacity={0.3}
      />

      {/* Seller nodes around building */}
      {[
        { angle: -120, dist: 85 },
        { angle: -60, dist: 85 },
        { angle: 0, dist: 90 },
        { angle: 60, dist: 85 },
        { angle: 120, dist: 85 },
      ].map((node, i) => {
        const rad = (node.angle * Math.PI) / 180;
        const nx = cx + Math.cos(rad) * node.dist;
        const ny = cy - 10 + Math.sin(rad) * node.dist * 0.45;
        return (
          <g key={`seller-${i}`}>
            {/* Connection line */}
            <line x1={cx} y1={cy - 10} x2={nx} y2={ny}
              stroke={P.gold} strokeWidth={1.5} strokeDasharray="4,3" opacity={0.5} />
            {/* Node dot */}
            <circle cx={nx} cy={ny} r={8} fill={P.white} stroke={P.dark1} strokeWidth={1.5} />
            <circle cx={nx} cy={ny} r={4} fill={P.teal} />
          </g>
        );
      })}
    </g>
  );
}

/* ─── Floating elements — books and cards ─── */
function FloatingElements() {
  return (
    <g>
      {/* Book top-left */}
      <g>
        <AmbientShadow cx={130} cy={250} rx={25} ry={10} />
        <IsoBox cx={130} cy={230} w={40} d={30} h={8}
          topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} />
        <IsoBox cx={130} cy={222} w={38} d={28} h={6}
          topColor={P.white} leftColor={P.cream} rightColor={P.dark3} strokeW={1} />
      </g>

      {/* Card top-right area */}
      <g>
        <AmbientShadow cx={920} cy={220} rx={22} ry={8} />
        <IsoBox cx={920} cy={200} w={36} d={26} h={5}
          topColor={P.white} leftColor={P.cream} rightColor={P.dark3} />
        <IsoBox cx={920} cy={195} w={34} d={24} h={4}
          topColor={P.goldLt} leftColor={P.gold} rightColor={P.goldDk} strokeW={1} />
      </g>

      {/* Book top-right */}
      <g>
        <AmbientShadow cx={1000} cy={280} rx={20} ry={8} />
        <IsoBox cx={1000} cy={265} w={32} d={24} h={6}
          topColor={P.tealLt} leftColor={P.tealDk} rightColor={P.teal} />
        <IsoBox cx={1000} cy={259} w={30} d={22} h={5}
          topColor={P.white} leftColor={P.offWhite} rightColor={P.cream} strokeW={1} />
      </g>

      {/* Scattered data cubes */}
      <IsoBox cx={380} cy={510} w={12} d={12} h={12}
        topColor={P.tealLt} leftColor={P.tealDk} rightColor={P.teal} strokeW={1} />
      <IsoBox cx={720} cy={500} w={10} d={10} h={10}
        topColor={P.goldLt} leftColor={P.goldDk} rightColor={P.gold} strokeW={1} />
      <IsoBox cx={340} cy={300} w={10} d={10} h={10}
        topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} strokeW={1} />
      <IsoBox cx={760} cy={310} w={10} d={10} h={10}
        topColor={P.tealLt} leftColor={P.tealDk} rightColor={P.teal} strokeW={1} />

      {/* Card near marketplace */}
      <g>
        <AmbientShadow cx={380} cy={680} rx={18} ry={7} />
        <IsoBox cx={380} cy={665} w={28} d={20} h={4}
          topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} strokeW={1} />
      </g>
    </g>
  );
}

/* ─── Connection paths from hub to stations ─── */
function ConnectionPaths() {
  const hubX = 540;
  const hubY = 340;

  return (
    <g>
      {/* Hub → D2C Storefront (left) */}
      <path
        d={`M ${hubX - 100} ${hubY + 15} C ${hubX - 180} ${hubY + 40}, ${hubX - 250} ${hubY + 60}, 280 ${440 - 20}`}
        fill="none" stroke={P.purple} strokeWidth={2} strokeDasharray="8,5" opacity={0.45}
      />
      {/* Animated packet */}
      <circle r={5} fill={P.purple}>
        <animateMotion
          path={`M ${hubX - 100} ${hubY + 15} C ${hubX - 180} ${hubY + 40}, ${hubX - 250} ${hubY + 60}, 280 ${440 - 20}`}
          dur="3.5s" repeatCount="indefinite" />
      </circle>
      {/* Node dot on path */}
      <circle cx={hubX - 180} cy={hubY + 45} r={4} fill={P.dark1} />

      {/* Hub → Analytics (right) */}
      <path
        d={`M ${hubX + 100} ${hubY + 15} C ${hubX + 180} ${hubY + 40}, ${hubX + 250} ${hubY + 60}, 820 ${440 - 20}`}
        fill="none" stroke={P.teal} strokeWidth={2} strokeDasharray="8,5" opacity={0.45}
      />
      <circle r={5} fill={P.teal}>
        <animateMotion
          path={`M ${hubX + 100} ${hubY + 15} C ${hubX + 180} ${hubY + 40}, ${hubX + 250} ${hubY + 60}, 820 ${440 - 20}`}
          dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx={hubX + 180} cy={hubY + 45} r={4} fill={P.dark1} />

      {/* Hub → Marketplace (bottom) */}
      <path
        d={`M ${hubX} ${hubY + 60} C ${hubX} ${hubY + 140}, ${hubX} ${hubY + 220}, ${hubX} ${680 - 60}`}
        fill="none" stroke={P.gold} strokeWidth={2} strokeDasharray="8,5" opacity={0.45}
      />
      <circle r={5} fill={P.gold}>
        <animateMotion
          path={`M ${hubX} ${hubY + 60} C ${hubX} ${hubY + 140}, ${hubX} ${hubY + 220}, ${hubX} ${680 - 60}`}
          dur="4.5s" repeatCount="indefinite" />
      </circle>
      <circle cx={hubX} cy={hubY + 170} r={4} fill={P.dark1} />
    </g>
  );
}

/* ─── Background ─── */
function Background() {
  return (
    <g>
      {/* Warm radial glow */}
      <defs>
        <radialGradient id="warmGlow" cx="43%" cy="38%" r="45%">
          <stop offset="0%" stopColor={P.gold} stopOpacity={0.06} />
          <stop offset="60%" stopColor={P.purple} stopOpacity={0.03} />
          <stop offset="100%" stopColor={P.warmBg} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={VW} height={VH} fill="url(#warmGlow)" />
    </g>
  );
}

/* ─── Main component ─── */
export default function SolutionsHubGraphic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(800);
  const [activeStation, setActiveStation] = useState<string | null>(null);
  const [clickLocked, setClickLocked] = useState(false);
  const activeStationRef = useRef(activeStation);
  const clickLockedRef = useRef(clickLocked);

  useEffect(() => { activeStationRef.current = activeStation; }, [activeStation]);
  useEffect(() => { clickLockedRef.current = clickLocked; }, [clickLocked]);

  const measure = useCallback(() => {
    if (containerRef.current) setContainerWidth(containerRef.current.offsetWidth);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const scale = containerWidth / VW;
  const tooltipW = Math.min(280, containerWidth * 0.7);

  return (
    <div
      ref={containerRef}
      onClick={() => { setActiveStation(null); setClickLocked(false); }}
      style={{ position: "relative", width: "100%", maxWidth: 1100, margin: "0 auto" }}
    >
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        width="100%"
        height="auto"
        style={{ display: "block" }}
        aria-label="JCP Solutions Hub — D2C Storefront, Analytics Dashboard, and Marketplace Network connected through the central JCP platform"
      >
        <Background />
        <ConnectionPaths />
        <FloatingElements />
        <StorefrontStation highlighted={activeStation === "d2c"} />
        <AnalyticsStation highlighted={activeStation === "analytics"} />
        <MarketplaceStation highlighted={activeStation === "marketplace"} />
        <CentralTower />
      </svg>

      {/* HTML overlay hit areas */}
      {STATIONS.map((s) => (
        <div
          key={`hit-${s.id}`}
          onMouseEnter={() => { if (!clickLockedRef.current) setActiveStation(s.id); }}
          onMouseLeave={() => { if (!clickLockedRef.current) setActiveStation(null); }}
          onClick={(e) => {
            e.stopPropagation();
            if (activeStationRef.current === s.id && clickLockedRef.current) {
              setActiveStation(null);
              setClickLocked(false);
            } else {
              setActiveStation(s.id);
              setClickLocked(true);
            }
          }}
          style={{
            position: "absolute",
            left: s.hitArea.x * scale,
            top: s.hitArea.y * scale,
            width: s.hitArea.w * scale,
            height: s.hitArea.h * scale,
            cursor: "pointer",
            zIndex: 10,
          }}
        />
      ))}

      {/* Tooltip overlays */}
      {STATIONS.map((s) => {
        const visible = activeStation === s.id;
        const anchorX = s.tooltipAnchor.x * scale;
        const anchorY = s.tooltipAnchor.y * scale;

        let left: number, top: number;
        if (s.tooltipSide === "right") {
          left = anchorX + 40 * scale;
          top = anchorY - 30 * scale;
        } else if (s.tooltipSide === "left") {
          left = anchorX - tooltipW - 40 * scale;
          top = anchorY - 30 * scale;
        } else {
          left = anchorX - tooltipW / 2;
          top = anchorY - 130 * scale;
        }

        if (scale < 0.55) {
          left = (containerWidth - tooltipW) / 2;
          top = anchorY + 60 * scale;
        }

        left = Math.max(8, Math.min(left, containerWidth - tooltipW - 8));

        return (
          <div
            key={`tip-${s.id}`}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={() => { if (!clickLockedRef.current) setActiveStation(s.id); }}
            onMouseLeave={() => { if (!clickLockedRef.current) setActiveStation(null); }}
            style={{
              position: "absolute",
              left,
              top,
              width: tooltipW,
              zIndex: 50,
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(8px)",
              transition: "opacity 0.3s ease, transform 0.3s ease",
              pointerEvents: visible ? "auto" : "none",
            }}
          >
            <div style={{
              background: P.white,
              border: `2px solid ${s.color}`,
              borderRadius: 12,
              padding: "14px 16px",
              boxShadow: `0 8px 32px rgba(0,0,0,0.12), 0 0 0 1px ${s.color}22`,
              fontFamily: '"Inter", sans-serif',
            }}>
              <div style={{
                fontSize: 13,
                fontWeight: 700,
                color: s.color,
                marginBottom: 6,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: s.color, display: "inline-block", flexShrink: 0,
                }} />
                {s.label}
              </div>
              <div style={{
                fontSize: 12,
                lineHeight: 1.5,
                color: P.dark3,
              }}>
                {s.description}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
