import React, { useState, useEffect, useRef } from "react";

/* ─── Module Data ─── */
const MODULES = [
  { id: "omnichannel", label: "Omnichannel Retail", icon: "store", color: "#6366F1" },
  { id: "quickcommerce", label: "Quick Commerce", icon: "zap", color: "#06B6D4" },
  { id: "marketplace", label: "Marketplace", icon: "grid", color: "#8B5CF6" },
  { id: "d2c", label: "D2C Commerce", icon: "user", color: "#EC4899" },
  { id: "global", label: "Global Commerce", icon: "globe", color: "#10B981" },
  { id: "oms", label: "Enterprise OMS", icon: "package", color: "#F59E0B" },
];

/* ─── SVG Icon Components ─── */
function ModuleIcon({ type, size = 24 }: { type: string; size?: number }) {
  const half = size / 2;
  const sw = 1.8;
  switch (type) {
    case "store":
      return (
        <g>
          <rect x={half - 8} y={half - 2} width={16} height={11} rx={1.5} fill="none" stroke="currentColor" strokeWidth={sw} />
          <path d={`M${half - 8} ${half - 2} L${half} ${half - 9} L${half + 8} ${half - 2}`} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" />
          <rect x={half - 2} y={half + 3} width={4} height={6} fill="none" stroke="currentColor" strokeWidth={1.3} />
        </g>
      );
    case "zap":
      return (
        <path d={`M${half + 1.5} ${half - 9} L${half - 3.5} ${half + 1} L${half + 1.5} ${half + 1} L${half - 1.5} ${half + 9}`} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
      );
    case "grid":
      return (
        <g>
          {[[-5, -5], [1, -5], [-5, 1], [1, 1]].map(([dx, dy], i) => (
            <rect key={i} x={half + dx} y={half + dy} width={5.5} height={5.5} rx={1} fill="none" stroke="currentColor" strokeWidth={sw} />
          ))}
        </g>
      );
    case "user":
      return (
        <g>
          <circle cx={half} cy={half - 3.5} r={4} fill="none" stroke="currentColor" strokeWidth={sw} />
          <path d={`M${half - 6.5} ${half + 8} C${half - 6.5} ${half + 2} ${half + 6.5} ${half + 2} ${half + 6.5} ${half + 8}`} fill="none" stroke="currentColor" strokeWidth={sw} />
        </g>
      );
    case "globe":
      return (
        <g>
          <circle cx={half} cy={half} r={8} fill="none" stroke="currentColor" strokeWidth={sw} />
          <ellipse cx={half} cy={half} rx={4} ry={8} fill="none" stroke="currentColor" strokeWidth={1} />
          <line x1={half - 8} y1={half} x2={half + 8} y2={half} stroke="currentColor" strokeWidth={1} />
        </g>
      );
    case "package":
      return (
        <g>
          <path d={`M${half} ${half - 8} L${half + 8} ${half - 3.5} L${half + 8} ${half + 4.5} L${half} ${half + 9} L${half - 8} ${half + 4.5} L${half - 8} ${half - 3.5} Z`} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" />
          <line x1={half} y1={half + 9} x2={half} y2={half} stroke="currentColor" strokeWidth={1.3} />
          <line x1={half - 8} y1={half - 3.5} x2={half} y2={half} stroke="currentColor" strokeWidth={1.3} />
          <line x1={half + 8} y1={half - 3.5} x2={half} y2={half} stroke="currentColor" strokeWidth={1.3} />
        </g>
      );
    default:
      return <circle cx={half} cy={half} r={7} fill="none" stroke="currentColor" strokeWidth={sw} />;
  }
}

