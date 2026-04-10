/**
 * SolutionsHubGraphic — JioCommerce.io Isometric Style
 *
 * Matches the reference illustration:
 * - Central tall tower with cylindrical platform base
 * - 3 orbiting "station" blocks connected by curved lines with dot nodes
 * - Small floating cubes scattered around
 * - JioCommerce brand palette: #0057FF blue, #00C6FF cyan, #F5A920 gold, lavender, white
 * - Black outlines, flat isometric style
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
  lavender:"#A5B4FC",
  lavDk:   "#6366F1",
  lavLt:   "#C7D2FE",
  white:   "#FFFFFF",
  offWhite:"#F0F4FF",
  black:   "#0A0A1A",
  teal:    "#00C6A0",
  tealDk:  "#009977",
};

/* ─── SVG viewport ─── */
const VW = 960;
const VH = 720;
const CX = VW / 2;   // 480
const CY = VH / 2 - 30; // 330 — slightly above center to give tower room

/* ─── Isometric helpers ─── */
// Standard isometric: x-axis goes right-down, y-axis goes left-down, z-axis goes up
// We use a simplified flat isometric for the SVG

/** Draw an isometric box top face (diamond) */
function isoTop(cx: number, cy: number, w: number, h: number) {
  // w = half-width in iso units, h = half-height in iso units
  return `${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h} ${cx - w},${cy}`;
}

/** Draw an isometric box left face */
function isoLeft(cx: number, cy: number, w: number, h: number, depth: number) {
  const topBL = `${cx - w},${cy}`;
  const topBR = `${cx},${cy + h}`;
  const botBR = `${cx},${cy + h + depth}`;
  const botBL = `${cx - w},${cy + depth}`;
  return `${topBL} ${topBR} ${botBR} ${botBL}`;
}

/** Draw an isometric box right face */
function isoRight(cx: number, cy: number, w: number, h: number, depth: number) {
  const topBL = `${cx},${cy + h}`;
  const topBR = `${cx + w},${cy}`;
  const botBR = `${cx + w},${cy + depth}`;
  const botBL = `${cx},${cy + h + depth}`;
  return `${topBL} ${topBR} ${botBR} ${botBL}`;
}

