/**
 * PlatformIsometricGraphic
 *
 * An isometric SVG illustration representing the 6 JCP platform pillars as
 * interconnected 3D blocks in a 2-column isometric grid.
 *
 * Isometric projection: 30° angles, right-hand coordinate system.
 *   SVG x = (ix - iy) * TILE_W/2
 *   SVG y = (ix + iy) * TILE_H/2 - iz * HEIGHT_SCALE
 *
 * Layout (top-view grid, ix=right-axis, iy=depth-axis):
 *   Row 0 (back):   [Innovation(0,0)]  [India-First(1,0)]
 *   Row 1 (middle): [Scale(0,1)]       [Integrations(1,1)]
 *   Row 2 (front):  [Architecture(0,2)][AI-Native(1,2)]
 */

import React from "react";

/* ── Constants ──────────────────────────────────────────────────────────── */
// Tile size in SVG units
const TW = 110; // tile width (right-axis projection)
const TD = 110; // tile depth (left-axis projection)

// Isometric projection factors
const COS30 = Math.cos(Math.PI / 6); // ≈ 0.866
const SIN30 = 0.5;

// SVG canvas origin (where ix=0, iy=0, iz=0 maps to)
const OX = 380;
const OY = 330;

/** Convert isometric grid (ix, iy, iz) → SVG (x, y) */
function iso(ix: number, iy: number, iz: number) {
  return {
    x: OX + (ix - iy) * TW * COS30,
    y: OY + (ix + iy) * TD * SIN30 - iz,
  };
}

/** Points string from array of {x,y} */
function pts(points: { x: number; y: number }[]) {
  return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}

/* ── Single isometric block ─────────────────────────────────────────────── */
interface BlockDef {
  id: string;
  /** Grid position (0-based) */
  gx: number; // right axis
  gy: number; // depth axis
  /** Height in SVG units */
  h: number;
  /** Colours: top, right-face, left-face */
  top: string;
  right: string;
  left: string;
  /** Label (up to 2 lines) */
  line1: string;
  line2?: string;
  /** Simple icon as SVG path (18×18 viewbox) */
  icon?: string;
  iconStroke?: string;
}

