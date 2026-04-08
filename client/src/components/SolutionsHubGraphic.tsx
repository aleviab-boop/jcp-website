/**
 * SolutionsHubGraphic — v9 (HTML overlay approach)
 *
 * Static SVG for the isometric art (blocks, lines, center hub).
 * HTML divs absolutely positioned over each module for native hover events.
 * Larger icons (70px) for mobile visibility. Uniform rounded tooltip shape.
 */

import { useState, useRef, useEffect } from "react";

/* ─── Module Data ─── */
const MODULES = [
  { id: "omnichannel", label: "Omnichannel Retail", icon: "🏪", color: "#6366F1", topColor: "#6366F1", leftColor: "#4338CA", rightColor: "#818CF8", desc: "Unified online & offline selling across web, app, and store." },
  { id: "quickcommerce", label: "Quick Commerce", icon: "⚡", color: "#06B6D4", topColor: "#06B6D4", leftColor: "#0891B2", rightColor: "#22D3EE", desc: "10-minute delivery with dark stores and real-time routing." },
  { id: "marketplace", label: "Marketplace", icon: "🏬", color: "#8B5CF6", topColor: "#8B5CF6", leftColor: "#7C3AED", rightColor: "#A78BFA", desc: "Multi-vendor marketplaces with seller onboarding and payouts." },
  { id: "d2c", label: "D2C Commerce", icon: "👤", color: "#EC4899", topColor: "#EC4899", leftColor: "#DB2777", rightColor: "#F472B6", desc: "Direct-to-consumer brands with AI personalisation." },
  { id: "global", label: "Global Commerce", icon: "🌐", color: "#10B981", topColor: "#10B981", leftColor: "#059669", rightColor: "#34D399", desc: "Multi-currency, cross-border logistics and localised checkout." },
  { id: "oms", label: "Enterprise OMS", icon: "📦", color: "#F59E0B", topColor: "#F59E0B", leftColor: "#D97706", rightColor: "#FBBF24", desc: "Intelligent order orchestration across warehouses." },
];

/* ─── Layout constants ─── */
const VW = 900;
const VH = 700;
const CX = VW / 2; // 450
const CY = VH / 2; // 350
const R_H = 230;
const R_V = 195;

/* Module positions in SVG coordinates */
const MODULE_SVG_POSITIONS = [
  { x: CX,        y: CY - R_V,         side: "top" as const },    // Omnichannel Retail
  { x: CX + R_H,  y: CY - R_V * 0.4,   side: "right" as const },  // Quick Commerce
  { x: CX + R_H,  y: CY + R_V * 0.4,   side: "right" as const },  // Marketplace
  { x: CX,        y: CY + R_V,         side: "bottom" as const },  // D2C Commerce
  { x: CX - R_H,  y: CY + R_V * 0.4,   side: "left" as const },   // Global Commerce
  { x: CX - R_H,  y: CY - R_V * 0.4,   side: "left" as const },   // Enterprise OMS
];

/* Convert SVG coords to percentage positions */
const MODULE_POSITIONS = MODULE_SVG_POSITIONS.map(p => ({
  leftPct: (p.x / VW) * 100,
  topPct: (p.y / VH) * 100,
  side: p.side,
}));

/* ─── Isometric Block (SVG) ─── */
function IsoBlock({ x, y, w, depth, topColor, leftColor, rightColor }: {
  x: number; y: number; w: number; depth: number;
  topColor: string; leftColor: string; rightColor: string;
}) {
  const hw = w / 2;
  const top = `${x},${y} ${x + hw},${y + hw * 0.3} ${x},${y + hw * 0.6} ${x - hw},${y + hw * 0.3}`;
  const left = `${x - hw},${y + hw * 0.3} ${x},${y + hw * 0.6} ${x},${y + hw * 0.6 + depth} ${x - hw},${y + hw * 0.3 + depth}`;
  const right = `${x + hw},${y + hw * 0.3} ${x},${y + hw * 0.6} ${x},${y + hw * 0.6 + depth} ${x + hw},${y + hw * 0.3 + depth}`;
  return (
    <g>
      <polygon points={left} fill={leftColor} />
      <polygon points={right} fill={rightColor} />
      <polygon points={top} fill={topColor} />
    </g>
  );
}

