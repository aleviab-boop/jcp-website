/**
 * SolutionsHubGraphic — Clean Isometric Commerce Hub
 *
 * Symmetrical layout: hub at exact center, 3 stations equidistant.
 * No moving animations. Every element meaningful and aligned.
 * Taglines positioned below each station with clear spacing.
 */

import { useCallback, useEffect, useRef, useState } from "react";

/* ─── Color palette ─── */
const P = {
  dark1: "#2B2B2B",
  dark2: "#3C3C3B",
  dark3: "#484848",
  white: "#FCFCFC",
  offWhite: "#F9F9F9",
  cream: "#EDEAE0",
  warmBg: "#FEFDFB",
  gold: "#E8BA65",
  goldLt: "#F0D08A",
  goldDk: "#C99A3D",
  purple: "#7C7CE9",
  purpleLt: "#8282EB",
  purpleDk: "#6262C7",
  teal: "#63C2AC",
  tealLt: "#8AD4C2",
  tealDk: "#4AA08C",
};

/* ─── Canvas ─── */
const VW = 1100;
const VH = 830; // tightened to reduce whitespace above and below the graphic
const VY = 120; // viewBox top offset — crops empty space above the content
const CX = VW / 2; // 550 — exact center

/* ─── Station data ─── */
const STATIONS = [
  {
    id: "d2c",
    label: "D2C & Brand Commerce",
    description:
      "Launch and scale your direct-to-consumer brand with a fully customisable storefront, native checkout, and built-in marketing tools — all powered by JCP.",
    color: P.purple,
    hitArea: { x: 80, y: 310, w: 280, h: 220 },
    tooltipSide: "right" as const,
    tooltipAnchor: { x: 220, y: 420 },
  },
  {
    id: "analytics",
    label: "Analytics & Insights",
    description:
      "Real-time dashboards, cohort analysis, and AI-driven forecasting to help you understand customer behaviour and optimise every funnel stage.",
    color: P.teal,
    hitArea: { x: 740, y: 310, w: 280, h: 220 },
    tooltipSide: "left" as const,
    tooltipAnchor: { x: 880, y: 420 },
  },
  {
    id: "marketplace",
    label: "Marketplace & B2B",
    description:
      "Multi-vendor marketplace engine with seller onboarding, commission management, bulk ordering, and B2B pricing tiers — ready for enterprise scale.",
    color: P.gold,
    hitArea: { x: 380, y: 540, w: 340, h: 220 },
    tooltipSide: "top" as const,
    tooltipAnchor: { x: CX, y: 610 },
  },
] as const;

/* ─── Isometric helpers ─── */
const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

function iso(cx: number, cy: number, ix: number, iy: number, iz: number = 0): string {
  const sx = cx + (ix - iy) * COS30;
  const sy = cy + (ix + iy) * SIN30 - iz;
  return `${sx.toFixed(1)},${sy.toFixed(1)}`;
}

/* ─── Isometric Box ─── */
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

/* ─── Shadow ellipse ─── */
function Shadow({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={P.dark1} opacity={0.1} />;
}

/* ─── Cylinder helper ─── */
function Cylinder({
  cx, cy, rx, ry, h,
  topColor, sideColor, bottomColor,
}: {
  cx: number; cy: number; rx: number; ry: number; h: number;
  topColor: string; sideColor: string; bottomColor: string;
}) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + h} rx={rx} ry={ry} fill={bottomColor} stroke={P.dark1} strokeWidth={1.5} />
      <path
        d={`M ${cx - rx} ${cy} L ${cx - rx} ${cy + h} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy + h} L ${cx + rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx - rx} ${cy}`}
        fill={sideColor} stroke={P.dark1} strokeWidth={1.5}
      />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={topColor} stroke={P.dark1} strokeWidth={1.5} />
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   CENTRAL HUB — at exact center (CX, 310)
   ═══════════════════════════════════════════════════════ */
