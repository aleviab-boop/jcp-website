/**
 * SolutionsHubGraphic — Professional Isometric Hub Illustration
 *
 * Closely matches the reference SVG: central cylindrical tower on a disc platform,
 * connected satellite platforms (Analytics bars, Media play, Commerce circle),
 * wire connections with node dots, floating books/cards, and small data cubes.
 *
 * Interactive tooltips on each station block:
 * - Hover (desktop) shows a description popover
 * - Click/tap (mobile) toggles a locked popover
 */

import { useCallback, useEffect, useRef, useState } from "react";

/* ─── Color palette matching reference SVG ─── */
const C = {
  purple:    "#8C8CCA",
  purpleDk:  "#6464C8",
  purpleLt:  "#C8C8F0",
  lavender:  "#E6E6F5",
  teal:      "#50C8AA",
  tealDk:    "#3AAA8A",
  tealLt:    "#64C8AA",
  gold:      "#C8AA50",
  goldLt:    "#F0D264",
  goldDk:    "#C8A050",
  white:     "#FFFFFF",
  offWhite:  "#F0F0F0",
  warmBg:    "#FEFDFB",
  black:     "#1A1A2E",
  outline:   "#2A2A3E",
  gray:      "#64748B",
  blue:      "#0057FF",
};

/* ─── Station data with descriptions ─── */
const STATIONS = [
  {
    id: "d2c",
    label: "D2C & Brand Commerce",
    description: "Launch and scale your direct-to-consumer brand with a fully customisable storefront, native checkout, and built-in marketing tools — all powered by JCP.",
    color: C.blue,
    hitArea: { x: 80, y: 380, w: 180, h: 140 },
    tooltipSide: "right" as const,
    tooltipAnchor: { x: 170, y: 420 },
  },
  {
    id: "analytics",
    label: "Analytics & Insights",
    description: "Real-time dashboards, cohort analysis, and AI-driven forecasting to help you understand customer behaviour and optimise every funnel stage.",
    color: C.teal,
    hitArea: { x: 680, y: 300, w: 200, h: 160 },
    tooltipSide: "left" as const,
    tooltipAnchor: { x: 780, y: 380 },
  },
  {
    id: "marketplace",
    label: "Marketplace & B2B",
    description: "Multi-vendor marketplace engine with seller onboarding, commission management, bulk ordering, and B2B pricing tiers — ready for enterprise scale.",
    color: C.purpleDk,
    hitArea: { x: 380, y: 520, w: 200, h: 140 },
    tooltipSide: "top" as const,
    tooltipAnchor: { x: 480, y: 540 },
  },
] as const;

const VW = 1000;
const VH = 720;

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

