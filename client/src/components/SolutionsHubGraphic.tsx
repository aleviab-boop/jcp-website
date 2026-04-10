/**
 * SolutionsHubGraphic — Meaningful Isometric Commerce Hub
 *
 * Every element has a clear purpose:
 * - CENTER: JCP Platform hub (server/cloud node) — the unified commerce brain
 * - LEFT: D2C Storefront — laptop showing a shop with shopping bag
 * - RIGHT: Analytics Dashboard — monitor with bar chart + line graph
 * - BOTTOM: Marketplace Network — warehouse/building with seller nodes
 * - CONNECTIONS: Data flow lines with animated packets
 * - LABELS: Each station has a visible text label
 */

import { useCallback, useEffect, useRef, useState } from "react";

/* ─── Color palette ─── */
const C = {
  blue:      "#0057FF",
  blueLt:    "#3B82F6",
  blueDk:    "#003BB5",
  indigo:    "#4F46E5",
  indigoLt:  "#818CF8",
  teal:      "#10B981",
  tealDk:    "#059669",
  tealLt:    "#6EE7B7",
  amber:     "#F59E0B",
  amberLt:   "#FCD34D",
  amberDk:   "#D97706",
  purple:    "#7C3AED",
  purpleLt:  "#A78BFA",
  white:     "#FFFFFF",
  offWhite:  "#F8FAFC",
  slate100:  "#F1F5F9",
  slate200:  "#E2E8F0",
  slate300:  "#CBD5E1",
  slate500:  "#64748B",
  slate700:  "#334155",
  slate900:  "#0F172A",
  warmBg:    "#FEFDFB",
};

/* ─── Station data ─── */
const STATIONS = [
  {
    id: "d2c",
    label: "D2C & Brand Commerce",
    description: "Launch and scale your direct-to-consumer brand with a fully customisable storefront, native checkout, and built-in marketing tools — all powered by JCP.",
    color: C.blue,
    hitArea: { x: 40, y: 240, w: 260, h: 200 },
    tooltipSide: "right" as const,
    tooltipAnchor: { x: 200, y: 340 },
  },
  {
    id: "analytics",
    label: "Analytics & Insights",
    description: "Real-time dashboards, cohort analysis, and AI-driven forecasting to help you understand customer behaviour and optimise every funnel stage.",
    color: C.teal,
    hitArea: { x: 640, y: 200, w: 280, h: 220 },
    tooltipSide: "left" as const,
    tooltipAnchor: { x: 780, y: 320 },
  },
  {
    id: "marketplace",
    label: "Marketplace & B2B",
    description: "Multi-vendor marketplace engine with seller onboarding, commission management, bulk ordering, and B2B pricing tiers — ready for enterprise scale.",
    color: C.purple,
    hitArea: { x: 320, y: 460, w: 280, h: 200 },
    tooltipSide: "top" as const,
    tooltipAnchor: { x: 460, y: 490 },
  },
] as const;

const VW = 960;
const VH = 680;

/* ─── Central JCP Platform Hub ─── */
function CentralHub() {
  const cx = 460;
  const cy = 260;
  
  return (
    <g>
      {/* Platform base — isometric hexagonal shape */}
      <polygon
        points={`${cx},${cy - 50} ${cx + 60},${cy - 20} ${cx + 60},${cy + 20} ${cx},${cy + 50} ${cx - 60},${cy + 20} ${cx - 60},${cy - 20}`}
        fill={C.blue} stroke={C.slate900} strokeWidth={2} strokeLinejoin="round"
      />
      {/* Inner glow ring */}
      <polygon
        points={`${cx},${cy - 36} ${cx + 44},${cy - 14} ${cx + 44},${cy + 14} ${cx},${cy + 36} ${cx - 44},${cy + 14} ${cx - 44},${cy - 14}`}
        fill="none" stroke={C.blueLt} strokeWidth={1.5} strokeLinejoin="round" opacity={0.7}
      />
      {/* JCP text */}
      <text x={cx} y={cy + 2} textAnchor="middle" dominantBaseline="middle"
        fill={C.white} fontSize={18} fontWeight={800} fontFamily="Inter, sans-serif"
        letterSpacing={2}>JCP</text>
      {/* Subtle pulse ring */}
      <polygon
        points={`${cx},${cy - 56} ${cx + 66},${cy - 24} ${cx + 66},${cy + 24} ${cx},${cy + 56} ${cx - 66},${cy + 24} ${cx - 66},${cy - 24}`}
        fill="none" stroke={C.blueLt} strokeWidth={1} strokeLinejoin="round" opacity={0.3}
      >
        <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite" />
      </polygon>
      {/* Label */}
      <text x={cx} y={cy - 68} textAnchor="middle"
        fill={C.slate700} fontSize={11} fontWeight={700} fontFamily="Inter, sans-serif"
        letterSpacing={1}>PLATFORM HUB</text>
    </g>
  );
}