function CentralHub() {
  const hx = CX;
  const hy = 310;

  return (
    <g>
      <Shadow cx={hx} cy={hy + 55} rx={105} ry={35} />

      {/* Base disc */}
      <Cylinder cx={hx} cy={hy + 10} rx={95} ry={32} h={20} topColor={P.white} sideColor={P.cream} bottomColor={P.dark2} />

      {/* Purple ring on disc */}
      <path
        d={`M ${hx - 88} ${hy + 15} L ${hx - 88} ${hy + 25} A 88 30 0 0 0 ${hx + 88} ${hy + 25} L ${hx + 88} ${hy + 15}`}
        fill={P.purple} stroke={P.dark1} strokeWidth={1.2} opacity={0.7}
      />

      {/* Main cylinder body */}
      <Cylinder cx={hx} cy={hy - 50} rx={45} ry={16} h={55} topColor={P.offWhite} sideColor={P.dark3} bottomColor={P.dark2} />

      {/* Teal stripes on body */}
      {[-35, -20, -5].map((yOff, i) => (
        <path key={`s${i}`}
          d={`M ${hx - 44} ${hy + yOff} L ${hx - 44} ${hy + yOff + 8} A 44 15 0 0 0 ${hx + 44} ${hy + yOff + 8} L ${hx + 44} ${hy + yOff}`}
          fill={P.teal} opacity={0.35}
        />
      ))}

      {/* Upper drum with gold band */}
      <Cylinder cx={hx} cy={hy - 80} rx={32} ry={11} h={25} topColor={P.white} sideColor={P.cream} bottomColor={P.dark3} />
      <path
        d={`M ${hx - 31} ${hy - 68} L ${hx - 31} ${hy - 60} A 31 10 0 0 0 ${hx + 31} ${hy - 60} L ${hx + 31} ${hy - 68}`}
        fill={P.gold} opacity={0.6}
      />

      {/* Top cap */}
      <Cylinder cx={hx} cy={hy - 92} rx={16} ry={5.5} h={8} topColor={P.tealLt} sideColor={P.tealDk} bottomColor={P.teal} />

      {/* Antenna */}
      <line x1={hx} y1={hy - 98} x2={hx} y2={hy - 135} stroke={P.dark2} strokeWidth={2} />
      <circle cx={hx} cy={hy - 137} r={3.5} fill={P.teal} stroke={P.dark1} strokeWidth={1} />

      {/* Hub label — positioned above antenna */}
      <text x={hx} y={hy - 160} textAnchor="middle" fill={P.dark1}
        fontSize={14} fontWeight={800} fontFamily="JioTypeW05, sans-serif">JCP Platform Hub</text>
      <text x={hx} y={hy - 146} textAnchor="middle" fill={P.dark3}
        fontSize={10.5} fontFamily="JioTypeW05, sans-serif" opacity={0.7}>Unified commerce engine</text>

      {/* Small cubes on disc — symmetrical: 2 left, 2 right */}
      <IsoBox cx={hx - 65} cy={hy + 12} w={12} d={12} h={12} topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} strokeW={1} />
      <IsoBox cx={hx + 65} cy={hy + 12} w={12} d={12} h={12} topColor={P.tealLt} leftColor={P.tealDk} rightColor={P.teal} strokeW={1} />
      <IsoBox cx={hx - 30} cy={hy + 25} w={10} d={10} h={10} topColor={P.goldLt} leftColor={P.goldDk} rightColor={P.gold} strokeW={1} />
      <IsoBox cx={hx + 30} cy={hy + 25} w={10} d={10} h={10} topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} strokeW={1} />
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   D2C STOREFRONT — left station (CX - 330, 450)
   ═══════════════════════════════════════════════════════ */
