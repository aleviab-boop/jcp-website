/**
 * PlatformIsometricGraphic
 *
 * Isometric SVG illustration for the Platform Overview section.
 * 6 blocks in a 2×3 staircase grid with hover pop-up effects and tooltips.
 */

import React, { useState, useCallback } from "react";

/* ── Isometric math ─────────────────────────────────────────────────── */
const TW = 100; // tile width in iso-grid units
const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;
const OX = 440; // origin X in SVG coords
const OY = 250; // origin Y

function iso(ix: number, iy: number, iz: number) {
  return {
    x: OX + (ix - iy) * TW * COS30,
    y: OY + (ix + iy) * TW * SIN30 - iz,
  };
}

function pts(points: { x: number; y: number }[]) {
  return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}

/* ── Block definition ───────────────────────────────────────────────── */
interface BlockDef {
  id: string;
  gx: number;
  gy: number;
  h: number;
  top: string;
  right: string;
  left: string;
  topHover: string;
  line1: string;
  line2?: string;
  icon: string;
  iconStroke: string;
  tooltip: string;
}

const BLOCKS: BlockDef[] = [
  {
    id: "innovation",
    gx: 0, gy: 0, h: 80,
    top: "#7C3AED", right: "#5B21B6", left: "#6D28D9", topHover: "#8B5CF6",
    line1: "Continuous", line2: "Innovation",
    icon: "M9 15L3 21M9 3C9 3 13.5 3 16 6C18.5 9 18.5 13.5 18.5 13.5L12.5 13.5L9 9L9 3ZM12.5 13.5L12.5 19C12.5 19 8 19 5.5 16.5C3 14 3 9 3 9L9 9",
    iconStroke: "#DDD6FE",
    tooltip: "150+ features shipped in 2025, zero-downtime deploys",
  },
  {
    id: "india",
    gx: 1, gy: 0, h: 65,
    top: "#EA580C", right: "#C2410C", left: "#DC2626", topHover: "#F97316",
    line1: "India-First", line2: "Design",
    icon: "M9 1C6.24 1 4 3.24 4 6C4 10.25 9 16 9 16C9 16 14 10.25 14 6C14 3.24 11.76 1 9 1ZM9 8.5C7.62 8.5 6.5 7.38 6.5 6C6.5 4.62 7.62 3.5 9 3.5C10.38 3.5 11.5 4.62 11.5 6C11.5 7.38 10.38 8.5 9 8.5Z",
    iconStroke: "#FED7AA",
    tooltip: "Built for UPI, COD, regional languages & hyperlocal",
  },
  {
    id: "scale",
    gx: 0, gy: 1, h: 55,
    top: "#2563EB", right: "#1D4ED8", left: "#1E40AF", topHover: "#3B82F6",
    line1: "Enterprise", line2: "Scale",
    icon: "M1 3H17V7H1V3ZM1 8H17V12H1V8ZM1 13H17V17H1V13ZM15 5H15.5M15 10H15.5M15 15H15.5",
    iconStroke: "#BFDBFE",
    tooltip: "99.9% uptime SLA, auto-scaling for any surge",
  },
  {
    id: "integrations",
    gx: 1, gy: 1, h: 50,
    top: "#0D9488", right: "#0F766E", left: "#115E59", topHover: "#14B8A6",
    line1: "300+", line2: "Integrations",
    icon: "M3.5 3.5H7.5V5.5C7.5 6.6 8.4 7.5 9.5 7.5C10.6 7.5 11.5 6.6 11.5 5.5V3.5H15.5V7.5H13.5C12.4 7.5 11.5 8.4 11.5 9.5C11.5 10.6 12.4 11.5 13.5 11.5H15.5V15.5H11.5V13.5C11.5 12.4 10.6 11.5 9.5 11.5C8.4 11.5 7.5 12.4 7.5 13.5V15.5H3.5V11.5H5.5C6.6 11.5 7.5 10.6 7.5 9.5C7.5 8.4 6.6 7.5 5.5 7.5H3.5V3.5Z",
    iconStroke: "#99F6E4",
    tooltip: "Payments, logistics, CRM & ERP connectors",
  },
  {
    id: "architecture",
    gx: 0, gy: 2, h: 45,
    top: "#4F46E5", right: "#3730A3", left: "#312E81", topHover: "#6366F1",
    line1: "Composable", line2: "Architecture",
    icon: "M1 6L9 2L17 6L9 10L1 6ZM1 10L9 14L17 10M1 14L9 18L17 14",
    iconStroke: "#C7D2FE",
    tooltip: "Modular, API-first — fits your existing stack",
  },
  {
    id: "ai",
    gx: 1, gy: 2, h: 65,
    top: "#7C3AED", right: "#6D28D9", left: "#5B21B6", topHover: "#8B5CF6",
    line1: "AI-Native", line2: "Intelligence",
    icon: "M9 1L10.5 5.5L15 4L12 8L16 10L11.5 10.5L13 15L9 12L5 15L6.5 10.5L2 10L6 8L3 4L7.5 5.5L9 1Z",
    iconStroke: "#DDD6FE",
    tooltip: "ML embedded in every module — not bolted on",
  },
];

