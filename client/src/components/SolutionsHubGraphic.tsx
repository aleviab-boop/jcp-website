/**
 * SolutionsHubGraphic — JioCommerce.io Isometric Style (v4 — Fixed Tooltips)
 *
 * Interactive tooltips on each station block:
 * - Hover (desktop) shows a description popover
 * - Click/tap (mobile) toggles a locked popover
 * - Smooth fade-in animation
 * - Pure HTML overlay hit areas — no SVG event propagation issues
 */

import { useCallback, useEffect, useRef, useState } from "react";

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

/* ─── Station data with descriptions ─── */
const STATIONS = [
  {
    id: "d2c",
    label: "D2C & Brand Commerce",
    description: "Launch and scale your direct-to-consumer brand with a fully customisable storefront, native checkout, and built-in marketing tools — all powered by JCP.",
    color: B.blue,
    position: { cx: 160, cy: 430 },
    labelOffset: 60,
    tooltipSide: "right" as const,
  },
  {
    id: "analytics",
    label: "Analytics & Insights",
    description: "Real-time dashboards, cohort analysis, and AI-driven forecasting to help you understand customer behaviour and optimise every funnel stage.",
    color: B.teal,
    position: { cx: 840, cy: 410 },
    labelOffset: 58,
    tooltipSide: "left" as const,
  },
  {
    id: "marketplace",
    label: "Marketplace & B2B",
    description: "Multi-vendor marketplace engine with seller onboarding, commission management, bulk ordering, and B2B pricing tiers — ready for enterprise scale.",
    color: B.lavDk,
    position: { cx: 500, cy: 590 },
    labelOffset: 54,
    tooltipSide: "top" as const,
  },
] as const;

/* ─── SVG viewport ─── */
const VW = 1000;
const VH = 780;
const CX = VW / 2;
const CY = 310;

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
      <ellipse cx={tx} cy={platformY} rx={baseRx + 6} ry={baseRy + 3}
        fill={B.blueDk} stroke={B.black} strokeWidth={1.5} />
      <ellipse cx={tx} cy={platformY} rx={baseRx} ry={baseRy}
        fill={B.white} stroke={B.black} strokeWidth={1.5} />
      <ellipse cx={tx} cy={platformY} rx={baseRx - 18} ry={baseRy - 6}
        fill={B.offWhite} stroke={B.black} strokeWidth={0.8} />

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

      <polygon
        points={`${tx - halfW},${towerBot} ${tx - halfW},${towerTop} ${tx},${towerTop - 8} ${tx},${towerBot + 8}`}
        fill={B.lavender} stroke={B.black} strokeWidth={1.5}
      />
      <polygon
        points={`${tx + halfW},${towerBot} ${tx + halfW},${towerTop} ${tx},${towerTop - 8} ${tx},${towerBot + 8}`}
        fill={B.lavLt} stroke={B.black} strokeWidth={1.5}
      />

      <rect x={tx - 5} y={towerTop} width={10} height={towerH} fill={B.teal} stroke={B.black} strokeWidth={0.8} />

      {[0.2, 0.45, 0.7].map((t, i) => (
        <rect key={i} x={tx - halfW} y={towerTop + towerH * t} width={halfW * 2} height={6}
          fill={B.gold} stroke={B.black} strokeWidth={0.6} />
      ))}

      <ellipse cx={tx} cy={towerTop - 8} rx={halfW} ry={8}
        fill={B.black} stroke={B.black} strokeWidth={1} />
      <ellipse cx={tx} cy={towerTop - 12} rx={halfW} ry={8}
        fill={B.lavDk} stroke={B.black} strokeWidth={1.5} />

      <line x1={tx} y1={towerTop - 12} x2={tx} y2={towerTop - 60}
        stroke={B.black} strokeWidth={1.5} />
      <circle cx={tx} cy={towerTop - 60} r={4} fill={B.teal} stroke={B.black} strokeWidth={1} />

      <circle cx={tx} cy={CY + 10} r={22} fill={B.white} stroke={B.blue} strokeWidth={2} />
      <text x={tx} y={CY + 16} textAnchor="middle" fill={B.blue}
        fontSize={16} fontWeight={800} fontFamily='"Inter",sans-serif'>
        JCP
      </text>
    </g>
  );
}