/* ─── Isometric Block ─── */
function IsoBlock({ x, y, w, depth, topColor, leftColor, rightColor, opacity = 1 }: {
  x: number; y: number; w: number; depth: number; topColor: string; leftColor: string; rightColor: string; opacity?: number;
}) {
  const cos30 = Math.cos(Math.PI / 6);
  const sin30 = Math.sin(Math.PI / 6);
  const topFace = `M${x},${y} L${x + w * cos30},${y + w * sin30} L${x},${y + 2 * w * sin30} L${x - w * cos30},${y + w * sin30} Z`;
  const leftFace = `M${x - w * cos30},${y + w * sin30} L${x},${y + 2 * w * sin30} L${x},${y + 2 * w * sin30 + depth} L${x - w * cos30},${y + w * sin30 + depth} Z`;
  const rightFace = `M${x},${y + 2 * w * sin30} L${x + w * cos30},${y + w * sin30} L${x + w * cos30},${y + w * sin30 + depth} L${x},${y + 2 * w * sin30 + depth} Z`;

  return (
    <g opacity={opacity}>
      <path d={leftFace} fill={leftColor} />
      <path d={rightFace} fill={rightColor} />
      <path d={topFace} fill={topColor} />
      <path d={topFace} fill="none" stroke="white" strokeWidth={0.6} opacity={0.2} />
    </g>
  );
}

/* ─── Animated Connection Line ─── */
function ConnectionLine({ x1, y1, x2, y2, color, delay = 0 }: {
  x1: number; y1: number; x2: number; y2: number; color: string; delay?: number;
}) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5} opacity={0.1} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5} strokeDasharray="6 4" opacity={0.35}>
        <animate attributeName="stroke-dashoffset" from="20" to="0" dur="2s" repeatCount="indefinite" begin={`${delay}s`} />
      </line>
      <circle r={3} fill={color}>
        <animate attributeName="cx" from={x1} to={x2} dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="cy" from={y1} to={y2} dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="opacity" values="0;0.8;0.8;0" dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
      </circle>
    </g>
  );
}

/* ─── Module Node ─── */
function ModuleNode({ cx, cy, mod, hovered, onHover, onLeave }: {
  cx: number; cy: number; mod: typeof MODULES[0]; hovered: string | null; onHover: (id: string) => void; onLeave: () => void;
}) {
  const isHovered = hovered === mod.id;
  const isAnyHovered = hovered !== null;
  const nodeOpacity = isAnyHovered && !isHovered ? 0.45 : 1;
  const scale = isHovered ? 1.05 : 1;

  return (
    <g
      style={{ cursor: 'pointer', transition: 'opacity 0.3s ease', opacity: nodeOpacity }}
      onMouseEnter={() => onHover(mod.id)}
      onMouseLeave={onLeave}
    >
      {/* Hover glow */}
      {isHovered && (
        <circle cx={cx} cy={cy - 8} r={60} fill={mod.color} opacity={0.06}>
          <animate attributeName="r" values="55;65;55" dur="2.5s" repeatCount="indefinite" />
        </circle>
      )}

      {/* Isometric platform */}
      <IsoBlock
        x={cx} y={cy - 16}
        w={42} depth={10}
        topColor={mod.color}
        leftColor={mod.color + "88"}
        rightColor={mod.color + "55"}
        opacity={isHovered ? 1 : 0.8}
      />

      {/* Icon circle */}
      <g transform={`translate(${cx}, ${cy - 22}) scale(${scale})`} style={{ transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)', transformOrigin: '0 0' }}>
        <circle cx={0} cy={0} r={20} fill="white" stroke={mod.color} strokeWidth={2} />
        <g transform="translate(-12, -12)" style={{ color: mod.color }}>
          <ModuleIcon type={mod.icon} size={24} />
        </g>
      </g>

      {/* Label */}
      <text
        x={cx}
        y={cy + 18}
        textAnchor="middle"
        fill="#1E1B4B"
        fontSize={13}
        fontWeight={700}
        fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)"
      >
        {mod.label}
      </text>
    </g>
  );
}