/* ── Helpers ─────────────────────────────────────────────────────────── */
function getTopCenter(b: BlockDef) {
  const tfl = iso(b.gx, b.gy, b.h);
  const tfr = iso(b.gx + 1, b.gy, b.h);
  const tbr = iso(b.gx + 1, b.gy + 1, b.h);
  const tbl = iso(b.gx, b.gy + 1, b.h);
  return {
    x: (tfl.x + tfr.x + tbr.x + tbl.x) / 4,
    y: (tfl.y + tfr.y + tbr.y + tbl.y) / 4,
  };
}

/* Clamp tooltip X so it doesn't overflow the 880-wide viewBox */
function clampTooltipX(cx: number, halfW: number) {
  const pad = 10;
  if (cx - halfW < pad) return pad + halfW;
  if (cx + halfW > 880 - pad) return 880 - pad - halfW;
  return cx;
}

/* ── Single isometric block ─────────────────────────────────────────── */
function IsoBlock({
  b,
  hovered,
  onHover,
  onLeave,
}: {
  b: BlockDef;
  hovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const { gx: ix, gy: iy, h } = b;

  // Bottom corners
  const bfl = iso(ix, iy, 0);
  const bfr = iso(ix + 1, iy, 0);
  const bbr = iso(ix + 1, iy + 1, 0);

  // Top corners
  const tfl = iso(ix, iy, h);
  const tfr = iso(ix + 1, iy, h);
  const tbr = iso(ix + 1, iy + 1, h);
  const tbl = iso(ix, iy + 1, h);

  const cx = (tfl.x + tfr.x + tbr.x + tbl.x) / 4;
  const cy = (tfl.y + tfr.y + tbr.y + tbl.y) / 4;

  // Icon position
  const icx = cx - 9;
  const icy = cy - (b.line2 ? 18 : 14);

  // Tooltip
  const tooltipHalfW = 140;
  const tooltipX = clampTooltipX(cx, tooltipHalfW);
  const tooltipY = tfl.y - 22;

  // Bounding box for hit area
  const allX = [bfl.x, bfr.x, bbr.x, tfl.x, tfr.x, tbr.x, tbl.x];
  const allY = [bfl.y, bfr.y, bbr.y, tfl.y, tfr.y, tbr.y, tbl.y];
  const minX = Math.min(...allX) - 2;
  const maxX = Math.max(...allX) + 2;
  const minY = Math.min(...allY) - 2;
  const maxY = Math.max(...allY) + 2;

  return (
    <g
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onPointerEnter={onHover}
      onPointerLeave={onLeave}
      onClick={onHover}
      style={{ cursor: "pointer" }}
    >
      {/* Invisible hit-area */}
      <rect
        x={minX}
        y={minY}
        width={maxX - minX}
        height={maxY - minY}
        fill="transparent"
        stroke="none"
        pointerEvents="all"
      />

      {/* Right face */}
      <polygon
        points={pts([bfr, bbr, tbr, tfr])}
        fill={b.right}
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="0.6"
        opacity={hovered ? 1 : 0.92}
        pointerEvents="none"
      />
      {/* Left face */}
      <polygon
        points={pts([bfl, bfr, tfr, tfl])}
        fill={b.left}
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="0.6"
        opacity={hovered ? 1 : 0.92}
        pointerEvents="none"
      />
      {/* Top face */}
      <polygon
        points={pts([tfl, tfr, tbr, tbl])}
        fill={hovered ? b.topHover : b.top}
        stroke={hovered ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.5)"}
        strokeWidth={hovered ? 1.5 : 0.8}
        pointerEvents="none"
      />

      {/* Glow pulse on hover */}
      {hovered && (
        <polygon
          points={pts([tfl, tfr, tbr, tbl])}
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          opacity="0.45"
          pointerEvents="none"
        >
          <animate attributeName="opacity" values="0.45;0.15;0.45" dur="1.5s" repeatCount="indefinite" />
        </polygon>
      )}

      {/* Icon */}
      <g transform={`translate(${icx},${icy})`} pointerEvents="none">
        <path
          d={b.icon}
          fill="none"
          stroke={b.iconStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Label */}
      <text
        x={cx} y={cy + (b.line2 ? 2 : 5)}
        textAnchor="middle" fontSize="9" fontWeight="700"
        fill="white" fontFamily="'Inter',sans-serif" letterSpacing="0.2"
        pointerEvents="none"
      >
        {b.line1}
      </text>
      {b.line2 && (
        <text
          x={cx} y={cy + 13}
          textAnchor="middle" fontSize="9" fontWeight="700"
          fill="white" fontFamily="'Inter',sans-serif" letterSpacing="0.2"
          pointerEvents="none"
        >
          {b.line2}
        </text>
      )}

      {/* Tooltip */}
      {hovered && (
        <g pointerEvents="none">
          <rect
            x={tooltipX - tooltipHalfW}
            y={tooltipY - 22}
            width={tooltipHalfW * 2}
            height={28}
            rx={6}
            fill="rgba(30,27,75,0.95)"
            stroke="rgba(167,139,250,0.45)"
            strokeWidth="1"
          />
          {/* Arrow pointing down to block */}
          <polygon
            points={`${cx - 5},${tooltipY + 6} ${cx + 5},${tooltipY + 6} ${cx},${tooltipY + 12}`}
            fill="rgba(30,27,75,0.95)"
          />
          <text
            x={tooltipX} y={tooltipY - 4}
            textAnchor="middle" fontSize="8.5" fontWeight="500"
            fill="white" fontFamily="'Inter',sans-serif" letterSpacing="0.15"
          >
            {b.tooltip}
          </text>
        </g>
      )}
    </g>
  );
}

/* ── Main component ─────────────────────────────────────────────────── */
export function PlatformIsometricGraphic() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleHover = useCallback((id: string) => setHoveredId(id), []);
  const handleLeave = useCallback(() => setHoveredId(null), []);

  // Pre-compute centers for connectors
  const centers: Record<string, { x: number; y: number }> = {};
  BLOCKS.forEach((b) => { centers[b.id] = getTopCenter(b); });

  const connectors: [string, string, string][] = [
    ["innovation", "india", "#A78BFA"],
    ["innovation", "scale", "#60A5FA"],
    ["india", "integrations", "#FB923C"],
    ["scale", "integrations", "#34D399"],
    ["scale", "architecture", "#818CF8"],
    ["integrations", "ai", "#2DD4BF"],
    ["architecture", "ai", "#A78BFA"],
  ];

  const badges = [
    { label: "99.9% SLA", x: 130, y: 85, color: "#4F46E5" },
    { label: "1B+ Orders", x: 740, y: 75, color: "#7C3AED" },
    { label: "300+ APIs", x: 750, y: 260, color: "#0D9488" },
    { label: "AI-Powered", x: 120, y: 270, color: "#EA580C" },
  ];

  // Z-order: back rows first, hovered block always last
  const sortedBlocks = [...BLOCKS].sort((a, b) => (a.gy + a.gx) - (b.gy + b.gx));

  return (
    <div
      className="w-full select-none"
      style={{
        background: "linear-gradient(135deg, #F0F0FF 0%, #EEF2FF 50%, #F5F3FF 100%)",
        padding: "16px 8px 8px",
        fontFamily: "'Inter',sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle iso-grid background */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pg-iso2" x="0" y="0" width="60" height="34.6" patternUnits="userSpaceOnUse">
            <path d="M0 17.3L30 0L60 17.3L30 34.6Z" fill="none" stroke="#4F46E5" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pg-iso2)" />
      </svg>

      <svg
        viewBox="0 0 880 430"
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", position: "relative" }}
      >
        <defs>
          <filter id="blk-sh2" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="2" dy="5" stdDeviation="4" floodColor="#312E81" floodOpacity="0.18" />
          </filter>
          <filter id="blk-sh-hover" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="8" stdDeviation="8" floodColor="#312E81" floodOpacity="0.35" />
          </filter>
          <filter id="bdg-gl2" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connectors */}
        <g opacity="0.35">
          {connectors.map(([a, b, color], i) => {
            const ca = centers[a], cb = centers[b];
            return (
              <line key={i} x1={ca.x} y1={ca.y} x2={cb.x} y2={cb.y}
                stroke={color} strokeWidth="1.5" strokeDasharray="5 4" />
            );
          })}
        </g>

        {/* Non-hovered blocks */}
        {sortedBlocks
          .filter((b) => b.id !== hoveredId)
          .map((b) => (
            <g key={b.id} filter="url(#blk-sh2)">
              <IsoBlock b={b} hovered={false} onHover={() => handleHover(b.id)} onLeave={handleLeave} />
            </g>
          ))}

        {/* Hovered block (rendered last for z-order) */}
        {sortedBlocks
          .filter((b) => b.id === hoveredId)
          .map((b) => (
            <g key={b.id} filter="url(#blk-sh-hover)">
              <IsoBlock b={b} hovered={true} onHover={() => handleHover(b.id)} onLeave={handleLeave} />
            </g>
          ))}

        {/* Floating metric badges */}
        {badges.map((badge, i) => {
          const bw = 80, bh = 22, br = 11;
          return (
            <g key={i} filter="url(#bdg-gl2)">
              <rect x={badge.x - bw / 2} y={badge.y - bh / 2} width={bw} height={bh} rx={br}
                fill={badge.color} opacity="0.88" />
              <text x={badge.x} y={badge.y + 4} textAnchor="middle" fontSize="9" fontWeight="700"
                fill="white" fontFamily="'Inter',sans-serif" letterSpacing="0.4">
                {badge.label}
              </text>
            </g>
          );
        })}

        {/* Platform label */}
        <text x={OX} y={415} textAnchor="middle" fontSize="9" fontWeight="600"
          fill="#6B63D8" fontFamily="'Inter',sans-serif" letterSpacing="2" opacity="0.5">
          JCP UNIFIED PLATFORM
        </text>
      </svg>
    </div>
  );
}
