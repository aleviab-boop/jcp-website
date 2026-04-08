/**
 * SolutionsHubGraphic — v5
 *
 * JCP at center, 6 solution modules around it in a hexagonal layout.
 * Uses foreignObject for tooltips (proper text wrapping).
 * Hit areas are tight circles around each icon for precise hover.
 */

import { useState, useCallback, useRef, useEffect } from "react";

/* ─── Module Data ─── */
const MODULES = [
  { id: "omnichannel", label: "Omnichannel Retail", icon: "store", color: "#6366F1", topColor: "#6366F1", leftColor: "#4338CA", rightColor: "#818CF8", desc: "Unified online & offline selling across web, app, and store." },
  { id: "quickcommerce", label: "Quick Commerce", icon: "zap", color: "#06B6D4", topColor: "#06B6D4", leftColor: "#0891B2", rightColor: "#22D3EE", desc: "10-minute delivery with dark stores and real-time routing." },
  { id: "marketplace", label: "Marketplace", icon: "grid", color: "#8B5CF6", topColor: "#8B5CF6", leftColor: "#7C3AED", rightColor: "#A78BFA", desc: "Multi-vendor marketplaces with seller onboarding and payouts." },
  { id: "d2c", label: "D2C Commerce", icon: "user", color: "#EC4899", topColor: "#EC4899", leftColor: "#DB2777", rightColor: "#F472B6", desc: "Direct-to-consumer brands with AI personalisation." },
  { id: "global", label: "Global Commerce", icon: "globe", color: "#10B981", topColor: "#10B981", leftColor: "#059669", rightColor: "#34D399", desc: "Multi-currency, cross-border logistics and localised checkout." },
  { id: "oms", label: "Enterprise OMS", icon: "package", color: "#F59E0B", topColor: "#F59E0B", leftColor: "#D97706", rightColor: "#FBBF24", desc: "Intelligent order orchestration across warehouses." },
];

/* ─── Layout ─── */
const VW = 900;
const VH = 680;
const CX = VW / 2;
const CY = VH / 2;
const R_H = 240;
const R_V = 200;

interface ModulePos {
  x: number;
  y: number;
  labelSide: "top" | "bottom" | "left" | "right";
}

const MODULE_POSITIONS: ModulePos[] = [
  { x: CX,        y: CY - R_V,         labelSide: "top" },     // Omnichannel Retail
  { x: CX + R_H,  y: CY - R_V * 0.4,   labelSide: "right" },   // Quick Commerce
  { x: CX + R_H,  y: CY + R_V * 0.4,   labelSide: "right" },   // Marketplace
  { x: CX,        y: CY + R_V,         labelSide: "bottom" },  // D2C Commerce
  { x: CX - R_H,  y: CY + R_V * 0.4,   labelSide: "left" },    // Global Commerce
  { x: CX - R_H,  y: CY - R_V * 0.4,   labelSide: "left" },    // Enterprise OMS
];

