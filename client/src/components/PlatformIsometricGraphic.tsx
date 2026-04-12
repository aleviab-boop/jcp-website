/**
 * PlatformIsometricGraphic — v3
 *
 * Spread-out 3×2 isometric grid. Each block is well-separated so icons
 * and labels never overlap. Hover lifts the block and shows a tooltip.
 *
 * ViewBox: 1200 × 520  — wide enough for 3 columns with generous gaps.
 */

import React, { useState, useCallback } from "react";

/* ── Isometric helpers ───────────────────────────────────────────────── */

/** Convert isometric grid coords → SVG pixel coords.
 *  Each "cell" is W wide in iso-space. */
const W = 160;          // iso tile width (generous)
const H_DEPTH = 50;     // extrusion height of each block
const COS30 = Math.cos(Math.PI / 6);   // ≈ 0.866
const SIN30 = 0.5;

/**
 * 3×2 layout positions.
 * Row 0 (back):  col 0, 1, 2
 * Row 1 (front): col 0, 1, 2
 *
 * We place them on an iso grid with generous column/row gaps.
 */
interface BlockDef {
  id: string;
  col: number;   // 0-2
  row: number;   // 0-1
  topColor: string;
  rightColor: string;
  leftColor: string;
  hoverColor: string;
  label: string;
  icon: string;        // SVG path d
  iconFill: string;
  tooltip: string;
}

const BLOCKS: BlockDef[] = [
  {
    id: "architecture", col: 0, row: 0,
    topColor: "#4F46E5", rightColor: "#3730A3", leftColor: "#312E81", hoverColor: "#6366F1",
    label: "Composable Architecture",
    icon: "M12 2L2 7L12 12L22 7L12 2ZM2 17L12 22L22 17M2 12L12 17L22 12",
    iconFill: "#C7D2FE",
    tooltip: "Modular, API-first design that fits your existing stack",
  },
  {
    id: "ai", col: 1, row: 0,
    topColor: "#7C3AED", rightColor: "#6D28D9", leftColor: "#5B21B6", hoverColor: "#8B5CF6",
    label: "AI-Native Intelligence",
    icon: "M12 2L14 8.5L21 7L17 12L22 15L15.5 15.5L18 22L12 17L6 22L8.5 15.5L2 15L7 12L3 7L10 8.5L12 2Z",
    iconFill: "#DDD6FE",
    tooltip: "ML embedded in every module — not bolted on",
  },
  {
    id: "scale", col: 2, row: 0,
    topColor: "#2563EB", rightColor: "#1D4ED8", leftColor: "#1E40AF", hoverColor: "#3B82F6",
    label: "Enterprise Scale",
    icon: "M2 4H22V9H2V4ZM2 11H22V16H2V11ZM2 18H22V22H2V18ZM19 6.5H20M19 13.5H20M19 20H20",
    iconFill: "#BFDBFE",
    tooltip: "99.9% uptime SLA with auto-scaling for any traffic surge",
  },
  {
    id: "integrations", col: 0, row: 1,
    topColor: "#0D9488", rightColor: "#0F766E", leftColor: "#115E59", hoverColor: "#14B8A6",
    label: "300+ Integrations",
    icon: "M5 5H10V8C10 9.1 10.9 10 12 10C13.1 10 14 9.1 14 8V5H19V10H16C14.9 10 14 10.9 14 12C14 13.1 14.9 14 16 14H19V19H14V16C14 14.9 13.1 14 12 14C10.9 14 10 14.9 10 16V19H5V14H8C9.1 14 10 13.1 10 12C10 10.9 9.1 10 8 10H5V5Z",
    iconFill: "#99F6E4",
    tooltip: "Payments, logistics, CRM & ERP — all pre-built",
  },
  {
    id: "india", col: 1, row: 1,
    topColor: "#EA580C", rightColor: "#C2410C", leftColor: "#DC2626", hoverColor: "#F97316",
    label: "India-First Design",
    icon: "M12 2C8.69 2 6 4.69 6 8C6 13.25 12 21 12 21C12 21 18 13.25 18 8C18 4.69 15.31 2 12 2ZM12 11C10.34 11 9 9.66 9 8C9 6.34 10.34 5 12 5C13.66 5 15 6.34 15 8C15 9.66 13.66 11 12 11Z",
    iconFill: "#FED7AA",
    tooltip: "Built for UPI, COD, regional languages & hyperlocal delivery",
  },
  {
    id: "innovation", col: 2, row: 1,
    topColor: "#7C3AED", rightColor: "#5B21B6", leftColor: "#6D28D9", hoverColor: "#A78BFA",
    label: "Continuous Innovation",
    icon: "M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2ZM10 15L7 22H9.5L10.5 19H13.5L14.5 22H17L14 15H10Z",
    iconFill: "#DDD6FE",
    tooltip: "150+ features shipped in 2025 with zero-downtime deploys",
  },
];

