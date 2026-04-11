/**
 * IsometricCommerceHub — Dark-themed isometric platform graphic
 *
 * Central JCP hub tower surrounded by 8 commerce channel stations,
 * each represented as a meaningful isometric object.
 * Every element maps to a real platform capability — no decorative fluff.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";

/* ─── Dark palette (JCP brand colours) ─── */
const P = {
  bg: "#0a0a1a",
  dark1: "#141428",
  dark2: "#1e1e3a",
  dark3: "#2a2a4a",
  white: "#FCFCFC",
  offWhite: "#E8E8F0",
  slate: "#8888AA",
  teal: "#1ECAAE",
  tealLt: "#7AE9D7",
  tealDk: "#0fa88e",
  gold: "#F5A920",
  goldLt: "#FFD747",
  goldDk: "#C99A3D",
  blue: "#0057FF",
  blueLt: "#4488FF",
  blueDk: "#003ACC",
  purple: "#A78BFA",
  purpleLt: "#C4B5FD",
  purpleDk: "#7C3AED",
  pink: "#F472B6",
  pinkDk: "#DB2777",
  red: "#FF6B6B",
  redDk: "#DC2626",
  green: "#34D399",
  greenDk: "#059669",
};

/* ─── Canvas ─── */
const VW = 900;
const VH = 700;
const CX = VW / 2;
const CY = 320;

/* ─── Isometric helpers ─── */
const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

function iso(cx: number, cy: number, ix: number, iy: number, iz: number = 0): string {
  const sx = cx + (ix - iy) * COS30;
  const sy = cy + (ix + iy) * SIN30 - iz;
  return `${sx.toFixed(1)},${sy.toFixed(1)}`;
}

function isoXY(cx: number, cy: number, ix: number, iy: number, iz: number = 0): [number, number] {
  return [cx + (ix - iy) * COS30, cy + (ix + iy) * SIN30 - iz];
}

/* ─── Isometric Box ─── */
function IsoBox({
  cx, cy, w, d, h,
  topColor, leftColor, rightColor,
  strokeColor = "rgba(255,255,255,0.08)",
  strokeW = 1,
  opacity = 1,
}: {
  cx: number; cy: number; w: number; d: number; h: number;
  topColor: string; leftColor: string; rightColor: string;
  strokeColor?: string; strokeW?: number; opacity?: number;
}) {
  const top = [
    iso(cx, cy, -w / 2, -d / 2, h),
    iso(cx, cy, w / 2, -d / 2, h),
    iso(cx, cy, w / 2, d / 2, h),
    iso(cx, cy, -w / 2, d / 2, h),
  ].join(" ");
  const left = [
    iso(cx, cy, -w / 2, d / 2, h),
    iso(cx, cy, w / 2, d / 2, h),
    iso(cx, cy, w / 2, d / 2, 0),
    iso(cx, cy, -w / 2, d / 2, 0),
  ].join(" ");
  const right = [
    iso(cx, cy, w / 2, -d / 2, h),
    iso(cx, cy, w / 2, d / 2, h),
    iso(cx, cy, w / 2, d / 2, 0),
    iso(cx, cy, w / 2, -d / 2, 0),
  ].join(" ");

  return (
    <g opacity={opacity}>
      <polygon points={left} fill={leftColor} stroke={strokeColor} strokeWidth={strokeW} strokeLinejoin="round" />
      <polygon points={right} fill={rightColor} stroke={strokeColor} strokeWidth={strokeW} strokeLinejoin="round" />
      <polygon points={top} fill={topColor} stroke={strokeColor} strokeWidth={strokeW} strokeLinejoin="round" />
    </g>
  );
}

/* ─── Cylinder ─── */
function Cylinder({
  cx, cy, rx, ry, h,
  topColor, sideColor, bottomColor,
  strokeColor = "rgba(255,255,255,0.08)",
}: {
  cx: number; cy: number; rx: number; ry: number; h: number;
  topColor: string; sideColor: string; bottomColor: string;
  strokeColor?: string;
}) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + h} rx={rx} ry={ry} fill={bottomColor} stroke={strokeColor} strokeWidth={1} />
      <path
        d={`M ${cx - rx} ${cy} L ${cx - rx} ${cy + h} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy + h} L ${cx + rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx - rx} ${cy}`}
        fill={sideColor} stroke={strokeColor} strokeWidth={1}
      />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={topColor} stroke={strokeColor} strokeWidth={1} />
    </g>
  );
}

