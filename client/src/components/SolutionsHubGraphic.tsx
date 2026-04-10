/**
 * SolutionsHubGraphic — v12
 *
 * Key improvements:
 * 1. All 6 modules placed at equal 60° intervals on a true circle (R=200px).
 * 2. Icon overlay centered exactly on SVG module point (translate -50%,-50%).
 * 3. Label is a SEPARATE absolutely-positioned div, placed below the isometric block.
 * 4. Tooltip appears next to the icon, not below the label.
 * 5. Touch support: tap to toggle tooltip on mobile.
 * 6. Responsive: SVG scales naturally via aspect-ratio container; icon sizes are
 *    proportional to the SVG coordinate space (not fixed px).
 */

import { useState, useRef, useEffect } from "react";

/* ─── Module Data ─── */
const MODULES = [
  { id: "omnichannel", label: "Omnichannel Retail", icon: "🏪", color: "#6366F1", topColor: "#6366F1", leftColor: "#4338CA", rightColor: "#818CF8", desc: "Unified online & offline selling across web, app, and store." },
  { id: "quickcommerce", label: "Quick Commerce",   icon: "⚡", color: "#06B6D4", topColor: "#06B6D4", leftColor: "#0891B2", rightColor: "#22D3EE", desc: "10-minute delivery with dark stores and real-time routing." },
  { id: "marketplace",  label: "Marketplace",       icon: "🏬", color: "#8B5CF6", topColor: "#8B5CF6", leftColor: "#7C3AED", rightColor: "#A78BFA", desc: "Multi-vendor marketplaces with seller onboarding and payouts." },
  { id: "d2c",          label: "D2C Commerce",      icon: "👤", color: "#EC4899", topColor: "#EC4899", leftColor: "#DB2777", rightColor: "#F472B6", desc: "Direct-to-consumer brands with AI personalisation." },
  { id: "global",       label: "Global Commerce",   icon: "🌐", color: "#10B981", topColor: "#10B981", leftColor: "#059669", rightColor: "#34D399", desc: "Multi-currency, cross-border logistics and localised checkout." },
  { id: "oms",          label: "Enterprise OMS",    icon: "📦", color: "#F59E0B", topColor: "#F59E0B", leftColor: "#D97706", rightColor: "#FBBF24", desc: "Intelligent order orchestration across warehouses." },
];

/* ─── Layout constants (SVG coordinate space) ─── */
const VW = 900;
const VH = 700;
const CX = VW / 2;   // 450
const CY = VH / 2;   // 350
const R  = 200;       // equal radius for all 6 modules

/**
 * 6 modules at 60° intervals starting from the top (270° = straight up).
 * Angles: 270°, 330°, 30°, 90°, 150°, 210°  (clockwise from top)
 */
const ANGLES_DEG = [270, 330, 30, 90, 150, 210];

function toRad(deg: number) { return (deg * Math.PI) / 180; }

const MODULE_SVG_POSITIONS = ANGLES_DEG.map((deg) => {
  const rad = toRad(deg);
  const x = CX + R * Math.cos(rad);
  const y = CY + R * Math.sin(rad);
  let side: "top" | "bottom" | "left" | "right";
  if (deg === 270)                    side = "top";
  else if (deg === 90)                side = "bottom";
  else if (deg > 90 && deg < 270)    side = "left";
  else                                side = "right";
  return { x, y, side };
});

/* Convert SVG coords to percentage positions */
const MODULE_POSITIONS = MODULE_SVG_POSITIONS.map(p => ({
  leftPct: (p.x / VW) * 100,
  topPct:  (p.y / VH) * 100,
  side: p.side,
}));

/* ─── Isometric Block (SVG) ─── */
function IsoBlock({ x, y, w, depth, topColor, leftColor, rightColor }: {
  x: number; y: number; w: number; depth: number;
  topColor: string; leftColor: string; rightColor: string;
}) {
  const hw = w / 2;
  const top   = `${x},${y} ${x + hw},${y + hw * 0.3} ${x},${y + hw * 0.6} ${x - hw},${y + hw * 0.3}`;
  const left  = `${x - hw},${y + hw * 0.3} ${x},${y + hw * 0.6} ${x},${y + hw * 0.6 + depth} ${x - hw},${y + hw * 0.3 + depth}`;
  const right = `${x + hw},${y + hw * 0.3} ${x},${y + hw * 0.6} ${x},${y + hw * 0.6 + depth} ${x + hw},${y + hw * 0.3 + depth}`;
  return (
    <g>
      <polygon points={left}  fill={leftColor} />
      <polygon points={right} fill={rightColor} />
      <polygon points={top}   fill={topColor} />
    </g>
  );
}