function StorefrontStation({ highlighted }: { highlighted: boolean }) {
  const sx = CX - 330; // 220
  const sy = 450;

  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 18px ${P.purple})` : "none", transition: "filter 0.3s" }}>
      <Shadow cx={sx} cy={sy + 45} rx={85} ry={28} />

      {/* Base platform */}
      <IsoBox cx={sx} cy={sy + 18} w={130} d={90} h={10}
        topColor={P.white} leftColor={P.cream} rightColor={P.dark3} />

      {/* Laptop base */}
      <IsoBox cx={sx - 5} cy={sy - 5} w={80} d={55} h={5}
        topColor={P.offWhite} leftColor={P.cream} rightColor={P.dark3} />

      {/* Laptop screen — isometric box standing upright */}
      <IsoBox cx={sx - 5} cy={sy - 45} w={75} d={6} h={50}
        topColor={P.dark3} leftColor={P.purpleDk} rightColor={P.dark2} />

      {/* JioMart logo on screen — positioned on the LEFT face (the large visible screen face) */}
      {(() => {
        const screenCx = sx - 5;
        const screenCy = sy - 45;
        // Left face inset area for white background
        const bgTL = iso(screenCx, screenCy, -75 / 2 + 4, 3, 46);
        const bgTR = iso(screenCx, screenCy, 75 / 2 - 4, 3, 46);
        const bgBR = iso(screenCx, screenCy, 75 / 2 - 4, 3, 5);
        const bgBL = iso(screenCx, screenCy, -75 / 2 + 4, 3, 5);

        // Logo clip area — full screen face with small inset
        const clipTL = iso(screenCx, screenCy, -75 / 2 + 6, 3, 44);
        const clipTR = iso(screenCx, screenCy, 75 / 2 - 6, 3, 44);
        const clipBR = iso(screenCx, screenCy, 75 / 2 - 6, 3, 7);
        const clipBL = iso(screenCx, screenCy, -75 / 2 + 6, 3, 7);

        // Parse coordinates
        const parsePt = (pt: string) => {
          const [x, y] = pt.split(',').map(Number);
          return { x, y };
        };
        const ctl = parsePt(clipTL);
        const ctr = parsePt(clipTR);
        const cbr = parsePt(clipBR);
        const cbl = parsePt(clipBL);

        // Bounding box of the clip parallelogram
        const minX = Math.min(ctl.x, ctr.x, cbr.x, cbl.x);
        const maxX = Math.max(ctl.x, ctr.x, cbr.x, cbl.x);
        const minY = Math.min(ctl.y, ctr.y, cbr.y, cbl.y);
        const maxY = Math.max(ctl.y, ctr.y, cbr.y, cbl.y);

        // Center of the face for logo placement
        const faceCenterX = (ctl.x + ctr.x + cbr.x + cbl.x) / 4;
        const faceCenterY = (ctl.y + ctr.y + cbr.y + cbl.y) / 4;

        const clipId = 'jiomart-logo-clip';

        return (
          <g>
            {/* White background on screen face */}
            <polygon
              points={`${bgTL} ${bgTR} ${bgBR} ${bgBL}`}
              fill="white" opacity={0.93}
            />
            {/* Clip path matching the screen face */}
            <defs>
              <clipPath id={clipId}>
                <polygon points={`${clipTL} ${clipTR} ${clipBR} ${clipBL}`} />
              </clipPath>
            </defs>
            {/* Logo image — positioned at center of face, sized to be prominent */}
            <image
              href="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jiomart-logo_e35d7f7b.png"
              x={faceCenterX - 25}
              y={faceCenterY - 9}
              width={50}
              height={18}
              clipPath={`url(#${clipId})`}
              style={{ pointerEvents: 'none' }}
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        );
      })()}

      {/* Shopping bag */}
      <IsoBox cx={sx + 50} cy={sy - 5} w={18} d={14} h={24}
        topColor={P.goldLt} leftColor={P.gold} rightColor={P.goldDk} />
      {/* Bag handle */}
      <path d={`M ${sx + 46} ${sy - 30} Q ${sx + 50} ${sy - 40} ${sx + 54} ${sy - 30}`}
        fill="none" stroke={P.dark2} strokeWidth={1.5} />

      {/* Small accent cube — moved further from label area */}
      <IsoBox cx={sx + 70} cy={sy - 15} w={9} d={9} h={9}
        topColor={P.tealLt} leftColor={P.tealDk} rightColor={P.teal} strokeW={1} />

      {/* Station label — pushed well below platform with generous gap */}
      <rect x={sx - 95} y={sy + 90} width={190} height={48} rx={8}
        fill={P.warmBg} opacity={0.9} />
      <text x={sx} y={sy + 108} textAnchor="middle" fill={P.dark1}
        fontSize={13} fontWeight={700} fontFamily="JioTypeW05, sans-serif">D2C Storefront</text>
      <text x={sx} y={sy + 123} textAnchor="middle" fill={P.dark3}
        fontSize={10.5} fontFamily="JioTypeW05, sans-serif" opacity={0.7}>Launch branded online stores</text>
      <text x={sx} y={sy + 134} textAnchor="middle" fill={P.dark3}
        fontSize={10.5} fontFamily="JioTypeW05, sans-serif" opacity={0.7}>with native checkout</text>
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   ANALYTICS DASHBOARD — right station (CX + 330, 450)
   ═══════════════════════════════════════════════════════ */