/* Convert a grid position (col, row) to SVG center coordinates */
function gridToSvg(col: number, row: number): { cx: number; cy: number } {
  // Stagger: row 1 is offset to the right by half a column
  const colSpacing = 320;
  const rowSpacing = 180;
  const startX = 200;
  const startY = 140;
  const rowOffset = row * (colSpacing * 0.5); // half-column shift per row

  return {
    cx: startX + col * colSpacing + rowOffset,
    cy: startY + row * rowSpacing,
  };
}

/* Build isometric diamond (top face) points from center */
function diamondPoints(cx: number, cy: number, w: number): string {
  const hw = w * COS30;
  const hh = w * SIN30;
  return [
    `${cx},${cy - hh}`,         // top
    `${cx + hw},${cy}`,         // right
    `${cx},${cy + hh}`,         // bottom
    `${cx - hw},${cy}`,         // left
  ].join(" ");
}

/* Build right face (east side extrusion) */
function rightFacePoints(cx: number, cy: number, w: number, depth: number): string {
  const hw = w * COS30;
  const hh = w * SIN30;
  return [
    `${cx + hw},${cy}`,             // top-right of diamond
    `${cx},${cy + hh}`,             // bottom of diamond
    `${cx},${cy + hh + depth}`,     // bottom extruded
    `${cx + hw},${cy + depth}`,     // right extruded
  ].join(" ");
}

/* Build left face (south side extrusion) */
function leftFacePoints(cx: number, cy: number, w: number, depth: number): string {
  const hw = w * COS30;
  const hh = w * SIN30;
  return [
    `${cx - hw},${cy}`,             // top-left of diamond
    `${cx},${cy + hh}`,             // bottom of diamond
    `${cx},${cy + hh + depth}`,     // bottom extruded
    `${cx - hw},${cy + depth}`,     // left extruded
  ].join(" ");
}