/* ─── SVG Icon Components ─── */
function ModuleIcon({ type, size = 22 }: { type: string; size?: number }) {
  const half = size / 2;
  const sw = 1.8;
  switch (type) {
    case "store":
      return (
        <g>
          <rect x={half - 7} y={half - 1} width={14} height={9} rx={1.5} fill="none" stroke="currentColor" strokeWidth={sw} />
          <path d={`M${half - 7} ${half - 1} L${half} ${half - 7} L${half + 7} ${half - 1}`} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" />
          <rect x={half - 2} y={half + 3} width={4} height={5} fill="none" stroke="currentColor" strokeWidth={1.2} />
        </g>
      );
    case "zap":
      return (
        <path d={`M${half + 1} ${half - 7} L${half - 3} ${half + 1} L${half + 1} ${half + 1} L${half - 1} ${half + 7}`} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
      );
    case "grid":
      return (
        <g>
          {[[-4, -4], [1, -4], [-4, 1], [1, 1]].map(([dx, dy], i) => (
            <rect key={i} x={half + dx} y={half + dy} width={4.5} height={4.5} rx={1} fill="none" stroke="currentColor" strokeWidth={sw} />
          ))}
        </g>
      );
    case "user":
      return (
        <g>
          <circle cx={half} cy={half - 3} r={3.5} fill="none" stroke="currentColor" strokeWidth={sw} />
          <path d={`M${half - 5.5} ${half + 7} C${half - 5.5} ${half + 2} ${half + 5.5} ${half + 2} ${half + 5.5} ${half + 7}`} fill="none" stroke="currentColor" strokeWidth={sw} />
        </g>
      );
    case "globe":
      return (
        <g>
          <circle cx={half} cy={half} r={7} fill="none" stroke="currentColor" strokeWidth={sw} />
          <ellipse cx={half} cy={half} rx={3.5} ry={7} fill="none" stroke="currentColor" strokeWidth={1} />
          <line x1={half - 7} y1={half} x2={half + 7} y2={half} stroke="currentColor" strokeWidth={1} />
        </g>
      );
    case "package":
      return (
        <g>
          <rect x={half - 6} y={half - 4} width={12} height={10} rx={1.5} fill="none" stroke="currentColor" strokeWidth={sw} />
          <line x1={half - 6} y1={half} x2={half + 6} y2={half} stroke="currentColor" strokeWidth={1} />
          <line x1={half - 2} y1={half - 4} x2={half - 2} y2={half} stroke="currentColor" strokeWidth={1} />
          <line x1={half + 2} y1={half - 4} x2={half + 2} y2={half} stroke="currentColor" strokeWidth={1} />
        </g>
      );
    default:
      return <circle cx={half} cy={half} r={6} fill="none" stroke="currentColor" strokeWidth={sw} />;
  }
}

/* ─── Isometric Block ─── */
function IsoBlock({ x, y, w, depth, topColor, leftColor, rightColor, opacity = 1 }: {
  x: number; y: number; w: number; depth: number;
  topColor: string; leftColor: string; rightColor: string; opacity?: number;
}) {
  const hw = w / 2;
  const top = `${x},${y} ${x + hw},${y + hw * 0.3} ${x},${y + hw * 0.6} ${x - hw},${y + hw * 0.3}`;
  const left = `${x - hw},${y + hw * 0.3} ${x},${y + hw * 0.6} ${x},${y + hw * 0.6 + depth} ${x - hw},${y + hw * 0.3 + depth}`;
  const right = `${x + hw},${y + hw * 0.3} ${x},${y + hw * 0.6} ${x},${y + hw * 0.6 + depth} ${x + hw},${y + hw * 0.3 + depth}`;
  return (
    <g style={{ opacity }}>
      <polygon points={left} fill={leftColor} />
      <polygon points={right} fill={rightColor} />
      <polygon points={top} fill={topColor} />
    </g>
  );
}