/* ─── Connection Line with animated dot (SVG) ─── */
function ConnectionLine({ x1, y1, x2, y2, color, delay }: {
  x1: number; y1: number; x2: number; y2: number; color: string; delay: number;
}) {
  const id = `sol-pulse-${Math.round(x1)}-${Math.round(y1)}-${Math.round(x2)}-${Math.round(y2)}`;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.2} strokeDasharray="5 4" opacity={0.2} />
      <circle r={3} fill={color} opacity={0.5}>
        <animateMotion dur="3.5s" repeatCount="indefinite" begin={`${delay}s`}>
          <mpath xlinkHref={`#${id}`} />
        </animateMotion>
      </circle>
      <path id={id} d={`M${x1},${y1} L${x2},${y2}`} fill="none" stroke="none" />
    </g>
  );
}

/* ─── Static SVG Background ─── */
function StaticSvgBackground({ hoveredIdx }: { hoveredIdx: number | null }) {
  return (
    <svg
      viewBox={`0 0 ${VW} ${VH}`}
      className="w-full h-full"
      style={{ display: "block", pointerEvents: "none" }}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="solHubGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Dot grid */}
      <pattern id="solDotGrid2" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="20" cy="20" r="0.6" fill="#6366F1" opacity={0.04} />
      </pattern>
      <rect width={VW} height={VH} fill="url(#solDotGrid2)" />

      {/* Decorative concentric ellipses */}
      {[160, 240, 320].map((r, i) => (
        <ellipse key={i} cx={CX} cy={CY} rx={r} ry={r * 0.65} fill="none" stroke="#6366F1" strokeWidth={0.5} strokeDasharray="3 6" opacity={0.04 + i * 0.01} />
      ))}

      {/* Connection lines from center to each module */}
      {MODULE_SVG_POSITIONS.map((pos, i) => (
        <ConnectionLine
          key={MODULES[i].id}
          x1={CX} y1={CY}
          x2={pos.x} y2={pos.y}
          color={MODULES[i].color}
          delay={i * 0.5}
        />
      ))}

      {/* Outer ring connections between adjacent modules */}
      {MODULE_SVG_POSITIONS.map((pos, i) => {
        const next = MODULE_SVG_POSITIONS[(i + 1) % MODULE_SVG_POSITIONS.length];
        return (
          <line
            key={`ring-${i}`}
            x1={pos.x} y1={pos.y}
            x2={next.x} y2={next.y}
            stroke="#CBD5E1" strokeWidth={0.6} strokeDasharray="3 5" opacity={0.12}
          />
        );
      })}

      {/* Isometric blocks at each module position */}
      {MODULE_SVG_POSITIONS.map((pos, i) => {
        const mod = MODULES[i];
        const dimmed = hoveredIdx !== null && hoveredIdx !== i;
        return (
          <g key={`block-${i}`} style={{ transition: "opacity 0.3s", opacity: dimmed ? 0.25 : 1 }}>
            <IsoBlock
              x={pos.x} y={pos.y - 14}
              w={50} depth={14}
              topColor={mod.topColor}
              leftColor={mod.leftColor}
              rightColor={mod.rightColor}
            />
          </g>
        );
      })}

      {/* Center JCP Hub */}
      <circle cx={CX} cy={CY} r={60} fill="none" stroke="url(#solHubGrad2)" strokeWidth={1.5} strokeDasharray="6 5" opacity={0.2}>
        <animateTransform attributeName="transform" type="rotate" from={`0 ${CX} ${CY}`} to={`360 ${CX} ${CY}`} dur="25s" repeatCount="indefinite" />
      </circle>
      <circle cx={CX} cy={CY} r={44} fill="#6366F1" opacity={0.06}>
        <animate attributeName="r" values="40;50;40" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <IsoBlock x={CX} y={CY - 24} w={52} depth={16} topColor="#4F46E5" leftColor="#3730A3" rightColor="#6366F1" />
      <circle cx={CX} cy={CY - 30} r={30} fill="white" stroke="#4F46E5" strokeWidth={2.5} />
      <text x={CX} y={CY - 23} textAnchor="middle" fill="#4F46E5" fontSize={20} fontWeight={800} fontFamily='var(--jio-font, "JioType", "Inter", sans-serif)'>
        JCP
      </text>
      <text x={CX} y={CY + 24} textAnchor="middle" fill="#1E1B4B" fontSize={12} fontWeight={600} fontFamily='var(--jio-font, "JioType", "Inter", sans-serif)' opacity={0.45}>
        Commerce Hub
      </text>
    </svg>
  );
}