/* ─── IsoBox: basic isometric box ─── */
function IsoBox({
  cx, cy, w, h, depth, topFill, leftFill, rightFill,
  stroke = C.outline, strokeWidth = 2, opacity = 1,
}: {
  cx: number; cy: number; w: number; h: number; depth: number;
  topFill: string; leftFill: string; rightFill: string;
  stroke?: string; strokeWidth?: number; opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <polygon points={isoLeft(cx, cy, w, h, depth)} fill={leftFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={isoRight(cx, cy, w, h, depth)} fill={rightFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={isoTop(cx, cy, w, h)} fill={topFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </g>
  );
}

/* ─── Small floating cube with gentle bob ─── */
function FloatingCube({ cx, cy, size, topFill, leftFill, rightFill, delay = 0 }: {
  cx: number; cy: number; size: number;
  topFill: string; leftFill: string; rightFill: string;
  delay?: number;
}) {
  return (
    <g>
      <animateTransform
        attributeName="transform" type="translate"
        values="0,0; 0,-6; 0,0"
        dur="4s" begin={`${delay}s`} repeatCount="indefinite" additive="sum"
      />
      <IsoBox cx={cx} cy={cy} w={size} h={size * 0.5} depth={size * 0.7}
        topFill={topFill} leftFill={leftFill} rightFill={rightFill} strokeWidth={1.8} />
    </g>
  );
}

/* ─── Central cylindrical tower with disc platform ─── */
function CentralHub() {
  const cx = 460;
  const discY = 340;
  const discRx = 120;
  const discRy = 40;

  // Tower dimensions
  const towerW = 28;
  const towerTop = 140;
  const towerBot = discY - 10;

  return (
    <g>
      {/* Disc platform — outer ring (purple) */}
      <ellipse cx={cx} cy={discY + 8} rx={discRx + 4} ry={discRy + 2}
        fill={C.outline} stroke={C.outline} strokeWidth={2} />
      <ellipse cx={cx} cy={discY} rx={discRx + 4} ry={discRy + 2}
        fill={C.purpleDk} stroke={C.outline} strokeWidth={2} />
      {/* Disc platform — inner white surface */}
      <ellipse cx={cx} cy={discY - 2} rx={discRx - 8} ry={discRy - 4}
        fill={C.white} stroke={C.outline} strokeWidth={2} />
      <ellipse cx={cx} cy={discY - 4} rx={discRx - 20} ry={discRy - 8}
        fill={C.lavender} stroke={C.outline} strokeWidth={1} opacity={0.5} />

      {/* Small cubes sitting on disc edges */}
      {[
        { angle: -0.6, top: C.purpleLt, left: C.purpleDk, right: C.purple },
        { angle: 0.3, top: C.goldLt, left: C.goldDk, right: C.gold },
        { angle: 1.2, top: C.tealLt, left: C.tealDk, right: C.teal },
        { angle: 2.0, top: C.white, left: C.purpleLt, right: C.lavender },
        { angle: 2.8, top: C.tealLt, left: C.tealDk, right: C.teal },
        { angle: 3.6, top: C.goldLt, left: C.gold, right: C.goldDk },
      ].map((cube, i) => {
        const r = discRx - 24;
        const px = cx + r * Math.cos(cube.angle);
        const py = discY + (discRy - 10) * Math.sin(cube.angle) - 8;
        return (
          <IsoBox key={i} cx={px} cy={py} w={10} h={5} depth={7}
            topFill={cube.top} leftFill={cube.left} rightFill={cube.right} strokeWidth={1.5} />
        );
      })}

      {/* Tower body — left face */}
      <polygon
        points={`${cx - towerW},${towerBot} ${cx - towerW},${towerTop + 10} ${cx},${towerTop} ${cx},${towerBot + 10}`}
        fill={C.outline} stroke={C.outline} strokeWidth={2} />
      {/* Tower body — right face */}
      <polygon
        points={`${cx + towerW},${towerBot} ${cx + towerW},${towerTop + 10} ${cx},${towerTop} ${cx},${towerBot + 10}`}
        fill={C.purpleLt} stroke={C.outline} strokeWidth={2} />

      {/* Teal vertical stripes on tower */}
      {[-18, -10, -2, 6, 14].map((offset, i) => (
        <rect key={i} x={cx + offset - 2} y={towerTop + 20} width={4}
          height={towerBot - towerTop - 30}
          fill={C.teal} stroke="none" opacity={0.7} />
      ))}

      {/* Gold horizontal bands */}
      {[0.25, 0.55, 0.85].map((t, i) => {
        const y = towerTop + (towerBot - towerTop) * t;
        return (
          <rect key={i} x={cx - towerW} y={y} width={towerW * 2} height={8}
            fill={C.goldLt} stroke={C.outline} strokeWidth={1.2} />
        );
      })}

      {/* Tower top cap — cylinder top */}
      <ellipse cx={cx} cy={towerTop} rx={towerW + 4} ry={12}
        fill={C.outline} stroke={C.outline} strokeWidth={1.5} />
      <ellipse cx={cx} cy={towerTop - 6} rx={towerW + 4} ry={12}
        fill={C.purpleDk} stroke={C.outline} strokeWidth={2} />
      {/* Small teal cylinder on top */}
      <rect x={cx - 8} y={towerTop - 30} width={16} height={24}
        fill={C.teal} stroke={C.outline} strokeWidth={1.5} rx={2} />
      <ellipse cx={cx} cy={towerTop - 30} rx={8} ry={4}
        fill={C.tealLt} stroke={C.outline} strokeWidth={1.5} />

      {/* Antenna */}
      <line x1={cx} y1={towerTop - 34} x2={cx} y2={towerTop - 70}
        stroke={C.outline} strokeWidth={2} />
      <circle cx={cx} cy={towerTop - 70} r={3} fill={C.teal} stroke={C.outline} strokeWidth={1.5} />
    </g>
  );
}

/* ─── Left platform: Media/Play button (D2C) ─── */
function MediaPlatform({ highlighted }: { highlighted: boolean }) {
  const cx = 170;
  const cy = 430;
  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 14px ${C.blue})` : "none", transition: "filter 0.3s" }}>
      {/* Rounded square base */}
      <IsoBox cx={cx} cy={cy} w={70} h={35} depth={20}
        topFill={C.white} leftFill={C.purpleDk} rightFill={C.goldDk} />
      {/* Play triangle */}
      <polygon
        points={`${cx - 15},${cy - 16} ${cx - 15},${cy + 2} ${cx + 18},${cy - 7}`}
        fill={C.goldLt} stroke={C.outline} strokeWidth={2} strokeLinejoin="round" />
      {/* Small cube nearby */}
      <FloatingCube cx={cx + 78} cy={cy + 18} size={10}
        topFill={C.purpleLt} leftFill={C.purpleDk} rightFill={C.purple} delay={0.5} />
    </g>
  );
}

/* ─── Right platform: Analytics bar chart ─── */
function AnalyticsPlatform({ highlighted }: { highlighted: boolean }) {
  const cx = 780;
  const cy = 380;
  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 14px ${C.teal})` : "none", transition: "filter 0.3s" }}>
      {/* Stepped base */}
      <IsoBox cx={cx} cy={cy + 10} w={80} h={40} depth={14}
        topFill={C.white} leftFill={C.purpleLt} rightFill={C.offWhite} />
      <IsoBox cx={cx} cy={cy + 10} w={80} h={40} depth={6}
        topFill={C.lavender} leftFill={C.outline} rightFill={C.goldDk} />

      {/* Bar chart bars */}
      {[
        { offset: -35, height: 50, fill: C.goldLt, side: C.goldDk },
        { offset: -12, height: 70, fill: C.teal, side: C.tealDk },
        { offset: 11, height: 40, fill: C.purpleLt, side: C.purpleDk },
        { offset: 34, height: 60, fill: C.goldLt, side: C.gold },
      ].map((bar, i) => (
        <g key={i}>
          <rect x={cx + bar.offset - 8} y={cy - bar.height + 5} width={16} height={bar.height}
            fill={bar.fill} stroke={C.outline} strokeWidth={1.5} rx={1} />
          {/* Bar right face for 3D effect */}
          <polygon
            points={`${cx + bar.offset + 8},${cy - bar.height + 5} ${cx + bar.offset + 14},${cy - bar.height + 2} ${cx + bar.offset + 14},${cy + 2} ${cx + bar.offset + 8},${cy + 5}`}
            fill={bar.side} stroke={C.outline} strokeWidth={1} />
        </g>
      ))}

      {/* Small cube nearby */}
      <FloatingCube cx={cx - 100} cy={cy + 30} size={9}
        topFill={C.tealLt} leftFill={C.tealDk} rightFill={C.teal} delay={1.2} />
    </g>
  );
}