/* ─── Connection Line with animated dot ─── */
function ConnectionLine({ x1, y1, x2, y2, color, delay }: {
  x1: number; y1: number; x2: number; y2: number; color: string; delay: number;
}) {
  const id = `sol-pulse-${Math.round(x1)}-${Math.round(y1)}-${Math.round(x2)}-${Math.round(y2)}`;
  return (
    <g pointerEvents="none">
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

/* ─── Central JCP Hub ─── */
function CenterHub({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={cx} cy={cy} r={55} fill="none" stroke="url(#solHubGrad)" strokeWidth={1.5} strokeDasharray="6 5" opacity={0.2}>
        <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="25s" repeatCount="indefinite" />
      </circle>
      <circle cx={cx} cy={cy} r={40} fill="#6366F1" opacity={0.06}>
        <animate attributeName="r" values="36;46;36" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <IsoBlock x={cx} y={cy - 22} w={48} depth={14} topColor="#4F46E5" leftColor="#3730A3" rightColor="#6366F1" />
      <circle cx={cx} cy={cy - 28} r={26} fill="white" stroke="#4F46E5" strokeWidth={2.5} />
      <text x={cx} y={cy - 22} textAnchor="middle" fill="#4F46E5" fontSize={18} fontWeight={800} fontFamily='var(--jio-font, "JioType", "Inter", sans-serif)'>
        JCP
      </text>
      <text x={cx} y={cy + 20} textAnchor="middle" fill="#1E1B4B" fontSize={12} fontWeight={600} fontFamily='var(--jio-font, "JioType", "Inter", sans-serif)' opacity={0.45}>
        Commerce Hub
      </text>
    </g>
  );
}

/* ─── Main Graphic ─── */
export function SolutionsHubGraphic() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const outerRef = useRef<HTMLDivElement>(null);

  const handleHover = useCallback((id: string) => setHovered(id), []);
  const handleLeave = useCallback(() => setHovered(null), []);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* Sort modules so hovered one renders last (on top) */
  const sortedIndices = MODULES.map((_, i) => i).sort((a, b) => {
    if (MODULES[a].id === hovered) return 1;
    if (MODULES[b].id === hovered) return -1;
    return 0;
  });

  return (
    <div ref={outerRef} className="w-full flex flex-col items-center">
      <div className="relative w-full" style={{ maxWidth: 1000 }}>
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          className="w-full"
          style={{
            height: "auto",
            display: "block",
            overflow: "visible",
            opacity: visible ? 1 : 0,
            transform: visible ? "scale(1) translateY(0)" : "scale(0.95) translateY(20px)",
            transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <defs>
            <linearGradient id="solHubGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>

          {/* Subtle dot grid */}
          <pattern id="solDotGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="0.6" fill="#6366F1" opacity={0.04} />
          </pattern>
          <rect width={VW} height={VH} fill="url(#solDotGrid)" />

          {/* Decorative concentric ellipses */}
          {[170, 260, 350].map((r, i) => (
            <ellipse key={i} cx={CX} cy={CY} rx={r} ry={r * 0.65} fill="none" stroke="#6366F1" strokeWidth={0.5} strokeDasharray="3 6" opacity={0.04 + i * 0.01} />
          ))}

          {/* Connection lines from center to each module */}
          {MODULE_POSITIONS.map((pos, i) => (
            <ConnectionLine
              key={MODULES[i].id}
              x1={CX} y1={CY}
              x2={pos.x} y2={pos.y}
              color={MODULES[i].color}
              delay={i * 0.5}
            />
          ))}

          {/* Outer ring connections between adjacent modules */}
          {MODULE_POSITIONS.map((pos, i) => {
            const next = MODULE_POSITIONS[(i + 1) % MODULE_POSITIONS.length];
            return (
              <line
                key={`ring-${i}`}
                x1={pos.x} y1={pos.y}
                x2={next.x} y2={next.y}
                stroke="#CBD5E1" strokeWidth={0.6} strokeDasharray="3 5" opacity={0.12}
                pointerEvents="none"
              />
            );
          })}

          {/* Module nodes — sorted so hovered is on top */}
          {sortedIndices.map((i) => {
            const mod = MODULES[i];
            const pos = MODULE_POSITIONS[i];
            const isHovered = hovered === mod.id;
            const isAnyHovered = hovered !== null;
            const nodeOpacity = isAnyHovered && !isHovered ? 0.3 : 1;

            /* Label position */
            let labelX = pos.x;
            let labelY = pos.y;
            let anchor: "middle" | "start" | "end" = "middle";

            if (pos.labelSide === "top") { labelY = pos.y - 65; }
            else if (pos.labelSide === "bottom") { labelY = pos.y + 58; }
            else if (pos.labelSide === "left") { labelX = pos.x - 60; labelY = pos.y - 6; anchor = "end"; }
            else { labelX = pos.x + 60; labelY = pos.y - 6; anchor = "start"; }

            /* Tooltip position using foreignObject */
            const tooltipW = 240;
            const tooltipH = 70;
            let tooltipX = pos.x - tooltipW / 2;
            let tooltipY = pos.y;

            if (pos.labelSide === "top") {
              tooltipY = pos.y - 155;
            } else if (pos.labelSide === "bottom") {
              tooltipY = pos.y + 70;
            } else if (pos.labelSide === "left") {
              tooltipX = pos.x - tooltipW - 50;
              tooltipY = pos.y - tooltipH / 2;
            } else {
              tooltipX = pos.x + 50;
              tooltipY = pos.y - tooltipH / 2;
            }

            // Clamp within viewBox
            if (tooltipX < 10) tooltipX = 10;
            if (tooltipX + tooltipW > VW - 10) tooltipX = VW - 10 - tooltipW;
            if (tooltipY < 10) tooltipY = 10;
            if (tooltipY + tooltipH > VH - 10) tooltipY = VH - 10 - tooltipH;

            return (
              <g
                key={mod.id}
                style={{ cursor: "pointer", transition: "opacity 0.3s ease", opacity: nodeOpacity }}
                onMouseEnter={() => handleHover(mod.id)}
                onMouseLeave={handleLeave}
              >
                {/* Circular hit area — centered on the icon, radius 40 */}
                <circle
                  cx={pos.x} cy={pos.y - 15}
                  r={40}
                  fill="transparent" stroke="none" pointerEvents="all"
                />

                {/* Hover glow */}
                {isHovered && (
                  <circle cx={pos.x} cy={pos.y - 6} r={50} fill={mod.color} opacity={0.1} pointerEvents="none">
                    <animate attributeName="r" values="45;55;45" dur="2.5s" repeatCount="indefinite" />
                  </circle>
                )}

                {/* Isometric platform */}
                <IsoBlock
                  x={pos.x} y={pos.y - 12}
                  w={40} depth={10}
                  topColor={mod.topColor}
                  leftColor={mod.leftColor}
                  rightColor={mod.rightColor}
                  opacity={isHovered ? 1 : 0.75}
                />

                {/* Icon circle */}
                <circle cx={pos.x} cy={pos.y - 22} r={21} fill="white" stroke={mod.color} strokeWidth={2.2} pointerEvents="none" />
                <g transform={`translate(${pos.x - 11}, ${pos.y - 33})`} style={{ color: mod.color }} pointerEvents="none">
                  <ModuleIcon type={mod.icon} size={22} />
                </g>

                {/* Label */}
                <text
                  x={labelX} y={labelY}
                  textAnchor={anchor}
                  fill="#1E1B4B"
                  fontSize={14}
                  fontWeight={700}
                  fontFamily='var(--jio-font, "JioType", "Inter", sans-serif)'
                  pointerEvents="none"
                >
                  {mod.label}
                </text>

                {/* Tooltip on hover — using foreignObject for text wrapping */}
                {isHovered && (
                  <foreignObject
                    x={tooltipX} y={tooltipY}
                    width={tooltipW} height={tooltipH}
                    pointerEvents="none"
                  >
                    <div
                      style={{
                        background: "rgba(30,27,75,0.92)",
                        border: `1px solid ${mod.color}40`,
                        borderRadius: 10,
                        padding: "10px 14px",
                        boxShadow: `0 8px 24px ${mod.color}20`,
                      }}
                    >
                      <div style={{
                        color: mod.color,
                        fontSize: 13,
                        fontWeight: 700,
                        marginBottom: 4,
                        fontFamily: 'var(--jio-font, "JioType", "Inter", sans-serif)',
                      }}>
                        {mod.label}
                      </div>
                      <div style={{
                        color: "rgba(255,255,255,0.85)",
                        fontSize: 11.5,
                        lineHeight: 1.4,
                        fontFamily: 'var(--jio-font, "JioType", "Inter", sans-serif)',
                      }}>
                        {mod.desc}
                      </div>
                    </div>
                  </foreignObject>
                )}
              </g>
            );
          })}

          {/* Center JCP Hub — always on top */}
          <CenterHub cx={CX} cy={CY} />
        </svg>
      </div>
    </div>
  );
}

export default SolutionsHubGraphic;