/* ─── Station: Play/Media (D2C) ─── */
function StationPlay({ cx, cy, highlighted }: { cx: number; cy: number; highlighted: boolean }) {
  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 12px ${B.blue})` : "none", transition: "filter 0.3s" }}>
      <IsoBox cx={cx} cy={cy} w={60} h={30} depth={16}
        topFill={B.white} leftFill={B.blue} rightFill={B.lavLt} />
      <polygon points={isoLeft(cx, cy, 60, 30, 6)} fill={B.gold} stroke={B.black} strokeWidth={0.8} />
      <polygon points={`${cx - 12},${cy - 12} ${cx - 12},${cy + 2} ${cx + 12},${cy - 5}`}
        fill={B.gold} stroke={B.black} strokeWidth={1} />
      <IsoBox cx={cx + 68} cy={cy + 24} w={10} h={5} depth={7}
        topFill={B.gold} leftFill={B.goldDk} rightFill={B.goldLt} strokeWidth={0.8} />
    </g>
  );
}

/* ─── Station: Chart/Analytics ─── */
function StationChart({ cx, cy, highlighted }: { cx: number; cy: number; highlighted: boolean }) {
  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 12px ${B.teal})` : "none", transition: "filter 0.3s" }}>
      <IsoBox cx={cx} cy={cy} w={60} h={30} depth={16}
        topFill={B.offWhite} leftFill={B.lavender} rightFill={B.lavLt} />
      {[
        { dx: -14, h: 16, fill: B.gold },
        { dx: 0,   h: 24, fill: B.teal },
        { dx: 14,  h: 12, fill: B.blue },
      ].map((bar, i) => (
        <rect key={i} x={cx + bar.dx - 4} y={cy - bar.h / 2 - 4} width={8} height={bar.h}
          fill={bar.fill} stroke={B.black} strokeWidth={0.6} rx={1} />
      ))}
      <IsoBox cx={cx - 68} cy={cy + 24} w={10} h={5} depth={7}
        topFill={B.blue} leftFill={B.blueDk} rightFill={B.blueLt} strokeWidth={0.8} />
    </g>
  );
}