function AnalyticsStation({ highlighted }: { highlighted: boolean }) {
  const ax = CX + 330; // 880
  const ay = 450;

  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 18px ${P.teal})` : "none", transition: "filter 0.3s" }}>
      <Shadow cx={ax} cy={ay + 45} rx={85} ry={28} />

      {/* Base platform */}
      <IsoBox cx={ax} cy={ay + 18} w={130} d={90} h={10}
        topColor={P.white} leftColor={P.cream} rightColor={P.dark3} />

      {/* Monitor stand */}
      <IsoBox cx={ax} cy={ay - 5} w={14} d={10} h={18}
        topColor={P.offWhite} leftColor={P.cream} rightColor={P.dark3} strokeW={1} />

      {/* Monitor body */}
      <IsoBox cx={ax} cy={ay - 50} w={80} d={8} h={55}
        topColor={P.dark3} leftColor={P.dark2} rightColor={P.dark2} />

      {/* Screen glow on front face (left face in iso) */}
      <polygon
        points={`
          ${iso(ax, ay - 50, -80 / 2, -4, 51)}
          ${iso(ax, ay - 50, -80 / 2, -4, 5)}
          ${iso(ax, ay - 50, -80 / 2, 4, 5)}
          ${iso(ax, ay - 50, -80 / 2, 4, 51)}
        `}
        fill={P.teal} opacity={0.15}
      />

      {/* Bar chart bars on left face */}
      {[
        { offset: 42, h: 22, color: P.teal },
        { offset: 34, h: 32, color: P.tealLt },
        { offset: 26, h: 18, color: P.gold },
        { offset: 18, h: 38, color: P.teal },
        { offset: 10, h: 26, color: P.goldLt },
      ].map((bar, i) => {
        const bx = -80 / 2;
        const baseZ = 8;
        const p1 = iso(ax, ay - 50, bx, -3 + (4 - i) * 1.2, baseZ);
        const p2 = iso(ax, ay - 50, bx, -3 + (4 - i) * 1.2, baseZ + bar.h);
        return (
          <line key={`b${i}`}
            x1={parseFloat(p1.split(",")[0])} y1={parseFloat(p1.split(",")[1])}
            x2={parseFloat(p2.split(",")[0])} y2={parseFloat(p2.split(",")[1])}
            stroke={bar.color} strokeWidth={5} strokeLinecap="round" opacity={0.8}
          />
        );
      })}

      {/* KPI badge */}
      <g>
        <rect x={ax + 25} y={ay - 60} width={34} height={18} rx={4}
          fill={P.teal} stroke={P.dark1} strokeWidth={1} />
        <text x={ax + 42} y={ay - 48} textAnchor="middle" fill={P.white}
          fontSize={9} fontWeight={700} fontFamily="JioTypeW05, sans-serif">+24%</text>
      </g>

      {/* Small accent cube — moved further from label area */}
      <IsoBox cx={ax - 70} cy={ay - 15} w={9} d={9} h={9}
        topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} strokeW={1} />

      {/* Station label — pushed well below platform with generous gap */}
      <rect x={ax - 95} y={ay + 90} width={190} height={48} rx={8}
        fill={P.warmBg} opacity={0.9} />
      <text x={ax} y={ay + 108} textAnchor="middle" fill={P.dark1}
        fontSize={13} fontWeight={700} fontFamily="JioTypeW05, sans-serif">Analytics Dashboard</text>
      <text x={ax} y={ay + 123} textAnchor="middle" fill={P.dark3}
        fontSize={10.5} fontFamily="JioTypeW05, sans-serif" opacity={0.7}>Real-time insights &amp; AI</text>
      <text x={ax} y={ay + 134} textAnchor="middle" fill={P.dark3}
        fontSize={10.5} fontFamily="JioTypeW05, sans-serif" opacity={0.7}>forecasting for growth</text>
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   MARKETPLACE — bottom station (CX, 660)
   ═══════════════════════════════════════════════════════ */
function MarketplaceStation({ highlighted }: { highlighted: boolean }) {
  const mx = CX;
  const my = 660;

  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 18px ${P.gold})` : "none", transition: "filter 0.3s" }}>
      <Shadow cx={mx} cy={my + 40} rx={95} ry={32} />

      {/* Base platform */}
      <IsoBox cx={mx} cy={my + 10} w={150} d={100} h={12}
        topColor={P.white} leftColor={P.cream} rightColor={P.dark3} />

      {/* Warehouse building */}
      <IsoBox cx={mx} cy={my - 30} w={70} d={50} h={45}
        topColor={P.offWhite} leftColor={P.cream} rightColor={P.dark3} />

      {/* Windows on left face — 2x2 grid */}
      {[0, 1].map(row =>
        [0, 1].map(col => (
          <polygon key={`w${row}${col}`}
            points={`
              ${iso(mx, my - 30, -35 + col * 20, 25, 40 - row * 16)}
              ${iso(mx, my - 30, -35 + col * 20 + 12, 25, 40 - row * 16)}
              ${iso(mx, my - 30, -35 + col * 20 + 12, 25, 40 - row * 16 - 10)}
              ${iso(mx, my - 30, -35 + col * 20, 25, 40 - row * 16 - 10)}
            `}
            fill={P.purpleLt} stroke={P.dark1} strokeWidth={0.8} opacity={0.35}
          />
        ))
      )}

      {/* Door on right face */}
      <polygon
        points={`
          ${iso(mx, my - 30, 35, -10, 0)}
          ${iso(mx, my - 30, 35, 5, 0)}
          ${iso(mx, my - 30, 35, 5, 22)}
          ${iso(mx, my - 30, 35, -10, 22)}
        `}
        fill={P.tealDk} stroke={P.dark1} strokeWidth={1} opacity={0.5}
      />

      {/* Gold roof accent */}
      <polygon
        points={`
          ${iso(mx, my - 30, -35, -25, 45)}
          ${iso(mx, my - 30, 35, -25, 45)}
          ${iso(mx, my - 30, 35, 25, 45)}
          ${iso(mx, my - 30, -35, 25, 45)}
        `}
        fill={P.gold} stroke={P.dark1} strokeWidth={1} opacity={0.25}
      />

      {/* 5 seller nodes — repositioned to stay ABOVE the label area */}
      {[
        { angle: -150, dist: 90 },
        { angle: -90, dist: 75 },
        { angle: -30, dist: 90 },
        { angle: 150, dist: 90 },
        { angle: 30, dist: 90 },
      ].map((node, i) => {
        const rad = (node.angle * Math.PI) / 180;
        const nx = mx + Math.cos(rad) * node.dist;
        const ny = my - 15 + Math.sin(rad) * node.dist * 0.42;
        return (
          <g key={`sel${i}`}>
            <line x1={mx} y1={my - 15} x2={nx} y2={ny}
              stroke={P.gold} strokeWidth={1.2} strokeDasharray="4,3" opacity={0.4} />
            <circle cx={nx} cy={ny} r={7} fill={P.white} stroke={P.dark1} strokeWidth={1.2} />
            <circle cx={nx} cy={ny} r={3.5} fill={P.teal} />
          </g>
        );
      })}

      {/* Station label — pushed well below the building with generous gap */}
      <rect x={mx - 105} y={my + 88} width={210} height={48} rx={8}
        fill={P.warmBg} opacity={0.9} />
      <text x={mx} y={my + 106} textAnchor="middle" fill={P.dark1}
        fontSize={13} fontWeight={700} fontFamily="JioTypeW05, sans-serif">Marketplace Network</text>
      <text x={mx} y={my + 121} textAnchor="middle" fill={P.dark3}
        fontSize={10.5} fontFamily="JioTypeW05, sans-serif" opacity={0.7}>Multi-vendor B2B &amp; B2C</text>
      <text x={mx} y={my + 132} textAnchor="middle" fill={P.dark3}
        fontSize={10.5} fontFamily="JioTypeW05, sans-serif" opacity={0.7}>marketplace at scale</text>
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   CONNECTION PATHS — static dashed lines, no animation
   ═══════════════════════════════════════════════════════ */