/* ── Single Block Component ──────────────────────────────────────────── */
function IsoBlock({
  block,
  hovered,
  onHover,
  onLeave,
}: {
  block: BlockDef;
  hovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const { cx, cy } = gridToSvg(block.col, block.row);
  const tileW = 110; // size of each diamond
  const depth = H_DEPTH;

  const hw = tileW * COS30;
  const hh = tileW * SIN30;

  // Bounding box for hit area
  const hitX = cx - hw - 5;
  const hitY = cy - hh - 5;
  const hitW = hw * 2 + 10;
  const hitH = hh * 2 + depth + 10;

  // Tooltip position — wider to fit longer text
  const tooltipY = cy - hh - 16;
  const tooltipW = 320;

  // Clamp tooltip X within viewBox (0–1200)
  let tooltipX = cx;
  if (tooltipX - tooltipW / 2 < 15) tooltipX = 15 + tooltipW / 2;
  if (tooltipX + tooltipW / 2 > 1185) tooltipX = 1185 - tooltipW / 2;

  return (
    <g
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onPointerEnter={onHover}
      onPointerLeave={onLeave}
      onClick={onHover}
      style={{ cursor: "pointer" }}
    >
      {/* Invisible hit area */}
      <rect
        x={hitX} y={hitY} width={hitW} height={hitH}
        fill="transparent" stroke="none" pointerEvents="all"
      />

      {/* Left face (south extrusion) */}
      <polygon
        points={leftFacePoints(cx, cy, tileW, depth)}
        fill={block.leftColor}
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.5"
        opacity={hovered ? 1 : 0.9}
        pointerEvents="none"
      />

      {/* Right face (east extrusion) */}
      <polygon
        points={rightFacePoints(cx, cy, tileW, depth)}
        fill={block.rightColor}
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.5"
        opacity={hovered ? 1 : 0.9}
        pointerEvents="none"
      />

      {/* Top face (diamond) */}
      <polygon
        points={diamondPoints(cx, cy, tileW)}
        fill={hovered ? block.hoverColor : block.topColor}
        stroke={hovered ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.4)"}
        strokeWidth={hovered ? 2 : 0.8}
        pointerEvents="none"
      />

      {/* Glow pulse on hover */}
      {hovered && (
        <polygon
          points={diamondPoints(cx, cy, tileW)}
          fill="none"
          stroke="white"
          strokeWidth="3"
          opacity="0.4"
          pointerEvents="none"
        >
          <animate attributeName="opacity" values="0.4;0.1;0.4" dur="1.5s" repeatCount="indefinite" />
        </polygon>
      )}

      {/* Icon — centered above label */}
      <g transform={`translate(${cx - 12},${cy - 28})`} pointerEvents="none">
        <path
          d={block.icon}
          fill="none"
          stroke={block.iconFill}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Label — centered below icon */}
      <text
        x={cx} y={cy + 8}
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="white"
        fontFamily="'JioTypeW05', sans-serif"
        letterSpacing="0.3"
        pointerEvents="none"
      >
        {block.label}
      </text>

      {/* Tooltip on hover */}
      {hovered && (
        <g pointerEvents="none">
          <rect
            x={tooltipX - tooltipW / 2}
            y={tooltipY - 30}
            width={tooltipW}
            height={34}
            rx={8}
            fill="rgba(30,27,75,0.95)"
            stroke="rgba(167,139,250,0.5)"
            strokeWidth="1"
          />
          {/* Arrow */}
          <polygon
            points={`${cx - 6},${tooltipY + 4} ${cx + 6},${tooltipY + 4} ${cx},${tooltipY + 11}`}
            fill="rgba(30,27,75,0.95)"
          />
          <text
            x={tooltipX} y={tooltipY - 9}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="500"
            fill="white"
            fontFamily="'JioTypeW05', sans-serif"
            letterSpacing="0.15"
          >
            {block.tooltip}
          </text>
        </g>
      )}
    </g>
  );
}