/* ─── D2C Storefront — Isometric laptop with shop screen ─── */
function StorefrontStation({ highlighted }: { highlighted: boolean }) {
  const cx = 160;
  const cy = 340;
  
  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 16px ${C.blue})` : "none", transition: "filter 0.3s" }}>
      {/* Laptop base — isometric rectangle */}
      <polygon points={`${cx - 70},${cy + 10} ${cx + 10},${cy + 40} ${cx + 90},${cy + 10} ${cx + 10},${cy - 20}`}
        fill={C.slate200} stroke={C.slate900} strokeWidth={2} strokeLinejoin="round" />
      {/* Laptop screen — back panel */}
      <polygon points={`${cx - 50},${cy - 80} ${cx + 30},${cy - 110} ${cx + 30},${cy - 30} ${cx - 50},${cy}`}
        fill={C.slate700} stroke={C.slate900} strokeWidth={2} strokeLinejoin="round" />
      {/* Screen content area */}
      <polygon points={`${cx - 44},${cy - 74} ${cx + 24},${cy - 102} ${cx + 24},${cy - 36} ${cx - 44},${cy - 8}`}
        fill={C.white} stroke="none" />
      {/* Storefront elements on screen */}
      {/* Header bar */}
      <polygon points={`${cx - 44},${cy - 74} ${cx + 24},${cy - 102} ${cx + 24},${cy - 92} ${cx - 44},${cy - 64}`}
        fill={C.blue} stroke="none" />
      {/* Product grid — 2 small boxes */}
      <polygon points={`${cx - 38},${cy - 56} ${cx - 14},${cy - 68} ${cx - 14},${cy - 52} ${cx - 38},${cy - 40}`}
        fill={C.slate100} stroke={C.slate300} strokeWidth={0.8} />
      <polygon points={`${cx - 8},${cy - 70} ${cx + 18},${cy - 82} ${cx + 18},${cy - 66} ${cx - 8},${cy - 54}`}
        fill={C.slate100} stroke={C.slate300} strokeWidth={0.8} />
      {/* Cart icon — small circle */}
      <circle cx={cx + 16} cy={cy - 97} r={3} fill={C.white} opacity={0.9} />
      
      {/* Shopping bag next to laptop */}
      <g>
        <rect x={cx + 56} y={cy - 30} width={24} height={28} rx={3}
          fill={C.blue} stroke={C.slate900} strokeWidth={1.5} />
        <path d={`M ${cx + 62} ${cy - 30} Q ${cx + 68} ${cy - 42} ${cx + 74} ${cy - 30}`}
          fill="none" stroke={C.slate900} strokeWidth={1.5} />
        <rect x={cx + 60} y={cy - 22} width={16} height={2} rx={1} fill={C.white} opacity={0.5} />
      </g>
      
      {/* Label */}
      <text x={cx + 10} y={cy + 60} textAnchor="middle"
        fill={C.slate700} fontSize={11} fontWeight={700} fontFamily="Inter, sans-serif">
        D2C Storefront
      </text>
    </g>
  );
}

/* ─── Analytics Dashboard — Isometric monitor with charts ─── */
function AnalyticsStation({ highlighted }: { highlighted: boolean }) {
  const cx = 780;
  const cy = 310;
  
  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 16px ${C.teal})` : "none", transition: "filter 0.3s" }}>
      {/* Monitor stand */}
      <rect x={cx - 6} y={cy + 2} width={12} height={20}
        fill={C.slate300} stroke={C.slate900} strokeWidth={1.5} />
      <ellipse cx={cx} cy={cy + 24} rx={20} ry={6}
        fill={C.slate200} stroke={C.slate900} strokeWidth={1.5} />
      
      {/* Monitor body — isometric rectangle */}
      <polygon points={`${cx - 70},${cy - 90} ${cx + 10},${cy - 120} ${cx + 90},${cy - 60} ${cx + 10},${cy - 30}`}
        fill={C.slate700} stroke={C.slate900} strokeWidth={2} strokeLinejoin="round" />
      {/* Screen */}
      <polygon points={`${cx - 62},${cy - 86} ${cx + 6},${cy - 114} ${cx + 82},${cy - 56} ${cx + 14},${cy - 28}`}
        fill={C.slate900} stroke="none" />
      
      {/* Bar chart on screen */}
      {[
        { ox: -40, h: 18, fill: C.tealLt },
        { ox: -22, h: 30, fill: C.teal },
        { ox: -4, h: 22, fill: C.tealLt },
        { ox: 14, h: 38, fill: C.teal },
        { ox: 32, h: 28, fill: C.tealLt },
        { ox: 50, h: 42, fill: C.teal },
      ].map((bar, i) => (
        <rect key={i} x={cx + bar.ox - 6} y={cy - 40 - bar.h - (i * 2.5)}
          width={12} height={bar.h} rx={1}
          fill={bar.fill} opacity={0.9}>
          <animate attributeName="height" values={`${bar.h};${bar.h + 6};${bar.h}`}
            dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
        </rect>
      ))}
      
      {/* Trend line overlay */}
      <polyline
        points={`${cx - 46},${cy - 52} ${cx - 28},${cy - 62} ${cx - 10},${cy - 56} ${cx + 8},${cy - 72} ${cx + 26},${cy - 64} ${cx + 44},${cy - 78} ${cx + 56},${cy - 82}`}
        fill="none" stroke={C.amberLt} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" opacity={0.9}
      />
      
      {/* KPI badge */}
      <g>
        <rect x={cx + 50} y={cy - 20} width={44} height={22} rx={6}
          fill={C.teal} stroke={C.slate900} strokeWidth={1.2} />
        <text x={cx + 72} y={cy - 6} textAnchor="middle"
          fill={C.white} fontSize={9} fontWeight={700} fontFamily="Inter, sans-serif">+24%</text>
      </g>
      
      {/* Label */}
      <text x={cx} y={cy + 48} textAnchor="middle"
        fill={C.slate700} fontSize={11} fontWeight={700} fontFamily="Inter, sans-serif">
        Analytics Dashboard
      </text>
    </g>
  );
}