/* ─── IsoBox component ─── */
function IsoBox({
  cx, cy, w, h, depth,
  topFill, leftFill, rightFill,
  stroke = B.black, strokeWidth = 1.5,
  opacity = 1,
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

/* ─── Small floating cube ─── */
function FloatingCube({ cx, cy, size, topFill, leftFill, rightFill, delay = 0 }: {
  cx: number; cy: number; size: number;
  topFill: string; leftFill: string; rightFill: string;
  delay?: number;
}) {
  const w = size; const h = size * 0.5; const d = size * 0.8;
  return (
    <g>
      <animateTransform
        attributeName="transform" type="translate"
        values={`0,0; 0,-6; 0,0`}
        dur="3.5s" begin={`${delay}s`} repeatCount="indefinite"
        additive="sum"
      />
      <IsoBox cx={cx} cy={cy} w={w} h={h} depth={d} topFill={topFill} leftFill={leftFill} rightFill={rightFill} strokeWidth={1.2} />
    </g>
  );
}

/* ─── Central Tower ─── */
function CentralTower({ cx, cy }: { cx: number; cy: number }) {
  // Elliptical platform base
  const baseRx = 110; const baseRy = 36;
  const baseY = cy + 60;

  // Tower cylinder segments (stacked rings going up)
  const towerX = cx;
  const towerBaseY = baseY - 10;
  const towerH = 180;

  return (
    <g>
      {/* Platform base — outer dark ring */}
      <ellipse cx={cx} cy={baseY} rx={baseRx + 8} ry={baseRy + 4} fill={B.blueDk} stroke={B.black} strokeWidth={1.5} />
      {/* Platform base — inner white ring */}
      <ellipse cx={cx} cy={baseY} rx={baseRx} ry={baseRy} fill={B.white} stroke={B.black} strokeWidth={1.5} />
      {/* Platform base — inner teal ring */}
      <ellipse cx={cx} cy={baseY} rx={baseRx - 20} ry={baseRy - 7} fill={B.offWhite} stroke={B.black} strokeWidth={1} />

      {/* Small connector dots on platform ring */}
      {[0.15, 0.5, 0.85].map((t, i) => {
        const angle = t * Math.PI * 2;
        const ex = cx + (baseRx - 4) * Math.cos(angle);
        const ey = baseY + (baseRy - 2) * Math.sin(angle);
        return <circle key={i} cx={ex} cy={ey} r={5} fill={B.gold} stroke={B.black} strokeWidth={1} />;
      })}

      {/* Small isometric cubes orbiting the platform */}
      {[
        { angle: -0.3, color: B.blue,    lc: B.blueDk,  rc: B.blueLt  },
        { angle:  0.3, color: B.white,   lc: "#E0E8FF",  rc: B.offWhite },
        { angle:  0.9, color: B.gold,    lc: B.goldDk,  rc: "#FBBF24"  },
        { angle:  1.5, color: B.white,   lc: "#E0E8FF",  rc: B.offWhite },
        { angle:  2.1, color: B.lavender,lc: B.lavDk,   rc: B.lavLt   },
        { angle:  2.7, color: B.cyan,    lc: B.cyanDk,  rc: "#67E8F9"  },
      ].map((m, i) => {
        const r = baseRx - 30;
        const px = cx + r * Math.cos(m.angle);
        const py = baseY + (baseRy - 10) * Math.sin(m.angle) - 8;
        return (
          <IsoBox key={i} cx={px} cy={py} w={14} h={7} depth={10}
            topFill={m.color} leftFill={m.lc} rightFill={m.rc} strokeWidth={1} />
        );
      })}

      {/* Tower body — right face */}
      <polygon
        points={`${towerX + 22},${towerBaseY} ${towerX + 22},${towerBaseY - towerH} ${towerX},${towerBaseY - towerH - 10} ${towerX},${towerBaseY + 10}`}
        fill={B.lavLt} stroke={B.black} strokeWidth={1.5}
      />
      {/* Tower body — left face */}
      <polygon
        points={`${towerX - 22},${towerBaseY} ${towerX - 22},${towerBaseY - towerH} ${towerX},${towerBaseY - towerH - 10} ${towerX},${towerBaseY + 10}`}
        fill={B.lavender} stroke={B.black} strokeWidth={1.5}
      />

      {/* Tower vertical stripe — teal */}
      <rect x={towerX - 6} y={towerBaseY - towerH} width={12} height={towerH + 10} fill={B.teal} stroke={B.black} strokeWidth={1} />

      {/* Tower horizontal bands (gold) */}
      {[0.25, 0.5, 0.75].map((t, i) => (
        <rect key={i} x={towerX - 22} y={towerBaseY - towerH * t} width={44} height={8} fill={B.gold} stroke={B.black} strokeWidth={0.8} />
      ))}

      {/* Tower top cap — cylinder */}
      <ellipse cx={towerX} cy={towerBaseY - towerH - 10} rx={22} ry={9} fill={B.black} stroke={B.black} strokeWidth={1} />
      <ellipse cx={towerX} cy={towerBaseY - towerH - 14} rx={22} ry={9} fill={B.lavDk} stroke={B.black} strokeWidth={1.5} />

      {/* Antenna */}
      <line x1={towerX} y1={towerBaseY - towerH - 14} x2={towerX} y2={towerBaseY - towerH - 80} stroke={B.black} strokeWidth={2} />
      <circle cx={towerX} cy={towerBaseY - towerH - 80} r={4} fill={B.teal} stroke={B.black} strokeWidth={1} />

      {/* "JCP" label on tower */}
      <text x={towerX} y={towerBaseY - towerH * 0.5} textAnchor="middle" fill={B.black}
        fontSize={13} fontWeight={800} fontFamily='"Inter","JioType",sans-serif' opacity={0.6}>JCP</text>
    </g>
  );
}

/* ─── Station Block: Play/Media (left) ─── */
function StationPlay({ cx, cy }: { cx: number; cy: number }) {
  const bw = 70; const bh = 35; const bd = 20;
  return (
    <g>
      {/* Main platform box */}
      <IsoBox cx={cx} cy={cy} w={bw} h={bh} depth={bd} topFill={B.white} leftFill={B.blue} rightFill={B.lavLt} />
      {/* Gold accent strip on left face bottom */}
      <polygon points={isoLeft(cx, cy, bw, bh, 8)} fill={B.gold} stroke={B.black} strokeWidth={1} />
      {/* Play triangle on top face */}
      <polygon
        points={`${cx - 14},${cy - 14} ${cx - 14},${cy + 2} ${cx + 14},${cy - 6}`}
        fill={B.gold} stroke={B.black} strokeWidth={1}
      />
      {/* Small connector cube */}
      <IsoBox cx={cx + bw + 12} cy={cy + bh - 4} w={12} h={6} depth={9} topFill={B.gold} leftFill={B.goldDk} rightFill="#FBBF24" strokeWidth={1} />
    </g>
  );
}

/* ─── Station Block: Analytics/Chart (right) ─── */
function StationChart({ cx, cy }: { cx: number; cy: number }) {
  const bw = 70; const bh = 35; const bd = 20;
  // Bar chart on top face (isometric projection)
  const bars = [
    { h: 18, fill: B.gold },
    { h: 28, fill: B.teal },
    { h: 14, fill: B.blue },
  ];
  return (
    <g>
      <IsoBox cx={cx} cy={cy} w={bw} h={bh} depth={bd} topFill={B.offWhite} leftFill={B.lavender} rightFill={B.lavLt} />
      {/* Bars on top face — simplified as vertical rects */}
      {bars.map((bar, i) => {
        const bx = cx - 18 + i * 18;
        const by = cy - bar.h / 2;
        return (
          <g key={i}>
            <rect x={bx - 5} y={by - bar.h / 2} width={10} height={bar.h} fill={bar.fill} stroke={B.black} strokeWidth={0.8} rx={1} />
          </g>
        );
      })}
      {/* Small connector cube */}
      <IsoBox cx={cx - bw - 12} cy={cy + bh - 4} w={12} h={6} depth={9} topFill={B.blue} leftFill={B.blueDk} rightFill={B.blueLt} strokeWidth={1} />
    </g>
  );
}

/* ─── Station Block: Circle/Target (bottom) ─── */
function StationTarget({ cx, cy }: { cx: number; cy: number }) {
  const bw = 65; const bh = 32; const bd = 18;
  return (
    <g>
      <IsoBox cx={cx} cy={cy} w={bw} h={bh} depth={bd} topFill={B.white} leftFill={B.teal} rightFill="#67E8F9" />
      {/* Circle on top face */}
      <ellipse cx={cx} cy={cy - 4} rx={22} ry={10} fill={B.lavender} stroke={B.black} strokeWidth={1.2} />
      <ellipse cx={cx} cy={cy - 4} rx={12} ry={5.5} fill={B.lavDk} stroke={B.black} strokeWidth={1} />
      {/* Small connector cube */}
      <IsoBox cx={cx + 8} cy={cy - bh - 14} w={12} h={6} depth={9} topFill={B.teal} leftFill={B.tealDk} rightFill="#34D399" strokeWidth={1} />
    </g>
  );
}

/* ─── Curved connection line with dot node ─── */
function CurvedLine({ x1, y1, x2, y2, cpx, cpy, color, delay = 0 }: {
  x1: number; y1: number; x2: number; y2: number;
  cpx: number; cpy: number; color: string; delay?: number;
}) {
  const pathD = `M${x1},${y1} Q${cpx},${cpy} ${x2},${y2}`;
  const id = `iso-path-${Math.round(x2)}-${Math.round(y2)}`;
  return (
    <g>
      <path d={pathD} fill="none" stroke={B.black} strokeWidth={1.5} strokeLinecap="round" />
      {/* Dot node at midpoint */}
      <circle cx={cpx} cy={cpy} r={4} fill={color} stroke={B.black} strokeWidth={1} />
      {/* Animated traveling dot */}
      <circle r={3.5} fill={color}>
        <animateMotion dur="4s" repeatCount="indefinite" begin={`${delay}s`}>
          <mpath xlinkHref={`#${id}`} />
        </animateMotion>
      </circle>
      <path id={id} d={pathD} fill="none" stroke="none" />
    </g>
  );
}

/* ─── Main exported component ─── */
export function SolutionsHubGraphic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const obs = new ResizeObserver(entries => {
      for (const e of entries) {
        setScale(e.contentRect.width / VW);
      }
    });
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  // Station positions
  const stationLeft   = { cx: CX - 280, cy: CY + 80 };
  const stationRight  = { cx: CX + 280, cy: CY + 60 };
  const stationBottom = { cx: CX,       cy: CY + 240 };

  // Tower base connection points
  const towerBaseY = CY + 60 + 10; // matches CentralTower baseY + 10
  const connLeft   = { x: CX - 100, y: towerBaseY + 10 };
  const connRight  = { x: CX + 100, y: towerBaseY + 10 };
  const connBottom = { x: CX,       y: towerBaseY + 30 };

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        maxWidth: 900,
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
        {/* ── Background ellipse glow (like the cream oval in reference) ── */}
        <ellipse cx={CX} cy={CY + 80} rx={380} ry={200}
          fill="rgba(0,87,255,0.04)" />

        {/* ── Floating cubes (corners) ── */}
        {/* Top-left */}
        <FloatingCube cx={120} cy={120} size={32} topFill={B.lavender} leftFill={B.lavDk} rightFill={B.lavLt} delay={0} />
        {/* Top-right large */}
        <FloatingCube cx={800} cy={100} size={38} topFill={B.offWhite} leftFill="#C7D2FE" rightFill={B.white} delay={0.8} />
        {/* Top-right small */}
        <FloatingCube cx={860} cy={160} size={24} topFill={B.teal} leftFill={B.tealDk} rightFill="#67E8F9" delay={1.5} />
        {/* Far left */}
        <FloatingCube cx={60} cy={320} size={20} topFill={B.gold} leftFill={B.goldDk} rightFill="#FBBF24" delay={2.1} />
        {/* Far right */}
        <FloatingCube cx={900} cy={380} size={26} topFill={B.blue} leftFill={B.blueDk} rightFill={B.blueLt} delay={0.4} />

        {/* ── Connection lines (drawn BEFORE stations so stations appear on top) ── */}
        {/* Left station connection */}
        <CurvedLine
          x1={connLeft.x} y1={connLeft.y}
          x2={stationLeft.cx + 70} y2={stationLeft.cy + 20}
          cpx={CX - 190} cpy={CY + 130}
          color={B.gold} delay={0}
        />
        {/* Right station connection */}
        <CurvedLine
          x1={connRight.x} y1={connRight.y}
          x2={stationRight.cx - 70} y2={stationRight.cy + 20}
          cpx={CX + 190} cpy={CY + 110}
          color={B.blue} delay={1.2}
        />
        {/* Bottom station connection */}
        <CurvedLine
          x1={connBottom.x} y1={connBottom.y}
          x2={stationBottom.cx} y2={stationBottom.cy - 32}
          cpx={CX + 30} cpy={CY + 160}
          color={B.teal} delay={0.6}
        />

        {/* ── Central Tower ── */}
        <CentralTower cx={CX} cy={CY} />

        {/* ── Station blocks ── */}
        <StationPlay  cx={stationLeft.cx}   cy={stationLeft.cy} />
        <StationChart cx={stationRight.cx}  cy={stationRight.cy} />
        <StationTarget cx={stationBottom.cx} cy={stationBottom.cy} />

        {/* ── Labels under each station ── */}
        {[
          { cx: stationLeft.cx,   cy: stationLeft.cy   + 48, label: "D2C & Brand Commerce",  color: B.blue },
          { cx: stationRight.cx,  cy: stationRight.cy  + 46, label: "Analytics & Insights",  color: B.teal },
          { cx: stationBottom.cx, cy: stationBottom.cy + 44, label: "Marketplace & B2B",      color: B.lavDk },
        ].map((l, i) => (
          <text key={i} x={l.cx} y={l.cy} textAnchor="middle"
            fill={l.color} fontSize={13} fontWeight={700}
            fontFamily='"Inter","JioType",sans-serif'>
            {l.label}
          </text>
        ))}
      </svg>
    </div>
  );
}