/* ── Main Component ──────────────────────────────────────────────────── */
export function PlatformIsometricGraphic() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const handleHover = useCallback((id: string) => setHoveredId(id), []);
  const handleLeave = useCallback(() => setHoveredId(null), []);

  // Connector lines between related blocks
  const connectors: [string, string, string][] = [
    ["architecture", "ai", "#A78BFA"],
    ["ai", "scale", "#60A5FA"],
    ["architecture", "integrations", "#34D399"],
    ["ai", "india", "#FB923C"],
    ["scale", "innovation", "#A78BFA"],
    ["integrations", "india", "#2DD4BF"],
    ["india", "innovation", "#F97316"],
  ];

  // Sort: back row first, hovered block always on top
  const sorted = [...BLOCKS].sort((a, b) => {
    if (a.id === hoveredId) return 1;
    if (b.id === hoveredId) return -1;
    return a.row - b.row;
  });

  return (
    <div
      className="w-full select-none"
      style={{
        background: "linear-gradient(135deg, #F0F0FF 0%, #EEF2FF 50%, #F5F3FF 100%)",
        padding: "12px 0 4px",
        fontFamily: "'JioTypeW05', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <svg
        viewBox="0 0 1200 520"
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block" }}
      >
        <defs>
          <filter id="piso-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="2" dy="4" stdDeviation="5" floodColor="#312E81" floodOpacity="0.15" />
          </filter>
          <filter id="piso-shadow-hover" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="7" stdDeviation="10" floodColor="#312E81" floodOpacity="0.3" />
          </filter>
          {/* Glow filter for animated lines */}
          <filter id="line-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* CSS animations for connector lines */}
        <style>{`
          @keyframes dashFlow {
            to { stroke-dashoffset: -40; }
          }
          @keyframes pulseGlow {
            0%, 100% { opacity: 0.15; }
            50% { opacity: 0.5; }
          }
          .iso-connector-base {
            stroke-dasharray: 8 6;
            animation: dashFlow 2.5s linear infinite;
          }
          .iso-connector-glow {
            stroke-dasharray: 8 6;
            animation: dashFlow 2.5s linear infinite, pulseGlow 3s ease-in-out infinite;
            filter: url(#line-glow);
          }
          .iso-dot {
            animation: pulseGlow 2s ease-in-out infinite;
          }
        `}</style>

        {/* Animated connector lines */}
        <g>
          {connectors.map(([aId, bId, color], i) => {
            const a = gridToSvg(
              BLOCKS.find((b) => b.id === aId)!.col,
              BLOCKS.find((b) => b.id === aId)!.row
            );
            const b = gridToSvg(
              BLOCKS.find((bl) => bl.id === bId)!.col,
              BLOCKS.find((bl) => bl.id === bId)!.row
            );
            // Stagger animation delay per line
            const delay = `${i * 0.35}s`;
            // Midpoint for the glowing dot
            const mx = (a.cx + b.cx) / 2;
            const my = (a.cy + b.cy) / 2;
            return (
              <g key={i}>
                {/* Base line — subtle */}
                <line
                  x1={a.cx} y1={a.cy}
                  x2={b.cx} y2={b.cy}
                  stroke={color}
                  strokeWidth="1.5"
                  opacity="0.2"
                  className="iso-connector-base"
                  style={{ animationDelay: delay }}
                />
                {/* Glow line — brighter overlay */}
                <line
                  x1={a.cx} y1={a.cy}
                  x2={b.cx} y2={b.cy}
                  stroke={color}
                  strokeWidth="2.5"
                  opacity="0.3"
                  className="iso-connector-glow"
                  style={{ animationDelay: delay }}
                />
                {/* Glowing dot at midpoint */}
                <circle
                  cx={mx} cy={my} r="3"
                  fill={color}
                  className="iso-dot"
                  style={{ animationDelay: `${i * 0.5}s` }}
                />
              </g>
            );
          })}
        </g>

        {/* Blocks */}
        {sorted.map((block) => {
          const isHovered = block.id === hoveredId;
          return (
            <g key={block.id} filter={isHovered ? "url(#piso-shadow-hover)" : "url(#piso-shadow)"}>
              <IsoBlock
                block={block}
                hovered={isHovered}
                onHover={() => handleHover(block.id)}
                onLeave={handleLeave}
              />
            </g>
          );
        })}

        {/* Platform label at bottom */}
        <text
          x={600} y={505}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#6B63D8"
          fontFamily="'JioTypeW05', sans-serif"
          letterSpacing="3"
          opacity="0.4"
        >
          JCP UNIFIED PLATFORM
        </text>
      </svg>
      {/* Interaction hint */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingBottom: 10,
        fontFamily: "'JioTypeW05', sans-serif",
        fontSize: 12,
        color: '#6B63D8',
        opacity: 0.7,
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M5 2.5C5 1.67 5.67 1 6.5 1S8 1.67 8 2.5v4.25l1.5 1.5a1.5 1.5 0 0 1 0 2.12l-.88.88A1.5 1.5 0 0 1 7.5 11.25H5.75A2.75 2.75 0 0 1 3 8.5V5.5A1.5 1.5 0 0 1 4.5 4" stroke="#6B63D8" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
        Hover the blocks to explore platform capabilities
      </div>
    </div>
  );
}
