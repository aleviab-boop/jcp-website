/**
 * SolutionsHubGraphic — JioCommerce.io Isometric Style (Refined v2)
 *
 * Fixes from v1:
 * - Labels positioned well below station blocks with white pill backgrounds
 * - JCP text on a clear white circle above tower body
 * - Stations spread wider to avoid crowding
 * - Fewer floating cubes for cleaner composition
 * - Taller viewport to prevent bottom cutoff
 */

import { useEffect, useRef, useState } from "react";

/* ─── Brand palette ─── */
const B = {
  blue:    "#0057FF",
  blueDk:  "#0041CC",
  blueLt:  "#3B82F6",
  cyan:    "#00C6FF",
  cyanDk:  "#0099CC",
  gold:    "#F5A920",
  goldDk:  "#D4870A",
  goldLt:  "#FBBF24",
  lavender:"#A5B4FC",
  lavDk:   "#6366F1",
  lavLt:   "#C7D2FE",
  white:   "#FFFFFF",
  offWhite:"#F0F4FF",
  black:   "#0A0A1A",
  teal:    "#00C6A0",
  tealDk:  "#009977",
  tealLt:  "#67E8F9",
  gray:    "#64748B",
};

/* ─── SVG viewport (wider & taller to avoid crowding) ─── */
const VW = 1000;
const VH = 780;
const CX = VW / 2;   // 500
const CY = 310;       // tower center — upper third

/* ─── Isometric helpers ─── */
function isoTop(cx: number, cy: number, w: number, h: number) {
  return `${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h} ${cx - w},${cy}`;
}
function isoLeft(cx: number, cy: number, w: number, h: number, depth: number) {
  return `${cx - w},${cy} ${cx},${cy + h} ${cx},${cy + h + depth} ${cx - w},${cy + depth}`;
}
function isoRight(cx: number, cy: number, w: number, h: number, depth: number) {
  return `${cx},${cy + h} ${cx + w},${cy} ${cx + w},${cy + depth} ${cx},${cy + h + depth}`;
}