/* ─── Tooltip Component (uniform shape) ─── */
function Tooltip({ mod, side }: { mod: typeof MODULES[0]; side: string }) {
  /* Uniform tooltip: always 240px wide, consistent rounded-xl shape, arrow on the side facing the icon */
  const tooltipStyle: React.CSSProperties = {
    position: "absolute",
    zIndex: 100,
    width: 240,
  };

  /* Position the tooltip relative to the module overlay div */
  if (side === "top") {
    Object.assign(tooltipStyle, { bottom: "calc(100% + 14px)", left: "50%", transform: "translateX(-50%)" });
  } else if (side === "bottom") {
    Object.assign(tooltipStyle, { top: "calc(100% + 14px)", left: "50%", transform: "translateX(-50%)" });
  } else if (side === "left") {
    Object.assign(tooltipStyle, { right: "calc(100% + 14px)", top: "50%", transform: "translateY(-50%)" });
  } else {
    Object.assign(tooltipStyle, { left: "calc(100% + 14px)", top: "50%", transform: "translateY(-50%)" });
  }

  /* Arrow position */
  const arrowBase: React.CSSProperties = {
    position: "absolute",
    width: 0,
    height: 0,
  };

  let arrowStyle: React.CSSProperties;
  if (side === "top") {
    arrowStyle = {
      ...arrowBase,
      bottom: -6, left: "50%", transform: "translateX(-50%)",
      borderLeft: "7px solid transparent",
      borderRight: "7px solid transparent",
      borderTop: "7px solid rgba(30, 27, 75, 0.95)",
    };
  } else if (side === "bottom") {
    arrowStyle = {
      ...arrowBase,
      top: -6, left: "50%", transform: "translateX(-50%)",
      borderLeft: "7px solid transparent",
      borderRight: "7px solid transparent",
      borderBottom: "7px solid rgba(30, 27, 75, 0.95)",
    };
  } else if (side === "left") {
    arrowStyle = {
      ...arrowBase,
      right: -6, top: "50%", transform: "translateY(-50%)",
      borderTop: "7px solid transparent",
      borderBottom: "7px solid transparent",
      borderLeft: "7px solid rgba(30, 27, 75, 0.95)",
    };
  } else {
    arrowStyle = {
      ...arrowBase,
      left: -6, top: "50%", transform: "translateY(-50%)",
      borderTop: "7px solid transparent",
      borderBottom: "7px solid transparent",
      borderRight: "7px solid rgba(30, 27, 75, 0.95)",
    };
  }

  return (
    <div style={tooltipStyle}>
      <div
        style={{
          background: "rgba(30, 27, 75, 0.95)",
          backdropFilter: "blur(8px)",
          borderRadius: 12,
          padding: "16px 20px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
        }}
      >
        <div style={{ color: mod.color, fontWeight: 700, fontSize: 14, marginBottom: 6, fontFamily: 'var(--jio-font, "JioType", "Inter", sans-serif)' }}>
          {mod.label}
        </div>
        <div style={{ color: "rgba(255,255,255,0.88)", fontSize: 12.5, lineHeight: 1.5, fontFamily: 'var(--jio-font, "JioType", "Inter", sans-serif)' }}>
          {mod.desc}
        </div>
      </div>
      <div style={arrowStyle} />
    </div>
  );
}

