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
const VH = 870; // expanded to fit Marketplace Network label below building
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
        topColor={P.dark3} leftColor="#e8e0f0" rightColor={P.dark2} />

      {/* JCP logo on screen — positioned on the LEFT face (the large visible screen face) */}
      {(() => {
        const screenCx = sx - 5;
        const screenCy = sy - 45;
        // Clip area matching the screen face
        const clipTL = iso(screenCx, screenCy, -75 / 2 + 5, 3, 45);
        const clipTR = iso(screenCx, screenCy, 75 / 2 - 5, 3, 45);
        const clipBR = iso(screenCx, screenCy, 75 / 2 - 5, 3, 6);
        const clipBL = iso(screenCx, screenCy, -75 / 2 + 5, 3, 6);

        // Center of the face for logo placement
        const centerPt = iso(screenCx, screenCy, 0, 3, 25);
        const [fcx, fcy] = centerPt.split(',').map(Number);

        const clipId = 'jcp-logo-clip';
        // JCP logo is square — size it to fit nicely within the screen
        const logoSz = 30;

        return (
          <g>

            {/* Clip path matching the screen face */}
            <defs>
              <clipPath id={clipId}>
                <polygon points={`${clipTL} ${clipTR} ${clipBR} ${clipBL}`} />
              </clipPath>
            </defs>
            {/* JCP logo icon — centered on the face */}
            <image
              href="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-logo-icon-transparent_cc20fb8b.png"
              x={fcx - logoSz / 2}
              y={fcy - logoSz / 2}
              width={logoSz}
              height={logoSz}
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
      <rect x={sx - 95} y={sy + 95} width={190} height={30} rx={8}
        fill={P.warmBg} opacity={0.9} stroke="rgba(0,0,0,0.1)" strokeWidth={1} />
      <text x={sx} y={sy + 114} textAnchor="middle" fill={P.dark1}
        fontSize={13} fontWeight={700} fontFamily="JioTypeW05, sans-serif">D2C Storefront</text>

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

      {/* Screen background on front face (left face = iy=d/2=4) */}
      {(() => {
        const mcx = ax;
        const mcy = ay - 50;
        const w = 80;
        const d = 8;
        const my = d / 2; // front face at iy = 4

        // Screen background polygon on the front face
        const bgTL = iso(mcx, mcy, -w / 2 + 3, my, 52);
        const bgTR = iso(mcx, mcy, w / 2 - 3, my, 52);
        const bgBR = iso(mcx, mcy, w / 2 - 3, my, 4);
        const bgBL = iso(mcx, mcy, -w / 2 + 3, my, 4);

        // Chart area
        const baseZ = 8;
        const topZ = 46;
        const chartRange = topZ - baseZ;

        const parsePt = (pt: string) => {
          const [x, y] = pt.split(',').map(Number);
          return { x, y };
        };

        // Grid lines (horizontal) on the front face
        const gridLines = [0.25, 0.5, 0.75].map((frac) => {
          const z = baseZ + chartRange * frac;
          return {
            p1: parsePt(iso(mcx, mcy, -w / 2 + 5, my, z)),
            p2: parsePt(iso(mcx, mcy, w / 2 - 5, my, z)),
          };
        });

        // Bar chart data — 7 bars spread across ix from -30 to 30
        const bars = [
          { ix: -28, h: 0.45, color: P.teal },
          { ix: -19, h: 0.65, color: P.tealLt },
          { ix: -10, h: 0.38, color: P.teal },
          { ix: -1, h: 0.82, color: P.tealLt },
          { ix: 8, h: 0.55, color: P.teal },
          { ix: 17, h: 0.72, color: P.tealLt },
          { ix: 26, h: 0.90, color: P.teal },
        ];

        // Line chart data points (overlaid trend line)
        const linePoints = [
          { ix: -32, frac: 0.30 },
          { ix: -21, frac: 0.50 },
          { ix: -10, frac: 0.35 },
          { ix: 0, frac: 0.68 },
          { ix: 10, frac: 0.55 },
          { ix: 20, frac: 0.75 },
          { ix: 30, frac: 0.92 },
        ];

        // Build line path
        const linePts = linePoints.map(lp => {
          const z = baseZ + chartRange * lp.frac;
          return parsePt(iso(mcx, mcy, lp.ix, my, z));
        });
        const linePath = linePts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');

        // Build filled area under line
        const areaBottom1 = parsePt(iso(mcx, mcy, linePoints[linePoints.length - 1].ix, my, baseZ));
        const areaBottom2 = parsePt(iso(mcx, mcy, linePoints[0].ix, my, baseZ));
        const areaPath = linePath + ` L${areaBottom1.x},${areaBottom1.y} L${areaBottom2.x},${areaBottom2.y} Z`;

        // Clip path for the screen face
        const clipId = 'analytics-screen-clip';

        return (
          <g>
            {/* Dark screen background */}
            <polygon
              points={`${bgTL} ${bgTR} ${bgBR} ${bgBL}`}
              fill="#0f1923" opacity={0.95}
            />
            {/* Clip to screen area */}
            <defs>
              <clipPath id={clipId}>
                <polygon points={`${bgTL} ${bgTR} ${bgBR} ${bgBL}`} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              {/* Grid lines */}
              {gridLines.map((gl, i) => (
                <line key={`agrid${i}`}
                  x1={gl.p1.x} y1={gl.p1.y} x2={gl.p2.x} y2={gl.p2.y}
                  stroke="#ffffff" strokeWidth={0.5} opacity={0.12}
                />
              ))}

              {/* Bar chart */}
              {bars.map((bar, i) => {
                const barH = chartRange * bar.h;
                const pt1 = parsePt(iso(mcx, mcy, bar.ix, my, baseZ));
                const pt2 = parsePt(iso(mcx, mcy, bar.ix, my, baseZ + barH));
                return (
                  <line key={`abar${i}`}
                    x1={pt1.x} y1={pt1.y} x2={pt2.x} y2={pt2.y}
                    stroke={bar.color} strokeWidth={5} strokeLinecap="round" opacity={0.8}
                  />
                );
              })}

              {/* Filled area under trend line */}
              <path d={areaPath} fill={P.gold} opacity={0.2} />

              {/* Trend line */}
              <path d={linePath} fill="none" stroke={P.gold} strokeWidth={2} opacity={0.9} strokeLinejoin="round" />

              {/* Trend line dots */}
              {linePts.map((p, i) => (
                <circle key={`adot${i}`} cx={p.x} cy={p.y} r={2}
                  fill={P.goldLt} stroke={P.gold} strokeWidth={0.8} opacity={0.9} />
              ))}
            </g>
          </g>
        );
      })()}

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
      <rect x={ax - 95} y={ay + 95} width={190} height={30} rx={8}
        fill={P.warmBg} opacity={0.9} stroke="rgba(0,0,0,0.1)" strokeWidth={1} />
      <text x={ax} y={ay + 114} textAnchor="middle" fill={P.dark1}
        fontSize={13} fontWeight={700} fontFamily="JioTypeW05, sans-serif">Analytics Dashboard</text>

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

      {/* Station label — below the building, same offset as other stations */}
      <rect x={mx - 95} y={my + 95} width={190} height={30} rx={8}
        fill={P.warmBg} opacity={0.9} stroke="rgba(0,0,0,0.1)" strokeWidth={1} />
      <text x={mx} y={my + 114} textAnchor="middle" fill={P.dark1}
        fontSize={13} fontWeight={700} fontFamily="JioTypeW05, sans-serif">Marketplace Network</text>

    </g>
  );
}

/* ═══════════════════════════════════════════════════════
   CONNECTION PATHS — dashed lines with animated traveling dots
   ═══════════════════════════════════════════════════════ */
function Connections() {
  const hx = CX;
  const hy = 310;
  const leftX = CX - 330;
  const leftY = 450;
  const rightX = CX + 330;
  const rightY = 450;
  const bottomY = 660;

  // Path definitions
  const leftPath = `M ${hx - 95} ${hy + 20} C ${hx - 180} ${hy + 60}, ${leftX + 100} ${leftY - 40}, ${leftX + 60} ${leftY - 15}`;
  const rightPath = `M ${hx + 95} ${hy + 20} C ${hx + 180} ${hy + 60}, ${rightX - 100} ${rightY - 40}, ${rightX - 60} ${rightY - 15}`;
  const bottomPath = `M ${hx} ${hy + 50} C ${hx} ${hy + 130}, ${hx} ${bottomY - 120}, ${hx} ${bottomY - 55}`;

  return (
    <g>
      {/* Hub → D2C (left) */}
      <path id="path-left" d={leftPath}
        fill="none" stroke={P.purple} strokeWidth={1.8} strokeDasharray="6,4" opacity={0.35}
      />
      {/* Midpoint dot on left path — on the curve */}
      <circle r={3.5} fill={P.purple} opacity={0.7}>
        <animateMotion dur="3s" repeatCount="indefinite" rotate="auto">
          <mpath href="#path-left" />
        </animateMotion>
      </circle>

      {/* Hub → Analytics (right) — mirror of left */}
      <path id="path-right" d={rightPath}
        fill="none" stroke={P.teal} strokeWidth={1.8} strokeDasharray="6,4" opacity={0.35}
      />
      {/* Animated dot on right path */}
      <circle r={3.5} fill={P.teal} opacity={0.7}>
        <animateMotion dur="3s" begin="1s" repeatCount="indefinite" rotate="auto">
          <mpath href="#path-right" />
        </animateMotion>
      </circle>

      {/* Hub → Marketplace (bottom) */}
      <path id="path-bottom" d={bottomPath}
        fill="none" stroke={P.gold} strokeWidth={1.8} strokeDasharray="6,4" opacity={0.35}
      />
      {/* Animated dot on bottom path */}
      <circle r={3.5} fill={P.gold} opacity={0.7}>
        <animateMotion dur="3s" begin="2s" repeatCount="indefinite" rotate="auto">
          <mpath href="#path-bottom" />
        </animateMotion>
      </circle>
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
    <div style={{ position: 'relative', width: '100%', maxWidth: 1100, margin: '0 auto' }}>
      {/* Interaction hint */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        marginBottom: 6,
        fontSize: 12,
        color: 'rgba(100,80,60,0.5)',
        fontFamily: "'JioTypeW05', sans-serif",
        userSelect: 'none',
        pointerEvents: 'none',
      }}>
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M4.5 2C4.5 1.17 5.17 0.5 6 0.5S7.5 1.17 7.5 2v3.75l1.25 1.25a1.25 1.25 0 0 1 0 1.77l-.75.75A1.25 1.25 0 0 1 7 9.5H5.5A2.5 2.5 0 0 1 3 7V4.5A1.5 1.5 0 0 1 4.5 3" stroke="rgba(100,80,60,0.5)" strokeWidth="1.1" strokeLinecap="round"/></svg>
        Hover or tap each station to learn more
      </div>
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
    </div>
  );
}