/* ─── Marketplace Network — Warehouse with connected seller nodes ─── */
function MarketplaceStation({ highlighted }: { highlighted: boolean }) {
  const cx = 460;
  const cy = 530;
  
  return (
    <g style={{ filter: highlighted ? `drop-shadow(0 0 16px ${C.purple})` : "none", transition: "filter 0.3s" }}>
      {/* Central warehouse building */}
      {/* Front face */}
      <polygon points={`${cx - 40},${cy - 30} ${cx},${cy - 50} ${cx},${cy + 10} ${cx - 40},${cy + 30}`}
        fill={C.purpleLt} stroke={C.slate900} strokeWidth={2} strokeLinejoin="round" />
      {/* Right face */}
      <polygon points={`${cx},${cy - 50} ${cx + 40},${cy - 30} ${cx + 40},${cy + 30} ${cx},${cy + 10}`}
        fill={C.purple} stroke={C.slate900} strokeWidth={2} strokeLinejoin="round" />
      {/* Roof */}
      <polygon points={`${cx - 40},${cy - 30} ${cx},${cy - 50} ${cx + 40},${cy - 30} ${cx},${cy - 10}`}
        fill={C.indigoLt} stroke={C.slate900} strokeWidth={2} strokeLinejoin="round" />
      {/* Door */}
      <rect x={cx - 28} y={cy - 10} width={16} height={22} rx={2}
        fill={C.slate700} stroke={C.slate900} strokeWidth={1} />
      {/* Window */}
      <rect x={cx + 10} y={cy - 24} width={14} height={10} rx={1}
        fill={C.amberLt} stroke={C.slate900} strokeWidth={1} opacity={0.8} />
      
      {/* Seller nodes — small circles connected to warehouse */}
      {[
        { x: cx - 90, y: cy + 10, color: C.blue },
        { x: cx - 70, y: cy + 50, color: C.teal },
        { x: cx + 70, y: cy + 50, color: C.amber },
        { x: cx + 90, y: cy + 10, color: C.indigo },
        { x: cx, y: cy + 60, color: C.tealDk },
      ].map((node, i) => (
        <g key={i}>
          {/* Connection line */}
          <line x1={cx} y1={cy + 10} x2={node.x} y2={node.y}
            stroke={C.slate300} strokeWidth={1.5} strokeDasharray="4,3" />
          {/* Seller node */}
          <circle cx={node.x} cy={node.y} r={10}
            fill={C.white} stroke={node.color} strokeWidth={2} />
          {/* Person icon inside */}
          <circle cx={node.x} cy={node.y - 3} r={3} fill={node.color} />
          <path d={`M ${node.x - 5} ${node.y + 5} Q ${node.x} ${node.y + 1} ${node.x + 5} ${node.y + 5}`}
            fill={node.color} stroke="none" />
        </g>
      ))}
      
      {/* Label */}
      <text x={cx} y={cy + 84} textAnchor="middle"
        fill={C.slate700} fontSize={11} fontWeight={700} fontFamily="Inter, sans-serif">
        Marketplace Network
      </text>
    </g>
  );
}