/* ─── Station: Target/Marketplace ─── */
function StationTarget({ cx, cy, highlighted }: { cx: number; cy: number; highlighted: boolean }) {
  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 12px ${B.lavDk})` : "none", transition: "filter 0.3s" }}>
      <IsoBox cx={cx} cy={cy} w={55} h={28} depth={14}
        topFill={B.white} leftFill={B.teal} rightFill={B.tealLt} />
      <ellipse cx={cx} cy={cy - 3} rx={18} ry={8} fill={B.lavender} stroke={B.black} strokeWidth={1} />
      <ellipse cx={cx} cy={cy - 3} rx={10} ry={4.5} fill={B.lavDk} stroke={B.black} strokeWidth={0.8} />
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

/* ─── Main component ─── */
export function SolutionsHubGraphic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStation, setActiveStation] = useState<string | null>(null);
  const [clickLocked, setClickLocked] = useState(false);
  const [containerWidth, setContainerWidth] = useState(920);

  // Track container width for tooltip positioning
  useEffect(() => {
    const obs = new ResizeObserver(entries => {
      for (const e of entries) setContainerWidth(e.contentRect.width);
    });
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  // Use refs to avoid stale closures
  const clickLockedRef = useRef(false);
  const activeStationRef = useRef<string | null>(null);
  clickLockedRef.current = clickLocked;
  activeStationRef.current = activeStation;

  // Close tooltip when clicking anywhere on the container background (not on a station)
  const handleContainerClick = useCallback(() => {
    if (clickLockedRef.current) {
      setActiveStation(null);
      setClickLocked(false);
    }
  }, []);

  const platY = CY + 70;
  const cLeft   = { x: CX - 90, y: platY + 15 };
  const cRight  = { x: CX + 90, y: platY + 15 };
  const cBottom = { x: CX,      y: platY + 30 };

  const scale = containerWidth / VW;
  const tooltipW = Math.min(280, containerWidth - 24);

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      style={{
        width: "100%",
        maxWidth: 920,
        margin: "0 auto",
        aspectRatio: `${VW} / ${VH}`,
        position: "relative",
        userSelect: "none",
      }}
    >
      {/* SVG — purely visual, no event handlers on SVG elements */}
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        style={{ width: "100%", height: "100%", display: "block", overflow: "visible", pointerEvents: "none" }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Background glow ellipse */}
        <ellipse cx={CX} cy={CY + 80} rx={400} ry={240}
          fill="rgba(0,87,255,0.035)" />

        {/* Floating cubes */}
        <FloatingCube cx={100} cy={110} size={28}
          topFill={B.lavender} leftFill={B.lavDk} rightFill={B.lavLt} delay={0} />
        <FloatingCube cx={880} cy={90} size={24}
          topFill={B.offWhite} leftFill={B.lavLt} rightFill={B.white} delay={1} />
        <FloatingCube cx={920} cy={150} size={18}
          topFill={B.teal} leftFill={B.tealDk} rightFill={B.tealLt} delay={1.8} />
        <FloatingCube cx={60} cy={380} size={16}
          topFill={B.gold} leftFill={B.goldDk} rightFill={B.goldLt} delay={2.5} />

        {/* Connection lines */}
        <CurvedLine
          x1={cLeft.x} y1={cLeft.y}
          x2={STATIONS[0].position.cx + 60} y2={STATIONS[0].position.cy + 20}
          cpx={CX - 180} cpy={CY + 150}
          color={B.gold} delay={0}
        />
        <CurvedLine
          x1={cRight.x} y1={cRight.y}
          x2={STATIONS[1].position.cx - 60} y2={STATIONS[1].position.cy + 20}
          cpx={CX + 180} cpy={CY + 130}
          color={B.blue} delay={1.3}
        />
        <CurvedLine
          x1={cBottom.x} y1={cBottom.y}
          x2={STATIONS[2].position.cx} y2={STATIONS[2].position.cy - 28}
          cpx={CX + 40} cpy={CY + 190}
          color={B.teal} delay={0.7}
        />

        {/* Central Tower */}
        <CentralTower />

        {/* Station blocks — visual only */}
        <StationPlay cx={STATIONS[0].position.cx} cy={STATIONS[0].position.cy} highlighted={activeStation === "d2c"} />
        <StationChart cx={STATIONS[1].position.cx} cy={STATIONS[1].position.cy} highlighted={activeStation === "analytics"} />
        <StationTarget cx={STATIONS[2].position.cx} cy={STATIONS[2].position.cy} highlighted={activeStation === "marketplace"} />

        {/* Labels — visual only */}
        {STATIONS.map((s) => {
          const hl = activeStation === s.id;
          const labelW = s.label.length * 7.5 + 24;
          const labelCx = s.position.cx;
          const labelCy = s.position.cy + s.labelOffset;
          return (
            <g key={`label-${s.id}`}>
              <rect x={labelCx - labelW / 2} y={labelCy - 12} width={labelW} height={24} rx={12}
                fill={hl ? s.color : B.white}
                stroke={s.color} strokeWidth={hl ? 2 : 1.2}
                style={{ transition: "all 0.3s" }}
              />
              <text x={labelCx} y={labelCy + 4} textAnchor="middle"
                fill={hl ? B.white : s.color} fontSize={12} fontWeight={700}
                fontFamily='"Inter",sans-serif'
                style={{ transition: "fill 0.3s" }}>
                {s.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* HTML overlay hit areas — these handle ALL mouse/touch events */}
      {STATIONS.map((s) => {
        const hitX = (s.position.cx - 75) * scale;
        const hitY = (s.position.cy - 45) * scale;
        const hitW = 150 * scale;
        const hitH = (90 + s.labelOffset) * scale;
        return (
          <div
            key={`hit-${s.id}`}
            onMouseEnter={() => {
              if (!clickLockedRef.current) setActiveStation(s.id);
            }}
            onMouseLeave={() => {
              if (!clickLockedRef.current) setActiveStation(null);
            }}
            onClick={(e) => {
              e.stopPropagation(); // prevent container click from closing
              if (activeStationRef.current === s.id && clickLockedRef.current) {
                // Second click on same station — close
                setActiveStation(null);
                setClickLocked(false);
              } else {
                // First click — lock open
                setActiveStation(s.id);
                setClickLocked(true);
              }
            }}
            style={{
              position: "absolute",
              left: hitX,
              top: hitY,
              width: hitW,
              height: hitH,
              cursor: "pointer",
              zIndex: 10,
            }}
          />
        );
      })}

      {/* Tooltip overlays */}
      {STATIONS.map((s) => {
        const visible = activeStation === s.id;
        const { position, tooltipSide, label, description, color } = s;

        // Convert SVG coords to pixel coords
        const stationPxX = position.cx * scale;
        const stationPxY = position.cy * scale;

        let left: number, top: number;
        if (tooltipSide === "right") {
          left = stationPxX + 75 * scale;
          top = stationPxY - 20 * scale;
        } else if (tooltipSide === "left") {
          left = stationPxX - tooltipW - 75 * scale;
          top = stationPxY - 20 * scale;
        } else {
          left = stationPxX - tooltipW / 2;
          top = stationPxY - 140 * scale;
        }

        // On small screens, flip right tooltips to below, left tooltips to below
        if (scale < 0.55) {
          left = (containerWidth - tooltipW) / 2;
          top = stationPxY + (s.labelOffset + 30) * scale;
        }

        // Clamp to container bounds
        left = Math.max(8, Math.min(left, containerWidth - tooltipW - 8));

        return (
          <div
            key={`tip-${s.id}`}
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking tooltip
            onMouseEnter={() => {
              // Keep tooltip visible when hovering over it
              if (!clickLockedRef.current) setActiveStation(s.id);
            }}
            onMouseLeave={() => {
              if (!clickLockedRef.current) setActiveStation(null);
            }}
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
            <div
              style={{
                background: B.white,
                border: `2px solid ${color}`,
                borderRadius: 12,
                padding: "14px 16px",
                boxShadow: `0 8px 32px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,87,255,0.08)`,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              <div style={{
                fontSize: 13,
                fontWeight: 700,
                color: color,
                marginBottom: 6,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: color, display: "inline-block", flexShrink: 0,
                }} />
                {label}
              </div>
              <div style={{
                fontSize: 12,
                lineHeight: 1.5,
                color: B.gray,
              }}>
                {description}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