/* ─── Bottom platform: Commerce circle ─── */
function CommercePlatform({ highlighted }: { highlighted: boolean }) {
  const cx = 480;
  const cy = 580;
  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 14px ${C.purpleDk})` : "none", transition: "filter 0.3s" }}>
      {/* Rounded square base */}
      <IsoBox cx={cx} cy={cy} w={65} h={32} depth={18}
        topFill={C.white} leftFill={C.outline} rightFill={C.tealDk} />
      {/* Purple ellipse on top */}
      <ellipse cx={cx} cy={cy - 4} rx={28} ry={14}
        fill={C.purpleDk} stroke={C.outline} strokeWidth={2} />
      <ellipse cx={cx} cy={cy - 6} rx={22} ry={11}
        fill={C.purple} stroke="none" opacity={0.6} />
    </g>
  );
}

/* ─── Wire connections between hub and platforms ─── */
function WireConnections() {
  const hubCx = 460;
  const hubCy = 340;

  return (
    <g fill="none" stroke={C.outline} strokeWidth={2}>
      {/* Hub to Media platform (left) */}
      <path d={`M ${hubCx - 100} ${hubCy + 20} C ${hubCx - 160} ${hubCy + 40}, ${hubCx - 180} ${hubCy + 60}, 240 430`} />
      <circle cx={hubCx - 130} cy={hubCy + 30} r={4} fill={C.outline} stroke="none" />

      {/* Hub to Analytics platform (right) */}
      <path d={`M ${hubCx + 100} ${hubCy + 10} C ${hubCx + 180} ${hubCy + 20}, ${hubCx + 220} ${hubCy + 30}, 700 380`} />
      <circle cx={hubCx + 160} cy={hubCy + 20} r={4} fill={C.outline} stroke="none" />

      {/* Hub to Commerce platform (bottom) */}
      <path d={`M ${hubCx + 20} ${hubCy + 40} C ${hubCx + 30} ${hubCy + 100}, ${hubCx + 40} ${hubCy + 140}, 480 560`} />
      <circle cx={hubCx + 30} cy={hubCy + 100} r={4} fill={C.outline} stroke="none" />

      {/* Small cubes along wires */}
      <FloatingCube cx={hubCx - 80} cy={hubCy + 60} size={8}
        topFill={C.purpleLt} leftFill={C.purpleDk} rightFill={C.purple} delay={0.8} />
      <FloatingCube cx={hubCx + 120} cy={hubCy + 50} size={7}
        topFill={C.tealLt} leftFill={C.tealDk} rightFill={C.teal} delay={1.5} />
      <FloatingCube cx={hubCx + 50} cy={hubCy + 130} size={8}
        topFill={C.goldLt} leftFill={C.goldDk} rightFill={C.gold} delay={2.0} />
    </g>
  );
}

/* ─── Floating book/card elements ─── */
function FloatingBooks() {
  return (
    <g>
      {/* Book top-right area */}
      <g>
        <animateTransform attributeName="transform" type="translate"
          values="0,0; 0,-4; 0,0" dur="5s" begin="0.3s" repeatCount="indefinite" additive="sum" />
        {/* Book 1 — purple */}
        <IsoBox cx={680} cy={180} w={32} h={16} depth={6}
          topFill={C.white} leftFill={C.purpleDk} rightFill={C.purpleLt} strokeWidth={2} />
        <rect x={680 - 30} y={180 - 14} width={28} height={4}
          fill={C.goldLt} stroke={C.outline} strokeWidth={1} rx={1} />
      </g>

      <g>
        <animateTransform attributeName="transform" type="translate"
          values="0,0; 0,-5; 0,0" dur="4.5s" begin="1s" repeatCount="indefinite" additive="sum" />
        {/* Book 2 — teal, smaller */}
        <IsoBox cx={740} cy={220} w={26} h={13} depth={5}
          topFill={C.white} leftFill={C.teal} rightFill={C.tealLt} strokeWidth={2} />
      </g>

      {/* Book left area — purple large */}
      <g>
        <animateTransform attributeName="transform" type="translate"
          values="0,0; 0,-5; 0,0" dur="5.5s" begin="0.7s" repeatCount="indefinite" additive="sum" />
        <IsoBox cx={140} cy={280} w={36} h={18} depth={8}
          topFill={C.purpleDk} leftFill={C.purple} rightFill={C.purpleLt} strokeWidth={2} />
      </g>

      {/* Card top-right — small lavender */}
      <g>
        <animateTransform attributeName="transform" type="translate"
          values="0,0; 0,-3; 0,0" dur="4s" begin="1.5s" repeatCount="indefinite" additive="sum" />
        <IsoBox cx={770} cy={160} w={28} h={14} depth={4}
          topFill={C.lavender} leftFill={C.purple} rightFill={C.purpleLt} strokeWidth={1.8} />
      </g>
    </g>
  );
}

/* ─── Scattered floating data cubes ─── */
function ScatteredCubes() {
  return (
    <g>
      <FloatingCube cx={300} cy={200} size={11} topFill={C.purpleLt} leftFill={C.purpleDk} rightFill={C.purple} delay={0.2} />
      <FloatingCube cx={620} cy={250} size={9} topFill={C.tealLt} leftFill={C.tealDk} rightFill={C.teal} delay={0.9} />
      <FloatingCube cx={850} cy={300} size={10} topFill={C.goldLt} leftFill={C.goldDk} rightFill={C.gold} delay={1.4} />
      <FloatingCube cx={200} cy={520} size={8} topFill={C.tealLt} leftFill={C.tealDk} rightFill={C.teal} delay={1.8} />
      <FloatingCube cx={650} cy={520} size={9} topFill={C.purpleLt} leftFill={C.purpleDk} rightFill={C.purple} delay={2.2} />
    </g>
  );
}

/* ─── Background glow ─── */
function BackgroundGlow() {
  return (
    <ellipse cx={460} cy={320} rx={350} ry={200}
      fill={C.warmBg} stroke="none" opacity={0.4} />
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
      style={{ position: "relative", width: "100%", maxWidth: 900, margin: "0 auto" }}
    >
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        width="100%"
        height="auto"
        style={{ display: "block" }}
        aria-label="JCP Solutions Hub — isometric illustration"
      >
        <BackgroundGlow />
        <WireConnections />
        <MediaPlatform highlighted={activeStation === "d2c"} />
        <AnalyticsPlatform highlighted={activeStation === "analytics"} />
        <CommercePlatform highlighted={activeStation === "marketplace"} />
        <CentralHub />
        <FloatingBooks />
        <ScatteredCubes />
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

        // On small screens, center tooltip below station
        if (scale < 0.55) {
          left = (containerWidth - tooltipW) / 2;
          top = anchorY + 60 * scale;
        }

        // Clamp to container bounds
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
              background: C.white,
              border: `2px solid ${s.color}`,
              borderRadius: 12,
              padding: "14px 16px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,87,255,0.06)",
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
                color: C.gray,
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