/* ─── Connection Line with animated dot (SVG) ─── */
function ConnectionLine({ x1, y1, x2, y2, color, delay }: {
  x1: number; y1: number; x2: number; y2: number; color: string; delay: number;
}) {
  const id = `sol-pulse-${Math.round(x2)}-${Math.round(y2)}`;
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
        <linearGradient id="solHubGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#6366F1" />
          <stop offset="50%"  stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Dot grid */}
      <pattern id="solDotGrid3" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="20" cy="20" r="0.6" fill="#6366F1" opacity={0.04} />
      </pattern>
      <rect width={VW} height={VH} fill="url(#solDotGrid3)" />

      {/* Decorative concentric circles */}
      {[130, 200, 270].map((r, i) => (
        <circle key={i} cx={CX} cy={CY} r={r} fill="none" stroke="#6366F1" strokeWidth={0.5} strokeDasharray="3 6" opacity={0.04 + i * 0.01} />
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

      {/* Isometric blocks — pedestal under each icon (+28px below module center) */}
      {MODULE_SVG_POSITIONS.map((pos, i) => {
        const mod = MODULES[i];
        const dimmed = hoveredIdx !== null && hoveredIdx !== i;
        return (
          <g key={`block-${i}`} style={{ transition: "opacity 0.3s", opacity: dimmed ? 0.25 : 1 }}>
            <IsoBlock
              x={pos.x} y={pos.y + 28}
              w={46} depth={13}
              topColor={mod.topColor}
              leftColor={mod.leftColor}
              rightColor={mod.rightColor}
            />
          </g>
        );
      })}

      {/* Center JCP Hub */}
      <circle cx={CX} cy={CY} r={60} fill="none" stroke="url(#solHubGrad3)" strokeWidth={1.5} strokeDasharray="6 5" opacity={0.2}>
        <animateTransform attributeName="transform" type="rotate" from={`0 ${CX} ${CY}`} to={`360 ${CX} ${CY}`} dur="25s" repeatCount="indefinite" />
      </circle>
      <circle cx={CX} cy={CY} r={44} fill="#6366F1" opacity={0.06}>
        <animate attributeName="r" values="40;50;40" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <IsoBlock x={CX} y={CY - 20} w={52} depth={16} topColor="#4F46E5" leftColor="#3730A3" rightColor="#6366F1" />
      <circle cx={CX} cy={CY - 26} r={30} fill="white" stroke="#4F46E5" strokeWidth={2.5} />
      <text x={CX} y={CY - 19} textAnchor="middle" fill="#4F46E5" fontSize={20} fontWeight={800} fontFamily='var(--jio-font, "JioType", "Inter", sans-serif)'>
        JCP
      </text>
      <text x={CX} y={CY + 26} textAnchor="middle" fill="#1E1B4B" fontSize={12} fontWeight={600} fontFamily='var(--jio-font, "JioType", "Inter", sans-serif)' opacity={0.45}>
        Commerce Hub
      </text>
    </svg>
  );
}

/* ─── Tooltip ─── */
function Tooltip({ mod, side, scale = 1 }: { mod: typeof MODULES[0]; side: string; scale?: number }) {
  const GAP = 12;
  const ICON = Math.max(32, Math.round(70 * scale));
  // On small screens (scale < 0.5), flip right-side tooltips to left to avoid overflow
  const effectiveSide = (side === "right" && scale < 0.55) ? "left" : side;
  // Tooltip width: narrower on small screens
  const tooltipWidth = scale < 0.45 ? 150 : 190;

  const base: React.CSSProperties = {
    position: "absolute",
    zIndex: 100,
    width: tooltipWidth,
    pointerEvents: "none",
    // Prevent overflow beyond viewport
    maxWidth: "calc(100vw - 32px)",
  };

  let tooltipStyle: React.CSSProperties;
  if (effectiveSide === "top") {
    tooltipStyle = { ...base, bottom: ICON + GAP, left: "50%", transform: "translateX(-50%)" };
  } else if (effectiveSide === "bottom") {
    tooltipStyle = { ...base, top: ICON + GAP, left: "50%", transform: "translateX(-50%)" };
  } else if (effectiveSide === "right") {
    tooltipStyle = { ...base, left: ICON + GAP, top: "50%", transform: "translateY(-50%)" };
  } else {
    tooltipStyle = { ...base, right: ICON + GAP, top: "50%", transform: "translateY(-50%)" };
  }

  const arrowBase: React.CSSProperties = { position: "absolute", width: 0, height: 0 };
  let arrowStyle: React.CSSProperties;
  if (side === "top") {
    arrowStyle = { ...arrowBase, bottom: -6, left: "50%", transform: "translateX(-50%)", borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderTop: "7px solid rgba(30,27,75,0.95)" };
  } else if (side === "bottom") {
    arrowStyle = { ...arrowBase, top: -6, left: "50%", transform: "translateX(-50%)", borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderBottom: "7px solid rgba(30,27,75,0.95)" };
  } else if (side === "left") {
    arrowStyle = { ...arrowBase, right: -6, top: "50%", transform: "translateY(-50%)", borderTop: "7px solid transparent", borderBottom: "7px solid transparent", borderLeft: "7px solid rgba(30,27,75,0.95)" };
  } else {
    arrowStyle = { ...arrowBase, left: -6, top: "50%", transform: "translateY(-50%)", borderTop: "7px solid transparent", borderBottom: "7px solid transparent", borderRight: "7px solid rgba(30,27,75,0.95)" };
  }

  return (
    <div style={tooltipStyle}>
      <div style={{ background: "rgba(30,27,75,0.95)", backdropFilter: "blur(8px)", borderRadius: 12, padding: "12px 16px", boxShadow: "0 8px 32px rgba(0,0,0,0.18)" }}>
        <div style={{ color: mod.color, fontWeight: 700, fontSize: 13, marginBottom: 5, fontFamily: 'var(--jio-font,"JioType","Inter",sans-serif)' }}>{mod.label}</div>
        <div style={{ color: "rgba(255,255,255,0.88)", fontSize: 12, lineHeight: 1.5, fontFamily: 'var(--jio-font,"JioType","Inter",sans-serif)' }}>{mod.desc}</div>
      </div>
      <div style={arrowStyle} />
    </div>
  );
}

/* ─── Module Overlay ─── */
function ModuleOverlay({ mod, pos, svgPos, isHovered, isAnyHovered, onEnter, onLeave, onTap, scale = 1, suppressTooltip = false }: {
  mod: typeof MODULES[0];
  pos: { leftPct: number; topPct: number; side: string };
  svgPos: { x: number; y: number };
  isHovered: boolean;
  isAnyHovered: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onTap: () => void;
  scale?: number;
  suppressTooltip?: boolean;
}) {
  const dimmed = isAnyHovered && !isHovered;
  // Scale icon size proportionally: 70px at full 900px width, min 32px on small screens
  const iconSize = Math.max(32, Math.round(70 * scale));

  // Block bottom in SVG coords: block drawn at svgPos.y + 28, w=46, depth=13
  // blockBottom ≈ (svgPos.y + 28) + (23*0.6) + 13 = svgPos.y + 54.8 ≈ svgPos.y + 55
  // Add 8px breathing room below block
  const blockBottomSvgY = svgPos.y + 55 + 8;
  const labelTopPct = (blockBottomSvgY / VH) * 100;

  return (
    <>
      {/* Icon circle — centered on the SVG module point */}
      <div
        className="absolute"
        style={{
          left: `${pos.leftPct}%`,
          top: `${pos.topPct}%`,
          transform: "translate(-50%, -50%)",
          zIndex: isHovered ? 50 : 10,
          cursor: "pointer",
          width: iconSize,
          height: iconSize,
          // Expand touch target on mobile
          WebkitTapHighlightColor: "transparent",
        }}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onTouchStart={(e) => { e.preventDefault(); onTap(); }}
      >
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
            transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.3s ease",
            transform: isHovered ? "scale(1.12)" : "scale(1)",
            boxShadow: isHovered ? `0 0 24px ${mod.color}40` : "0 2px 10px rgba(0,0,0,0.08)",
            opacity: dimmed ? 0.25 : 1,
            position: "relative",
          }}
        >
          {mod.icon}
          {/* Glow ring on hover/active */}
          {isHovered && (
            <div
              style={{
                position: "absolute",
                inset: -12,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${mod.color}20 0%, transparent 70%)`,
                animation: "pulse 2.5s ease-in-out infinite",
                pointerEvents: "none",
              }}
            />
          )}
        </div>

        {/* Tooltip anchored to icon — hidden on mobile (suppressTooltip), shown via panel below graphic */}
        {isHovered && !suppressTooltip && <Tooltip mod={mod} side={pos.side} scale={scale} />}
      </div>

      {/* Label — absolutely positioned below the isometric block */}
      {!isHovered && (
        <div
          className="absolute"
          style={{
            left: `${pos.leftPct}%`,
            top: `${labelTopPct}%`,
            transform: "translate(-50%, 0)",
            zIndex: 8,
            pointerEvents: "none",
            opacity: dimmed ? 0.25 : 1,
            transition: "opacity 0.3s ease",
          }}
        >
          <span
            style={{
              fontSize: Math.max(8, Math.round(11 * scale)),
              fontWeight: 700,
              color: "#1E1B4B",
              fontFamily: 'var(--jio-font,"JioType","Inter",sans-serif)',
              whiteSpace: "nowrap",
              textAlign: "center",
              display: "block",
              lineHeight: 1.3,
            }}
          >
            {mod.label}
          </span>
        </div>
      )}
    </>
  );
}

/* ─── Main Graphic ─── */
export function SolutionsHubGraphic() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [containerWidth, setContainerWidth] = useState(900);
  const outerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track container width for responsive icon scaling
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width || 900);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Scale factor: ratio of actual rendered width to SVG viewBox width
  const scale = Math.min(containerWidth / VW, 1);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Close tooltip when tapping outside (mobile)
  useEffect(() => {
    if (hovered === null) return;
    const handler = (e: TouchEvent) => {
      const target = e.target as Element;
      if (!outerRef.current?.contains(target)) setHovered(null);
    };
    document.addEventListener('touchstart', handler, { passive: true });
    return () => document.removeEventListener('touchstart', handler);
  }, [hovered]);

  const isMobile = scale < 0.55;
  const activeModule = hovered !== null ? MODULES[hovered] : null;

  return (
    <div ref={outerRef} className="w-full flex flex-col items-center">
      <div
        ref={containerRef}
        className="relative w-full"
        style={{
          maxWidth: 900,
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

          {/* HTML overlay layer — one icon + one label per module */}
          {MODULES.map((mod, i) => (
            <ModuleOverlay
              key={mod.id}
              mod={mod}
              pos={MODULE_POSITIONS[i]}
              svgPos={MODULE_SVG_POSITIONS[i]}
              isHovered={hovered === i}
              isAnyHovered={hovered !== null}
              onEnter={() => setHovered(i)}
              onLeave={() => setHovered(null)}
              onTap={() => setHovered(prev => prev === i ? null : i)}
              scale={scale}
              suppressTooltip={isMobile}
            />
          ))}
        </div>

        {/* Mobile info panel — shown below the graphic instead of floating tooltip */}
        {isMobile && (
          <div
            style={{
              minHeight: 72,
              marginTop: 8,
              transition: "opacity 0.2s ease",
              opacity: activeModule ? 1 : 0,
            }}
          >
            {activeModule && (
              <div
                style={{
                  background: "rgba(30,27,75,0.95)",
                  backdropFilter: "blur(8px)",
                  borderRadius: 12,
                  padding: "12px 16px",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
                  margin: "0 8px",
                }}
              >
                <div style={{ color: activeModule.color, fontWeight: 700, fontSize: 13, marginBottom: 5, fontFamily: 'var(--jio-font,"JioType","Inter",sans-serif)' }}>
                  {activeModule.label}
                </div>
                <div style={{ color: "rgba(255,255,255,0.88)", fontSize: 12, lineHeight: 1.5, fontFamily: 'var(--jio-font,"JioType","Inter",sans-serif)' }}>
                  {activeModule.desc}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SolutionsHubGraphic;