/* ─── Glow shadow ─── */
function GlowShadow({ cx, cy, rx, ry, color }: { cx: number; cy: number; rx: number; ry: number; color: string }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} opacity={0.15} filter="url(#glow)" />;
}

/* ═══════════════════════════════════════════════════════
   STATION DEFINITIONS — each maps to a real commerce channel
   ═══════════════════════════════════════════════════════ */

interface StationDef {
  id: string;
  label: string;
  sublabel: string;
  description: string;
  color: string;
  colorLt: string;
  colorDk: string;
  // Isometric grid position relative to centre
  ix: number;
  iy: number;
}

const STATIONS: StationDef[] = [
  { id: "b2c", label: "B2C", sublabel: "Consumer Store", description: "Direct-to-consumer storefronts with native checkout, promotions, and personalised shopping experiences.", color: P.teal, colorLt: P.tealLt, colorDk: P.tealDk, ix: 0, iy: -140 },
  { id: "b2b", label: "B2B", sublabel: "Wholesale", description: "Bulk ordering, tiered pricing, credit management, and seller onboarding for enterprise wholesale.", color: P.gold, colorLt: P.goldLt, colorDk: P.goldDk, ix: 120, iy: -100 },
  { id: "marketplace", label: "Marketplace", sublabel: "Multi-vendor", description: "Multi-vendor marketplace engine with commission management and seller dashboards.", color: P.blue, colorLt: P.blueLt, colorDk: P.blueDk, ix: 160, iy: 0 },
  { id: "pos", label: "POS", sublabel: "In-store", description: "Point-of-sale terminals synced with inventory, loyalty, and omnichannel order management.", color: P.green, colorLt: "#6EE7B7", colorDk: P.greenDk, ix: 120, iy: 100 },
  { id: "quickcommerce", label: "Quick", sublabel: "Commerce", description: "Hyperlocal delivery with dark store management, real-time inventory, and 10-minute fulfilment.", color: P.red, colorLt: "#FCA5A5", colorDk: P.redDk, ix: 0, iy: 140 },
  { id: "d2c", label: "D2C", sublabel: "Brand Direct", description: "Launch branded storefronts with custom themes, native apps, and integrated marketing tools.", color: P.purple, colorLt: P.purpleLt, colorDk: P.purpleDk, ix: -120, iy: 100 },
  { id: "social", label: "Social", sublabel: "Commerce", description: "Sell on WhatsApp, Instagram, and social channels with conversational checkout and catalogue sync.", color: P.pink, colorLt: "#F9A8D4", colorDk: P.pinkDk, ix: -160, iy: 0 },
  { id: "warehouse", label: "WMS", sublabel: "Fulfilment", description: "Warehouse management with pick-pack-ship, inventory allocation, and multi-location routing.", color: P.blueLt, colorLt: "#93C5FD", colorDk: "#2563EB", ix: -120, iy: -100 },
];