/* ─── IsoBox ─── */
function IsoBox({
  cx, cy, w, h, depth, topFill, leftFill, rightFill,
  stroke = B.black, strokeWidth = 1.5, opacity = 1,
}: {
  cx: number; cy: number; w: number; h: number; depth: number;
  topFill: string; leftFill: string; rightFill: string;
  stroke?: string; strokeWidth?: number; opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <polygon points={isoLeft(cx, cy, w, h, depth)}  fill={leftFill}  stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={isoRight(cx, cy, w, h, depth)} fill={rightFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={isoTop(cx, cy, w, h)}           fill={topFill}   stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </g>
  );
}

/* ─── Floating cube with gentle bob ─── */
function FloatingCube({ cx, cy, size, topFill, leftFill, rightFill, delay = 0 }: {
  cx: number; cy: number; size: number;
  topFill: string; leftFill: string; rightFill: string;
  delay?: number;
}) {
  return (
    <g>
      <animateTransform
        attributeName="transform" type="translate"
        values="0,0; 0,-5; 0,0"
        dur="4s" begin={`${delay}s`} repeatCount="indefinite" additive="sum"
      />
      <IsoBox cx={cx} cy={cy} w={size} h={size * 0.5} depth={size * 0.7}
        topFill={topFill} leftFill={leftFill} rightFill={rightFill} strokeWidth={1.2} />
    </g>
  );
}

/* ─── Central Tower ─── */
function CentralTower() {
  const tx = CX;
  const platformY = CY + 70;
  const baseRx = 100;
  const baseRy = 32;
  const towerTop = CY - 100;
  const towerBot = platformY - 8;
  const towerH = towerBot - towerTop;
  const halfW = 20;

  return (
    <g>
      {/* Platform base — outer dark ring */}
      <ellipse cx={tx} cy={platformY} rx={baseRx + 6} ry={baseRy + 3}
        fill={B.blueDk} stroke={B.black} strokeWidth={1.5} />
      {/* Platform base — inner white */}
      <ellipse cx={tx} cy={platformY} rx={baseRx} ry={baseRy}
        fill={B.white} stroke={B.black} strokeWidth={1.5} />
      {/* Platform base — inner accent ring */}
      <ellipse cx={tx} cy={platformY} rx={baseRx - 18} ry={baseRy - 6}
        fill={B.offWhite} stroke={B.black} strokeWidth={0.8} />

      {/* Small cubes orbiting the platform */}
      {[
        { a: -0.4, top: B.blue,    l: B.blueDk,  r: B.blueLt },
        { a:  0.4, top: B.white,   l: "#DDE4FF",  r: B.offWhite },
        { a:  1.0, top: B.gold,    l: B.goldDk,  r: B.goldLt },
        { a:  1.8, top: B.lavender,l: B.lavDk,   r: B.lavLt },
        { a:  2.5, top: B.cyan,    l: B.cyanDk,  r: B.tealLt },
        { a:  3.2, top: B.white,   l: "#DDE4FF",  r: B.offWhite },
      ].map((m, i) => {
        const r = baseRx - 28;
        const px = tx + r * Math.cos(m.a);
        const py = platformY + (baseRy - 8) * Math.sin(m.a) - 6;
        return (
          <IsoBox key={i} cx={px} cy={py} w={12} h={6} depth={8}
            topFill={m.top} leftFill={m.l} rightFill={m.r} strokeWidth={0.8} />
        );
      })}

      {/* Tower body — left face */}
      <polygon
        points={`${tx - halfW},${towerBot} ${tx - halfW},${towerTop} ${tx},${towerTop - 8} ${tx},${towerBot + 8}`}
        fill={B.lavender} stroke={B.black} strokeWidth={1.5}
      />
      {/* Tower body — right face */}
      <polygon
        points={`${tx + halfW},${towerBot} ${tx + halfW},${towerTop} ${tx},${towerTop - 8} ${tx},${towerBot + 8}`}
        fill={B.lavLt} stroke={B.black} strokeWidth={1.5}
      />

      {/* Teal vertical stripe */}
      <rect x={tx - 5} y={towerTop} width={10} height={towerH} fill={B.teal} stroke={B.black} strokeWidth={0.8} />

      {/* Gold horizontal bands */}
      {[0.2, 0.45, 0.7].map((t, i) => (
        <rect key={i} x={tx - halfW} y={towerTop + towerH * t} width={halfW * 2} height={6}
          fill={B.gold} stroke={B.black} strokeWidth={0.6} />
      ))}

      {/* Tower top cap */}
      <ellipse cx={tx} cy={towerTop - 8} rx={halfW} ry={8}
        fill={B.black} stroke={B.black} strokeWidth={1} />
      <ellipse cx={tx} cy={towerTop - 12} rx={halfW} ry={8}
        fill={B.lavDk} stroke={B.black} strokeWidth={1.5} />

      {/* Antenna */}
      <line x1={tx} y1={towerTop - 12} x2={tx} y2={towerTop - 60}
        stroke={B.black} strokeWidth={1.5} />
      <circle cx={tx} cy={towerTop - 60} r={4} fill={B.teal} stroke={B.black} strokeWidth={1} />

      {/* JCP label — white circle on tower face */}
      <circle cx={tx} cy={CY + 10} r={22} fill={B.white} stroke={B.blue} strokeWidth={2} />
      <text x={tx} y={CY + 16} textAnchor="middle" fill={B.blue}
        fontSize={16} fontWeight={800} fontFamily='"Inter",sans-serif'>
        JCP
      </text>
    </g>
  );
}

/* ─── Station: Play/Media (D2C) ─── */
function StationPlay({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <IsoBox cx={cx} cy={cy} w={60} h={30} depth={16}
        topFill={B.white} leftFill={B.blue} rightFill={B.lavLt} />
      {/* Gold accent strip */}
      <polygon points={isoLeft(cx, cy, 60, 30, 6)} fill={B.gold} stroke={B.black} strokeWidth={0.8} />
      {/* Play triangle */}
      <polygon points={`${cx - 12},${cy - 12} ${cx - 12},${cy + 2} ${cx + 12},${cy - 5}`}
        fill={B.gold} stroke={B.black} strokeWidth={1} />
      {/* Connector cube */}
      <IsoBox cx={cx + 68} cy={cy + 24} w={10} h={5} depth={7}
        topFill={B.gold} leftFill={B.goldDk} rightFill={B.goldLt} strokeWidth={0.8} />
    </g>
  );
}

/* ─── Station: Chart/Analytics ─── */
function StationChart({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <IsoBox cx={cx} cy={cy} w={60} h={30} depth={16}
        topFill={B.offWhite} leftFill={B.lavender} rightFill={B.lavLt} />
      {/* Bar chart */}
      {[
        { dx: -14, h: 16, fill: B.gold },
        { dx: 0,   h: 24, fill: B.teal },
        { dx: 14,  h: 12, fill: B.blue },
      ].map((bar, i) => (
        <rect key={i} x={cx + bar.dx - 4} y={cy - bar.h / 2 - 4} width={8} height={bar.h}
          fill={bar.fill} stroke={B.black} strokeWidth={0.6} rx={1} />
      ))}
      {/* Connector cube */}
      <IsoBox cx={cx - 68} cy={cy + 24} w={10} h={5} depth={7}
        topFill={B.blue} leftFill={B.blueDk} rightFill={B.blueLt} strokeWidth={0.8} />
    </g>
  );
}

/* ─── Station: Target/Marketplace ─── */
function StationTarget({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <IsoBox cx={cx} cy={cy} w={55} h={28} depth={14}
        topFill={B.white} leftFill={B.teal} rightFill={B.tealLt} />
      {/* Ellipse on top */}
      <ellipse cx={cx} cy={cy - 3} rx={18} ry={8} fill={B.lavender} stroke={B.black} strokeWidth={1} />
      <ellipse cx={cx} cy={cy - 3} rx={10} ry={4.5} fill={B.lavDk} stroke={B.black} strokeWidth={0.8} />
      {/* Connector cube */}
      <IsoBox cx={cx + 8} cy={cy - 40} w={10} h={5} depth={7}
        topFill={B.teal} leftFill={B.tealDk} rightFill="#34D399" strokeWidth={0.8} />
    </g>
  );
}

/* ─── Curved connection line ─── */
function CurvedLine({ x1, y1, x2, y2, cpx, cpy, color, delay = 0 }: {
  x1: number; y1: number; x2: number; y2: number;
  cpx: number; cpy: number; color: string; delay?: number;
}) {
  const pathD = `M${x1},${y1} Q${cpx},${cpy} ${x2},${y2}`;
  const id = `iso-p-${Math.round(x2)}-${Math.round(y2)}`;
  return (
    <g>
      <path d={pathD} fill="none" stroke={B.black} strokeWidth={1.5} strokeLinecap="round" />
      <circle cx={cpx} cy={cpy} r={4} fill={color} stroke={B.black} strokeWidth={1} />
      <circle r={3} fill={color}>
        <animateMotion dur="4s" repeatCount="indefinite" begin={`${delay}s`}>
          <mpath xlinkHref={`#${id}`} />
        </animateMotion>
      </circle>
      <path id={id} d={pathD} fill="none" stroke="none" />
    </g>
  );
}

/* ─── Label with white pill background ─── */
function StationLabel({ cx, cy, label, color }: {
  cx: number; cy: number; label: string; color: string;
}) {
  const w = label.length * 7.5 + 24;
  return (
    <g>
      <rect x={cx - w / 2} y={cy - 12} width={w} height={24} rx={12}
        fill={B.white} stroke={color} strokeWidth={1.2} />
      <text x={cx} y={cy + 4} textAnchor="middle"
        fill={color} fontSize={12} fontWeight={700}
        fontFamily='"Inter",sans-serif'>
        {label}
      </text>
    </g>
  );
}

/* ─── Main component ─── */
export function SolutionsHubGraphic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [, setScale] = useState(1);

  useEffect(() => {
    const obs = new ResizeObserver(entries => {
      for (const e of entries) setScale(e.contentRect.width / VW);
    });
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  // Station positions — spread wide
  const sLeft   = { cx: 160,  cy: CY + 120 };
  const sRight  = { cx: 840,  cy: CY + 100 };
  const sBottom = { cx: CX,   cy: CY + 280 };

  // Connection points from platform ring
  const platY = CY + 70;
  const cLeft   = { x: CX - 90, y: platY + 15 };
  const cRight  = { x: CX + 90, y: platY + 15 };
  const cBottom = { x: CX,      y: platY + 30 };

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        maxWidth: 920,
        margin: "0 auto",
        aspectRatio: `${VW} / ${VH}`,
        position: "relative",
        userSelect: "none",
      }}
    >
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Background glow ellipse */}
        <ellipse cx={CX} cy={CY + 80} rx={400} ry={240}
          fill="rgba(0,87,255,0.035)" />

        {/* Floating cubes — fewer, well-spaced */}
        <FloatingCube cx={100} cy={110} size={28}
          topFill={B.lavender} leftFill={B.lavDk} rightFill={B.lavLt} delay={0} />
        <FloatingCube cx={880} cy={90} size={24}
          topFill={B.offWhite} leftFill={B.lavLt} rightFill={B.white} delay={1} />
        <FloatingCube cx={920} cy={150} size={18}
          topFill={B.teal} leftFill={B.tealDk} rightFill={B.tealLt} delay={1.8} />
        <FloatingCube cx={60} cy={380} size={16}
          topFill={B.gold} leftFill={B.goldDk} rightFill={B.goldLt} delay={2.5} />

        {/* Connection lines (behind everything) */}
        <CurvedLine
          x1={cLeft.x} y1={cLeft.y}
          x2={sLeft.cx + 60} y2={sLeft.cy + 20}
          cpx={CX - 180} cpy={CY + 150}
          color={B.gold} delay={0}
        />
        <CurvedLine
          x1={cRight.x} y1={cRight.y}
          x2={sRight.cx - 60} y2={sRight.cy + 20}
          cpx={CX + 180} cpy={CY + 130}
          color={B.blue} delay={1.3}
        />
        <CurvedLine
          x1={cBottom.x} y1={cBottom.y}
          x2={sBottom.cx} y2={sBottom.cy - 28}
          cpx={CX + 40} cpy={CY + 190}
          color={B.teal} delay={0.7}
        />

        {/* Central Tower */}
        <CentralTower />

        {/* Station blocks */}
        <StationPlay  cx={sLeft.cx}   cy={sLeft.cy} />
        <StationChart cx={sRight.cx}  cy={sRight.cy} />
        <StationTarget cx={sBottom.cx} cy={sBottom.cy} />

        {/* Labels — positioned well below each station with white pill bg */}
        <StationLabel cx={sLeft.cx}   cy={sLeft.cy + 60}   label="D2C & Brand Commerce" color={B.blue} />
        <StationLabel cx={sRight.cx}  cy={sRight.cy + 58}  label="Analytics & Insights"  color={B.teal} />
        <StationLabel cx={sBottom.cx} cy={sBottom.cy + 54}  label="Marketplace & B2B"     color={B.lavDk} />
      </svg>
    </div>
  );
}