/* ─── HTML Module Overlay ─── */
function ModuleOverlay({ mod, pos, isHovered, isAnyHovered, onEnter, onLeave }: {
  mod: typeof MODULES[0];
  pos: { leftPct: number; topPct: number; side: string };
  isHovered: boolean;
  isAnyHovered: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const dimmed = isAnyHovered && !isHovered;

  /* Icon size — 70px for good mobile visibility */
  const iconSize = 70;

  return (
    <div
      className="absolute"
      style={{
        left: `${pos.leftPct}%`,
        top: `${pos.topPct}%`,
        transform: "translate(-50%, -80%)",
        zIndex: isHovered ? 50 : 10,
        cursor: "pointer",
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div
        className="flex flex-col items-center"
        style={{
          transition: "opacity 0.3s ease",
          opacity: dimmed ? 0.25 : 1,
        }}
      >
        {/* Glow effect on hover */}
        {isHovered && (
          <div
            style={{
              position: "absolute",
              width: iconSize + 30,
              height: iconSize + 30,
              top: -(15),
              left: "50%",
              transform: "translateX(-50%)",
              borderRadius: "50%",
              background: `radial-gradient(circle, ${mod.color}25 0%, transparent 70%)`,
              animation: "pulse 2.5s ease-in-out infinite",
              pointerEvents: "none",
            }}
          />
        )}

        {/* Icon circle */}
        <div
          style={{
            width: iconSize,
            height: iconSize,
            borderRadius: "50%",
            background: "white",
            border: `3px solid ${mod.color}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: iconSize * 0.45,
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            transform: isHovered ? "scale(1.12)" : "scale(1)",
            boxShadow: isHovered ? `0 0 24px ${mod.color}40` : "0 2px 10px rgba(0,0,0,0.08)",
            position: "relative",
            zIndex: 2,
          }}
        >
          {mod.icon}
        </div>

        {/* Label — sits below the icon circle + isometric block */}
        <span
          style={{
            marginTop: 32,
            fontSize: 13,
            fontWeight: 700,
            color: "#1E1B4B",
            fontFamily: 'var(--jio-font, "JioType", "Inter", sans-serif)',
            whiteSpace: "nowrap",
            textAlign: "center",
            opacity: isHovered ? 0 : 1,
            transition: "opacity 0.2s ease",
            height: isHovered ? 0 : "auto",
          }}
        >
          {mod.label}
        </span>
      </div>

      {/* Tooltip */}
      {isHovered && <Tooltip mod={mod} side={pos.side} />}
    </div>
  );
}

/* ─── Main Graphic ─── */
export function SolutionsHubGraphic() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={outerRef} className="w-full flex flex-col items-center">
      <div
        className="relative w-full"
        style={{
          maxWidth: 1000,
          opacity: visible ? 1 : 0,
          transform: visible ? "scale(1) translateY(0)" : "scale(0.95) translateY(20px)",
          transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* Aspect ratio container matching SVG viewBox 900:700 */}
        <div className="relative w-full" style={{ paddingBottom: `${(VH / VW) * 100}%` }}>
          {/* Static SVG background layer */}
          <div className="absolute inset-0">
            <StaticSvgBackground hoveredIdx={hovered} />
          </div>

          {/* HTML overlay layer for module nodes */}
          {MODULES.map((mod, i) => (
            <ModuleOverlay
              key={mod.id}
              mod={mod}
              pos={MODULE_POSITIONS[i]}
              isHovered={hovered === i}
              isAnyHovered={hovered !== null}
              onEnter={() => setHovered(i)}
              onLeave={() => setHovered(null)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default SolutionsHubGraphic;