function IsoBlock({ b }: { b: BlockDef }) {
  // Each block occupies a 1×1 tile in the grid
  const ix = b.gx;
  const iy = b.gy;
  const h = b.h;

  // 8 corners
  const bfl = iso(ix,     iy,     0);
  const bfr = iso(ix + 1, iy,     0);
  const bbr = iso(ix + 1, iy + 1, 0);
  const bbl = iso(ix,     iy + 1, 0);

  const tfl = iso(ix,     iy,     h);
  const tfr = iso(ix + 1, iy,     h);
  const tbr = iso(ix + 1, iy + 1, h);
  const tbl = iso(ix,     iy + 1, h);

  // Top face center
  const cx = (tfl.x + tfr.x + tbr.x + tbl.x) / 4;
  const cy = (tfl.y + tfr.y + tbr.y + tbl.y) / 4;

  // Icon center (above text)
  const icx = cx - 9;
  const icy = cy - (b.line2 ? 18 : 14);

  return (
    <g>
      {/* Right face (ix+1 side) */}
      <polygon
        points={pts([bfr, bbr, tbr, tfr])}
        fill={b.right}
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="0.6"
      />
      {/* Left face (iy+1 side — front-facing) */}
      <polygon
        points={pts([bfl, bfr, tfr, tfl])}
        fill={b.left}
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="0.6"
      />
      {/* Top face */}
      <polygon
        points={pts([tfl, tfr, tbr, tbl])}
        fill={b.top}
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="0.8"
      />
      {/* Icon */}
      {b.icon && (
        <g transform={`translate(${icx},${icy})`}>
          <path
            d={b.icon}
            fill="none"
            stroke={b.iconStroke || "rgba(255,255,255,0.9)"}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
      {/* Label */}
      <text
        x={cx}
        y={cy + (b.line2 ? 2 : 5)}
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill="white"
        fontFamily="'Inter',sans-serif"
        letterSpacing="0.2"
        style={{ textShadow: "0 1px 3px rgba(0,0,0,0.4)" }}
      >
        {b.line1}
      </text>
      {b.line2 && (
        <text
          x={cx}
          y={cy + 13}
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fill="white"
          fontFamily="'Inter',sans-serif"
          letterSpacing="0.2"
        >
          {b.line2}
        </text>
      )}
    </g>
  );
}

/* ── Block data ─────────────────────────────────────────────────────────── */
const BLOCKS: BlockDef[] = [
  // Back row (gy=0) — tallest, most prominent
  {
    id: "innovation",
    gx: 0, gy: 0, h: 95,
    top: "#7C3AED", right: "#5B21B6", left: "#6D28D9",
    line1: "Continuous", line2: "Innovation",
    // Rocket
    icon: "M9 15L3 21M9 3C9 3 13.5 3 16 6C18.5 9 18.5 13.5 18.5 13.5L12.5 13.5L9 9L9 3ZM12.5 13.5L12.5 19C12.5 19 8 19 5.5 16.5C3 14 3 9 3 9L9 9",
    iconStroke: "#DDD6FE",
  },
  {
    id: "india",
    gx: 1, gy: 0, h: 75,
    top: "#EA580C", right: "#C2410C", left: "#DC2626",
    line1: "India-First", line2: "Design",
    // Map pin
    icon: "M9 1C6.24 1 4 3.24 4 6C4 10.25 9 16 9 16C9 16 14 10.25 14 6C14 3.24 11.76 1 9 1ZM9 8.5C7.62 8.5 6.5 7.38 6.5 6C6.5 4.62 7.62 3.5 9 3.5C10.38 3.5 11.5 4.62 11.5 6C11.5 7.38 10.38 8.5 9 8.5Z",
    iconStroke: "#FED7AA",
  },
  // Middle row (gy=1)
  {
    id: "scale",
    gx: 0, gy: 1, h: 65,
    top: "#2563EB", right: "#1D4ED8", left: "#1E40AF",
    line1: "Enterprise", line2: "Scale",
    // Server stack
    icon: "M1 3H17V7H1V3ZM1 8H17V12H1V8ZM1 13H17V17H1V13ZM15 5H15.5M15 10H15.5M15 15H15.5",
    iconStroke: "#BFDBFE",
  },
  {
    id: "integrations",
    gx: 1, gy: 1, h: 60,
    top: "#0D9488", right: "#0F766E", left: "#115E59",
    line1: "300+", line2: "Integrations",
    // Puzzle piece
    icon: "M3.5 3.5H7.5V5.5C7.5 6.6 8.4 7.5 9.5 7.5C10.6 7.5 11.5 6.6 11.5 5.5V3.5H15.5V7.5H13.5C12.4 7.5 11.5 8.4 11.5 9.5C11.5 10.6 12.4 11.5 13.5 11.5H15.5V15.5H11.5V13.5C11.5 12.4 10.6 11.5 9.5 11.5C8.4 11.5 7.5 12.4 7.5 13.5V15.5H3.5V11.5H5.5C6.6 11.5 7.5 10.6 7.5 9.5C7.5 8.4 6.6 7.5 5.5 7.5H3.5V3.5Z",
    iconStroke: "#99F6E4",
  },
  // Front row (gy=2)
  {
    id: "architecture",
    gx: 0, gy: 2, h: 55,
    top: "#4F46E5", right: "#3730A3", left: "#312E81",
    line1: "Composable", line2: "Architecture",
    // Layers
    icon: "M1 6L9 2L17 6L9 10L1 6ZM1 10L9 14L17 10M1 14L9 18L17 14",
    iconStroke: "#C7D2FE",
  },
  {
    id: "ai",
    gx: 1, gy: 2, h: 80,
    top: "#7C3AED", right: "#6D28D9", left: "#5B21B6",
    line1: "AI-Native", line2: "Intelligence",
    // Sparkle / brain
    icon: "M9 1L10.5 5.5L15 4L12 8L16 10L11.5 10.5L13 15L9 12L5 15L6.5 10.5L2 10L6 8L3 4L7.5 5.5L9 1Z",
    iconStroke: "#DDD6FE",
  },
];

/* ── Connector lines between blocks ─────────────────────────────────────── */
function getTopCenter(b: BlockDef) {
  const ix = b.gx, iy = b.gy, h = b.h;
  const tfl = iso(ix,     iy,     h);
  const tfr = iso(ix + 1, iy,     h);
  const tbr = iso(ix + 1, iy + 1, h);
  const tbl = iso(ix,     iy + 1, h);
  return {
    x: (tfl.x + tfr.x + tbr.x + tbl.x) / 4,
    y: (tfl.y + tfr.y + tbr.y + tbl.y) / 4,
  };
}

/* ── Main component ─────────────────────────────────────────────────────── */
export function PlatformIsometricGraphic() {
  const centers: Record<string, { x: number; y: number }> = {};
  BLOCKS.forEach((b) => { centers[b.id] = getTopCenter(b); });

  const connectors: [string, string, string][] = [
    ["innovation", "india",         "#A78BFA"],
    ["innovation", "scale",         "#60A5FA"],
    ["india",      "integrations",  "#FB923C"],
    ["scale",      "integrations",  "#34D399"],
    ["scale",      "architecture",  "#818CF8"],
    ["integrations","ai",           "#2DD4BF"],
    ["architecture","ai",           "#A78BFA"],
  ];

  // Floating badges
  const badges = [
    { label: "99.9% SLA",  x: OX - 210, y: OY - 160, color: "#4F46E5" },
    { label: "1B+ Orders", x: OX + 155, y: OY - 130, color: "#7C3AED" },
    { label: "300+ APIs",  x: OX + 170, y: OY + 20,  color: "#0D9488" },
    { label: "AI-Powered", x: OX - 200, y: OY + 30,  color: "#EA580C" },
  ];

  return (
    <div
      className="w-full select-none"
      style={{
        background: "linear-gradient(135deg, #F0F0FF 0%, #EEF2FF 50%, #F5F3FF 100%)",
        padding: "28px 12px 20px",
        fontFamily: "'Inter',sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle isometric grid background */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.05 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pg" x="0" y="0" width="60" height="34.6" patternUnits="userSpaceOnUse">
            <path d="M0 17.3L30 0L60 17.3L30 34.6Z" fill="none" stroke="#4F46E5" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pg)" />
      </svg>

      <svg
        viewBox="0 0 760 460"
        width="100%"
        style={{ display: "block", overflow: "visible", position: "relative" }}
      >
        <defs>
          <filter id="blk-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="3" dy="6" stdDeviation="5" floodColor="#312E81" floodOpacity="0.22" />
          </filter>
          <filter id="badge-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Connectors — drawn behind blocks */}
        <g>
          {connectors.map(([a, b, color], i) => {
            const ca = centers[a], cb = centers[b];
            return (
              <line
                key={i}
                x1={ca.x} y1={ca.y}
                x2={cb.x} y2={cb.y}
                stroke={color}
                strokeWidth="1.8"
                strokeDasharray="5 4"
                opacity="0.5"
              />
            );
          })}
        </g>

        {/* Blocks — back to front for correct z-order */}
        <g filter="url(#blk-shadow)">
          {/* Render in z-order: back row first, then middle, then front */}
          {[...BLOCKS].sort((a, b) => (a.gy + a.gx) - (b.gy + b.gx)).map((b) => (
            <IsoBlock key={b.id} b={b} />
          ))}
        </g>

        {/* Floating metric badges */}
        {badges.map((badge, i) => {
          const bw = 84, bh = 24, br = 12;
          return (
            <g key={i} filter="url(#badge-glow)">
              <rect
                x={badge.x - bw / 2}
                y={badge.y - bh / 2}
                width={bw}
                height={bh}
                rx={br}
                fill={badge.color}
                opacity="0.9"
              />
              <text
                x={badge.x}
                y={badge.y + 4.5}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="white"
                fontFamily="'Inter',sans-serif"
                letterSpacing="0.4"
              >
                {badge.label}
              </text>
            </g>
          );
        })}

        {/* Central platform label */}
        <text
          x={OX}
          y={OY + 155}
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          fill="#6B63D8"
          fontFamily="'Inter',sans-serif"
          letterSpacing="2"
          opacity="0.65"
        >
          JCP UNIFIED PLATFORM
        </text>
      </svg>
    </div>
  );
}