function Connections() {
  const hx = CX;
  const hy = 310;
  const leftX = CX - 330;
  const leftY = 450;
  const rightX = CX + 330;
  const rightY = 450;
  const bottomY = 660;

  return (
    <g>
      {/* Hub → D2C (left) */}
      <path
        d={`M ${hx - 95} ${hy + 20} C ${hx - 180} ${hy + 60}, ${leftX + 100} ${leftY - 40}, ${leftX + 60} ${leftY - 15}`}
        fill="none" stroke={P.purple} strokeWidth={1.8} strokeDasharray="6,4" opacity={0.35}
      />
      <circle cx={(hx - 95 + leftX + 60) / 2 - 30} cy={(hy + 20 + leftY - 15) / 2} r={3.5} fill={P.dark1} opacity={0.5} />

      {/* Hub → Analytics (right) — mirror of left */}
      <path
        d={`M ${hx + 95} ${hy + 20} C ${hx + 180} ${hy + 60}, ${rightX - 100} ${rightY - 40}, ${rightX - 60} ${rightY - 15}`}
        fill="none" stroke={P.teal} strokeWidth={1.8} strokeDasharray="6,4" opacity={0.35}
      />
      <circle cx={(hx + 95 + rightX - 60) / 2 + 30} cy={(hy + 20 + rightY - 15) / 2} r={3.5} fill={P.dark1} opacity={0.5} />

      {/* Hub → Marketplace (bottom) */}
      <path
        d={`M ${hx} ${hy + 50} C ${hx} ${hy + 130}, ${hx} ${bottomY - 120}, ${hx} ${bottomY - 55}`}
        fill="none" stroke={P.gold} strokeWidth={1.8} strokeDasharray="6,4" opacity={0.35}
      />
      <circle cx={hx} cy={(hy + 50 + bottomY - 55) / 2} r={3.5} fill={P.dark1} opacity={0.5} />
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   FLOATING ACCENTS — symmetrical pairs, repositioned to avoid label overlap
   ═══════════════════════════════════════════════════════ */
function FloatingAccents() {
  return (
    <g>
      {/* Book pair — top-left and top-right, mirrored */}
      <g>
        <Shadow cx={CX - 380} cy={260} rx={22} ry={8} />
        <IsoBox cx={CX - 380} cy={245} w={36} d={26} h={7}
          topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} />
        <IsoBox cx={CX - 380} cy={238} w={34} d={24} h={5}
          topColor={P.white} leftColor={P.cream} rightColor={P.dark3} strokeW={1} />
      </g>
      <g>
        <Shadow cx={CX + 380} cy={260} rx={22} ry={8} />
        <IsoBox cx={CX + 380} cy={245} w={36} d={26} h={7}
          topColor={P.tealLt} leftColor={P.tealDk} rightColor={P.teal} />
        <IsoBox cx={CX + 380} cy={238} w={34} d={24} h={5}
          topColor={P.white} leftColor={P.offWhite} rightColor={P.cream} strokeW={1} />
      </g>

      {/* Card pair — mid-area, mirrored — moved further out to avoid label overlap */}
      <g>
        <Shadow cx={CX - 430} cy={400} rx={16} ry={6} />
        <IsoBox cx={CX - 430} cy={390} w={26} d={18} h={4}
          topColor={P.white} leftColor={P.cream} rightColor={P.dark3} strokeW={1} />
        <IsoBox cx={CX - 430} cy={386} w={24} d={16} h={3}
          topColor={P.goldLt} leftColor={P.gold} rightColor={P.goldDk} strokeW={1} />
      </g>
      <g>
        <Shadow cx={CX + 430} cy={400} rx={16} ry={6} />
        <IsoBox cx={CX + 430} cy={390} w={26} d={18} h={4}
          topColor={P.white} leftColor={P.cream} rightColor={P.dark3} strokeW={1} />
        <IsoBox cx={CX + 430} cy={386} w={24} d={16} h={3}
          topColor={P.goldLt} leftColor={P.gold} rightColor={P.goldDk} strokeW={1} />
      </g>

      {/* Symmetric data cubes — positioned in safe zones away from all labels */}
      {/* Upper cubes at y=340 — safe zone between hub and stations */}
      <IsoBox cx={CX - 250} cy={340} w={8} d={8} h={8}
        topColor={P.goldLt} leftColor={P.goldDk} rightColor={P.gold} strokeW={1} />
      <IsoBox cx={CX + 250} cy={340} w={8} d={8} h={8}
        topColor={P.purpleLt} leftColor={P.purpleDk} rightColor={P.purple} strokeW={1} />
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   BACKGROUND — subtle radial glow
   ═══════════════════════════════════════════════════════ */
function Background() {
  return (
    <g>
      <defs>
        <radialGradient id="bgGlow" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor={P.gold} stopOpacity={0.05} />
          <stop offset="50%" stopColor={P.purple} stopOpacity={0.02} />
          <stop offset="100%" stopColor={P.warmBg} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={VW} height={VH} fill="url(#bgGlow)" />
    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function SolutionsHubGraphic() {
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
  const tooltipW = Math.min(280, containerWidth * 0.7);

  return (
    <div
      ref={containerRef}
      onClick={() => { setActiveStation(null); setClickLocked(false); }}
      style={{ position: "relative", width: "100%", maxWidth: 1100, margin: "0 auto" }}
    >
      <svg
        viewBox={`0 ${VY} ${VW} ${VH - VY}`}
        width="100%"
        height="auto"
        style={{ display: "block" }}
        aria-label="JCP Solutions Hub — D2C Storefront, Analytics Dashboard, and Marketplace Network connected through the central platform"
      >
        <Background />
        <Connections />
        <FloatingAccents />
        <StorefrontStation highlighted={activeStation === "d2c"} />
        <AnalyticsStation highlighted={activeStation === "analytics"} />
        <MarketplaceStation highlighted={activeStation === "marketplace"} />
        <CentralHub />
      </svg>

      {/* Hit areas */}
      {STATIONS.map((s) => (
        <div
          key={`hit-${s.id}`}
          onMouseEnter={() => { if (!lockRef.current) setActiveStation(s.id); }}
          onMouseLeave={() => { if (!lockRef.current) setActiveStation(null); }}
          onClick={(e) => {
            e.stopPropagation();
            if (activeRef.current === s.id && lockRef.current) {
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
            top: (s.hitArea.y - VY) * scale,
            width: s.hitArea.w * scale,
            height: s.hitArea.h * scale,
            cursor: "pointer",
            zIndex: 10,
          }}
        />
      ))}

      {/* Tooltips */}
      {STATIONS.map((s) => {
        const visible = activeStation === s.id;
        const ax = s.tooltipAnchor.x * scale;
        const ay = (s.tooltipAnchor.y - VY) * scale;

        let left: number, top: number;
        if (s.tooltipSide === "right") {
          left = ax + 40 * scale;
          top = ay - 30 * scale;
        } else if (s.tooltipSide === "left") {
          left = ax - tooltipW - 40 * scale;
          top = ay - 30 * scale;
        } else {
          left = ax - tooltipW / 2;
          top = ay - 120 * scale;
        }

        if (scale < 0.55) {
          left = (containerWidth - tooltipW) / 2;
          top = ay + 60 * scale;
        }

        left = Math.max(8, Math.min(left, containerWidth - tooltipW - 8));

        return (
          <div
            key={`tip-${s.id}`}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={() => { if (!lockRef.current) setActiveStation(s.id); }}
            onMouseLeave={() => { if (!lockRef.current) setActiveStation(null); }}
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
              fontFamily: 'JioTypeW05, sans-serif',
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