/* ─── Data flow connections from hub to stations ─── */
function DataFlowConnections() {
  const hubX = 460;
  const hubY = 260;
  
  return (
    <g>
      {/* Hub → D2C Storefront (left) */}
      <path
        d={`M ${hubX - 60} ${hubY + 10} C ${hubX - 140} ${hubY + 40}, ${hubX - 200} ${hubY + 60}, 220 320`}
        fill="none" stroke={C.blue} strokeWidth={2} strokeDasharray="8,4" opacity={0.5}
      />
      {/* Animated data packet */}
      <circle r={4} fill={C.blue}>
        <animateMotion
          path={`M ${hubX - 60} ${hubY + 10} C ${hubX - 140} ${hubY + 40}, ${hubX - 200} ${hubY + 60}, 220 320`}
          dur="3s" repeatCount="indefinite" />
      </circle>
      
      {/* Hub → Analytics (right) */}
      <path
        d={`M ${hubX + 60} ${hubY} C ${hubX + 160} ${hubY + 10}, ${hubX + 240} ${hubY + 30}, 740 290`}
        fill="none" stroke={C.teal} strokeWidth={2} strokeDasharray="8,4" opacity={0.5}
      />
      <circle r={4} fill={C.teal}>
        <animateMotion
          path={`M ${hubX + 60} ${hubY} C ${hubX + 160} ${hubY + 10}, ${hubX + 240} ${hubY + 30}, 740 290`}
          dur="3.5s" repeatCount="indefinite" />
      </circle>
      
      {/* Hub → Marketplace (bottom) */}
      <path
        d={`M ${hubX} ${hubY + 50} C ${hubX} ${hubY + 120}, ${hubX} ${hubY + 180}, 460 480`}
        fill="none" stroke={C.purple} strokeWidth={2} strokeDasharray="8,4" opacity={0.5}
      />
      <circle r={4} fill={C.purple}>
        <animateMotion
          path={`M ${hubX} ${hubY + 50} C ${hubX} ${hubY + 120}, ${hubX} ${hubY + 180}, 460 480`}
          dur="4s" repeatCount="indefinite" />
      </circle>
    </g>
  );
}

/* ─── Subtle background ─── */
function Background() {
  return (
    <g>
      {/* Warm radial glow behind hub */}
      <radialGradient id="hubGlow" cx="48%" cy="40%" r="40%">
        <stop offset="0%" stopColor={C.blue} stopOpacity={0.06} />
        <stop offset="100%" stopColor={C.blue} stopOpacity={0} />
      </radialGradient>
      <rect x={0} y={0} width={VW} height={VH} fill="url(#hubGlow)" />
      
      {/* Subtle grid dots — representing data infrastructure */}
      {Array.from({ length: 12 }).map((_, row) =>
        Array.from({ length: 16 }).map((_, col) => (
          <circle key={`${row}-${col}`}
            cx={30 + col * 60} cy={20 + row * 56}
            r={1.2} fill={C.slate300} opacity={0.4} />
        ))
      )}
    </g>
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
        aria-label="JCP Solutions Hub — D2C Storefront, Analytics Dashboard, and Marketplace Network connected through the central JCP platform"
      >
        <Background />
        <DataFlowConnections />
        <StorefrontStation highlighted={activeStation === "d2c"} />
        <AnalyticsStation highlighted={activeStation === "analytics"} />
        <MarketplaceStation highlighted={activeStation === "marketplace"} />
        <CentralHub />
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

        if (scale < 0.55) {
          left = (containerWidth - tooltipW) / 2;
          top = anchorY + 60 * scale;
        }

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
                color: C.slate500,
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