/* ─── Central JCP Hub ─── */
function CenterHub({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      {/* Rotating ring */}
      <circle cx={cx} cy={cy} r={56} fill="none" stroke="url(#hubGradient)" strokeWidth={2} strokeDasharray="8 5" opacity={0.3}>
        <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="25s" repeatCount="indefinite" />
      </circle>

      {/* Inner ring */}
      <circle cx={cx} cy={cy} r={46} fill="none" stroke="url(#hubGradient)" strokeWidth={1} strokeDasharray="3 5" opacity={0.15}>
        <animateTransform attributeName="transform" type="rotate" from={`360 ${cx} ${cy}`} to={`0 ${cx} ${cy}`} dur="18s" repeatCount="indefinite" />
      </circle>

      {/* Glow */}
      <circle cx={cx} cy={cy} r={44} fill="url(#hubRadial)" opacity={0.1}>
        <animate attributeName="r" values="40;48;40" dur="3.5s" repeatCount="indefinite" />
      </circle>

      {/* Isometric platform */}
      <IsoBlock x={cx} y={cy - 24} w={50} depth={14} topColor="#4F46E5" leftColor="#3730A3" rightColor="#6366F1" />

      {/* Logo circle */}
      <circle cx={cx} cy={cy - 30} r={28} fill="white" stroke="#4F46E5" strokeWidth={2.5} />
      <text x={cx} y={cy - 24} textAnchor="middle" fill="#4F46E5" fontSize={20} fontWeight={800} fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)">
        JCP
      </text>

      {/* Label */}
      <text x={cx} y={cy + 20} textAnchor="middle" fill="#1E1B4B" fontSize={12} fontWeight={600} fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)" opacity={0.55}>
        Commerce Hub
      </text>
    </g>
  );
}

/* ─── Main Graphic ─── */
export function SolutionsHubGraphic() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const VW = 900;
  const VH = 600;
  const CX = VW / 2;
  const CY = VH / 2;

  /* 
   * Position modules manually for clean spacing.
   * Top: Omnichannel Retail (center-top)
   * Upper-right: Quick Commerce
   * Lower-right: Marketplace
   * Bottom: D2C Commerce (center-bottom)
   * Lower-left: Global Commerce
   * Upper-left: Enterprise OMS
   */
  const modulePositions = [
    { x: CX, y: CY - 200 },         // Omnichannel Retail — top center
    { x: CX + 240, y: CY - 100 },   // Quick Commerce — upper right
    { x: CX + 240, y: CY + 100 },   // Marketplace — lower right
    { x: CX, y: CY + 200 },         // D2C Commerce — bottom center
    { x: CX - 240, y: CY + 100 },   // Global Commerce — lower left
    { x: CX - 240, y: CY - 100 },   // Enterprise OMS — upper left
  ];

  return (
    <div ref={ref} className="w-full flex items-center justify-center py-4">
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        className="w-full"
        style={{
          maxWidth: '860px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(20px)',
          transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <defs>
          <linearGradient id="hubGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <radialGradient id="hubRadial" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle dot grid background */}
        <pattern id="isoGrid3" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.7" fill="#6366F1" opacity={0.05} />
        </pattern>
        <rect width={VW} height={VH} fill="url(#isoGrid3)" />

        {/* Decorative concentric ellipses */}
        {[140, 200, 270].map((r, i) => (
          <ellipse key={i} cx={CX} cy={CY} rx={r} ry={r * 0.65} fill="none" stroke="#6366F1" strokeWidth={0.5} strokeDasharray="3 6" opacity={0.06 + i * 0.015} />
        ))}

        {/* Connection lines */}
        {modulePositions.map((pos, i) => (
          <ConnectionLine
            key={MODULES[i].id}
            x1={CX} y1={CY}
            x2={pos.x} y2={pos.y}
            color={MODULES[i].color}
            delay={i * 0.5}
          />
        ))}

        {/* Outer ring connections */}
        {modulePositions.map((pos, i) => {
          const next = modulePositions[(i + 1) % modulePositions.length];
          return (
            <line
              key={`ring-${i}`}
              x1={pos.x} y1={pos.y}
              x2={next.x} y2={next.y}
              stroke="#CBD5E1" strokeWidth={0.8} strokeDasharray="3 4" opacity={0.25}
            />
          );
        })}

        {/* Module nodes */}
        {MODULES.map((mod, i) => (
          <ModuleNode
            key={mod.id}
            cx={modulePositions[i].x}
            cy={modulePositions[i].y}
            mod={mod}
            hovered={hovered}
            onHover={setHovered}
            onLeave={() => setHovered(null)}
          />
        ))}

        {/* Center JCP Hub */}
        <CenterHub cx={CX} cy={CY} />
      </svg>
    </div>
  );
}

export default SolutionsHubGraphic;