/* ─── Station renderer: each is a small isometric building/terminal ─── */
function Station({ s, highlighted, onHover, onClick }: { s: StationDef; highlighted: boolean; onHover: (id: string | null) => void; onClick: (id: string) => void }) {
  const [sx, sy] = isoXY(CX, CY, s.ix, s.iy, 0);

  return (
    <g
      style={{ cursor: "pointer", filter: highlighted ? `drop-shadow(0 0 12px ${s.color})` : "none", transition: "filter 0.3s" }}
      onMouseEnter={() => onHover(s.id)}
      onMouseLeave={() => onHover(null)}
      onClick={(e) => { e.stopPropagation(); onClick(s.id); }}
    >
      {/* Shadow */}
      <GlowShadow cx={sx} cy={sy + 18} rx={32} ry={12} color={s.color} />

      {/* Base platform */}
      <IsoBox cx={sx} cy={sy + 8} w={50} d={35} h={5}
        topColor={P.dark2} leftColor={P.dark1} rightColor={P.dark1}
        strokeColor={`${s.color}33`} />

      {/* Main block — the "building" */}
      <IsoBox cx={sx} cy={sy - 15} w={36} d={25} h={28}
        topColor={s.colorLt} leftColor={s.color} rightColor={s.colorDk}
        strokeColor={`${s.color}55`} />

      {/* Window/screen detail on front face */}
      <IsoBox cx={sx} cy={sy - 22} w={20} d={2} h={14}
        topColor={`${s.color}44`} leftColor={P.white} rightColor={`${s.colorLt}88`}
        strokeColor="transparent" opacity={0.5} />

      {/* Label */}
      <text x={sx} y={sy + 35} textAnchor="middle" fill={P.white}
        fontSize={11} fontWeight={700} fontFamily='"Inter", sans-serif' opacity={0.9}>
        {s.label}
      </text>
      <text x={sx} y={sy + 47} textAnchor="middle" fill={P.slate}
        fontSize={9} fontFamily='"Inter", sans-serif' opacity={0.7}>
        {s.sublabel}
      </text>
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   CENTRAL HUB — elevated isometric tower
   ═══════════════════════════════════════════════════════ */
function CentralHub() {
  return (
    <g>
      {/* Shadow */}
      <GlowShadow cx={CX} cy={CY + 50} rx={70} ry={25} color={P.teal} />

      {/* Base disc */}
      <Cylinder cx={CX} cy={CY + 10} rx={65} ry={22} h={15}
        topColor={P.dark2} sideColor={P.dark1} bottomColor={P.dark1} />

      {/* Teal ring on base */}
      <ellipse cx={CX} cy={CY + 10} rx={62} ry={20} fill="none" stroke={P.teal} strokeWidth={2} opacity={0.4} />

      {/* Main tower body */}
      <Cylinder cx={CX} cy={CY - 40} rx={30} ry={10} h={45}
        topColor={P.dark3} sideColor={P.dark2} bottomColor={P.dark1} />

      {/* Teal data bands on tower */}
      {[-25, -12, 1].map((yOff, i) => (
        <path key={`band${i}`}
          d={`M ${CX - 29} ${CY + yOff} L ${CX - 29} ${CY + yOff + 6} A 29 9 0 0 0 ${CX + 29} ${CY + yOff + 6} L ${CX + 29} ${CY + yOff}`}
          fill={P.teal} opacity={0.25 + i * 0.08}
        />
      ))}

      {/* Upper drum */}
      <Cylinder cx={CX} cy={CY - 58} rx={20} ry={7} h={14}
        topColor={P.tealLt} sideColor={P.teal} bottomColor={P.tealDk} />

      {/* Gold accent ring */}
      <ellipse cx={CX} cy={CY - 58} rx={18} ry={6} fill="none" stroke={P.gold} strokeWidth={1.5} opacity={0.5} />

      {/* Top beacon */}
      <Cylinder cx={CX} cy={CY - 72} rx={8} ry={3} h={6}
        topColor={P.tealLt} sideColor={P.tealDk} bottomColor={P.teal} />

      {/* Antenna */}
      <line x1={CX} y1={CY - 78} x2={CX} y2={CY - 100} stroke={P.tealLt} strokeWidth={1.5} opacity={0.6} />
      <circle cx={CX} cy={CY - 102} r={3} fill={P.teal} opacity={0.8}>
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
      </circle>

      {/* Hub label */}
      <text x={CX} y={CY - 115} textAnchor="middle" fill={P.white}
        fontSize={14} fontWeight={800} fontFamily='"Inter", sans-serif'>JCP</text>
      <text x={CX} y={CY - 103} textAnchor="middle" fill={P.tealLt}
        fontSize={9} fontWeight={600} fontFamily='"Inter", sans-serif' letterSpacing="0.12em">CORE PLATFORM</text>
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   CONNECTIONS — data flow lines from hub to each station
   ═══════════════════════════════════════════════════════ */
function Connections() {
  return (
    <g>
      {STATIONS.map((s) => {
        const [sx, sy] = isoXY(CX, CY, s.ix, s.iy, 0);
        return (
          <g key={`conn-${s.id}`}>
            <line x1={CX} y1={CY + 10} x2={sx} y2={sy}
              stroke={s.color} strokeWidth={1.2} strokeDasharray="6 4" opacity={0.25} />
            {/* Data pulse dot */}
            <circle r={2.5} fill={s.color} opacity={0.7}>
              <animateMotion
                dur={`${3 + Math.random() * 2}s`}
                repeatCount="indefinite"
                path={`M ${CX} ${CY + 10} L ${sx} ${sy}`}
              />
            </circle>
          </g>
        );
      })}
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   ISOMETRIC GRID FLOOR — subtle perspective grid
   ═══════════════════════════════════════════════════════ */
function IsoFloor() {
  const lines: React.JSX.Element[] = [];
  const range = 250;
  const step = 50;

  for (let i = -range; i <= range; i += step) {
    // Lines along X axis
    const [x1, y1] = isoXY(CX, CY + 60, i, -range, 0);
    const [x2, y2] = isoXY(CX, CY + 60, i, range, 0);
    lines.push(
      <line key={`gx${i}`} x1={x1} y1={y1} x2={x2} y2={y2}
        stroke={P.teal} strokeWidth={0.5} opacity={0.06} />
    );
    // Lines along Y axis
    const [x3, y3] = isoXY(CX, CY + 60, -range, i, 0);
    const [x4, y4] = isoXY(CX, CY + 60, range, i, 0);
    lines.push(
      <line key={`gy${i}`} x1={x3} y1={y3} x2={x4} y2={y4}
        stroke={P.teal} strokeWidth={0.5} opacity={0.06} />
    );
  }

  return <g>{lines}</g>;
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function IsometricCommerceHub() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(800);
  const [activeStation, setActiveStation] = useState<string | null>(null);
  const [clickLocked, setClickLocked] = useState(false);
  const activeRef = useRef(activeStation);
  const lockRef = useRef(clickLocked);

  useEffect(() => { activeRef.current = activeStation; }, [activeStation]);
  useEffect(() => { lockRef.current = clickLocked; }, [clickLocked]);

  const measure = useCallback(() => {
    if (containerRef.current) setContainerWidth(containerRef.current.offsetWidth);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const scale = containerWidth / VW;
  const tooltipW = Math.min(260, containerWidth * 0.65);

  const handleHover = useCallback((id: string | null) => {
    if (!lockRef.current) setActiveStation(id);
  }, []);

  const handleClick = useCallback((id: string) => {
    if (activeRef.current === id && lockRef.current) {
      setActiveStation(null);
      setClickLocked(false);
    } else {
      setActiveStation(id);
      setClickLocked(true);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      onClick={() => { setActiveStation(null); setClickLocked(false); }}
      style={{ position: "relative", width: "100%", maxWidth: 900, margin: "0 auto" }}
    >
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        width="100%"
        height="auto"
        style={{ display: "block" }}
        aria-label="JCP Commerce Platform — 8 commerce channels connected through the central platform hub"
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="hubBgGlow" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor={P.teal} stopOpacity={0.08} />
            <stop offset="40%" stopColor={P.blue} stopOpacity={0.03} />
            <stop offset="100%" stopColor={P.bg} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Background glow */}
        <rect x={0} y={0} width={VW} height={VH} fill="url(#hubBgGlow)" />

        {/* Isometric floor grid */}
        <IsoFloor />

        {/* Connection lines */}
        <Connections />

        {/* Stations — rendered in z-order (back to front) */}
        {[...STATIONS]
          .sort((a, b) => (a.iy + a.ix) - (b.iy + b.ix))
          .map((s) => (
            <Station key={s.id} s={s} highlighted={activeStation === s.id}
              onHover={handleHover} onClick={handleClick} />
          ))}

        {/* Central hub on top */}
        <CentralHub />
      </svg>

      {/* Tooltips */}
      {STATIONS.map((s) => {
        const visible = activeStation === s.id;
        const [sx, sy] = isoXY(CX, CY, s.ix, s.iy, 0);
        const ax = sx * scale;
        const ay = sy * scale;

        let left = ax + 40 * scale;
        let top = ay - 20 * scale;

        // Keep tooltip in bounds
        if (left + tooltipW > containerWidth - 8) {
          left = ax - tooltipW - 40 * scale;
        }
        if (left < 8) left = 8;
        if (top < 8) top = ay + 50 * scale;

        return (
          <div
            key={`tip-${s.id}`}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={() => handleHover(s.id)}
            onMouseLeave={() => handleHover(null)}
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
              background: "rgba(10,10,26,0.95)",
              border: `1.5px solid ${s.color}55`,
              borderRadius: 12,
              padding: "14px 16px",
              boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 20px ${s.color}22`,
              fontFamily: '"Inter", sans-serif',
              backdropFilter: "blur(12px)",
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
                {s.label} — {s.sublabel}
              </div>
              <div style={{
                fontSize: 12,
                lineHeight: 1.5,
                color: "rgba(255,255,255,0.6)",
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
