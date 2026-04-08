import React, { useState, useEffect, useRef } from "react";

/* ─── Module Data ─── */
const MODULES = [
  { id: "omnichannel", label: "Omnichannel\nRetail", icon: "store", color: "#6366F1", desc: "Unify online & offline channels" },
  { id: "quickcommerce", label: "Quick\nCommerce", icon: "zap", color: "#06B6D4", desc: "10-minute delivery at scale" },
  { id: "marketplace", label: "Marketplace", icon: "grid", color: "#8B5CF6", desc: "Multi-vendor marketplaces" },
  { id: "d2c", label: "D2C\nCommerce", icon: "user", color: "#EC4899", desc: "Direct-to-consumer brands" },
  { id: "global", label: "Global\nCommerce", icon: "globe", color: "#10B981", desc: "Multi-currency, cross-border" },
  { id: "oms", label: "Enterprise\nOMS", icon: "package", color: "#F59E0B", desc: "Intelligent order routing" },
];

/* ─── Isometric transform helpers ─── */
// Standard isometric: 30° angle, x-axis goes right-down, y-axis goes left-down
const ISO_ANGLE = Math.PI / 6; // 30 degrees
const cos30 = Math.cos(ISO_ANGLE);
const sin30 = Math.sin(ISO_ANGLE);

function isoProject(gridX: number, gridY: number, gridZ: number = 0) {
  const screenX = (gridX - gridY) * cos30;
  const screenY = (gridX + gridY) * sin30 - gridZ;
  return { x: screenX, y: screenY };
}

/* ─── SVG Icon paths ─── */
function ModuleIcon({ type, size = 20 }: { type: string; size?: number }) {
  const s = size;
  const half = s / 2;
  switch (type) {
    case "store":
      return (
        <g>
          <rect x={half - 7} y={half - 3} width={14} height={10} rx={1} fill="none" stroke="currentColor" strokeWidth={1.5} />
          <path d={`M${half - 7} ${half - 3} L${half} ${half - 8} L${half + 7} ${half - 3}`} fill="none" stroke="currentColor" strokeWidth={1.5} />
          <rect x={half - 2} y={half + 2} width={4} height={5} fill="none" stroke="currentColor" strokeWidth={1.2} />
        </g>
      );
    case "zap":
      return (
        <g>
          <path d={`M${half + 1} ${half - 8} L${half - 3} ${half + 1} L${half + 1} ${half + 1} L${half - 1} ${half + 8}`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "grid":
      return (
        <g>
          {[[-4, -4], [2, -4], [-4, 2], [2, 2]].map(([dx, dy], i) => (
            <rect key={i} x={half + dx} y={half + dy} width={5} height={5} rx={1} fill="none" stroke="currentColor" strokeWidth={1.4} />
          ))}
        </g>
      );
    case "user":
      return (
        <g>
          <circle cx={half} cy={half - 3} r={3.5} fill="none" stroke="currentColor" strokeWidth={1.5} />
          <path d={`M${half - 6} ${half + 7} C${half - 6} ${half + 2} ${half + 6} ${half + 2} ${half + 6} ${half + 7}`} fill="none" stroke="currentColor" strokeWidth={1.5} />
        </g>
      );
    case "globe":
      return (
        <g>
          <circle cx={half} cy={half} r={7} fill="none" stroke="currentColor" strokeWidth={1.5} />
          <ellipse cx={half} cy={half} rx={3.5} ry={7} fill="none" stroke="currentColor" strokeWidth={1} />
          <line x1={half - 7} y1={half} x2={half + 7} y2={half} stroke="currentColor" strokeWidth={1} />
        </g>
      );
    case "package":
      return (
        <g>
          <path d={`M${half} ${half - 7} L${half + 7} ${half - 3} L${half + 7} ${half + 4} L${half} ${half + 8} L${half - 7} ${half + 4} L${half - 7} ${half - 3} Z`} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
          <line x1={half} y1={half + 8} x2={half} y2={half} stroke="currentColor" strokeWidth={1.3} />
          <line x1={half - 7} y1={half - 3} x2={half} y2={half} stroke="currentColor" strokeWidth={1.3} />
          <line x1={half + 7} y1={half - 3} x2={half} y2={half} stroke="currentColor" strokeWidth={1.3} />
        </g>
      );
    default:
      return <circle cx={half} cy={half} r={6} fill="none" stroke="currentColor" strokeWidth={1.5} />;
  }
}

/* ─── Isometric Block (3D box) ─── */
function IsoBlock({ x, y, w, h, depth, color, opacity = 1 }: { x: number; y: number; w: number; h: number; depth: number; color: string; opacity?: number }) {
  // Top face
  const topFace = `M${x},${y} L${x + w * cos30},${y + w * sin30} L${x},${y + 2 * w * sin30} L${x - w * cos30},${y + w * sin30} Z`;
  // Left face
  const leftFace = `M${x - w * cos30},${y + w * sin30} L${x},${y + 2 * w * sin30} L${x},${y + 2 * w * sin30 + depth} L${x - w * cos30},${y + w * sin30 + depth} Z`;
  // Right face
  const rightFace = `M${x},${y + 2 * w * sin30} L${x + w * cos30},${y + w * sin30} L${x + w * cos30},${y + w * sin30 + depth} L${x},${y + 2 * w * sin30 + depth} Z`;

  return (
    <g opacity={opacity}>
      <path d={leftFace} fill={color} opacity={0.6} />
      <path d={rightFace} fill={color} opacity={0.4} />
      <path d={topFace} fill={color} opacity={0.85} />
      <path d={topFace} fill="none" stroke="white" strokeWidth={0.5} opacity={0.3} />
    </g>
  );
}

/* ─── Animated Connection Line ─── */
function ConnectionLine({ x1, y1, x2, y2, color, delay = 0 }: { x1: number; y1: number; x2: number; y2: number; color: string; delay?: number }) {
  const id = `flow-${x1}-${y1}-${x2}-${y2}`.replace(/\./g, '_');
  return (
    <g>
      {/* Base line */}
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5} opacity={0.2} />
      {/* Animated dashed line */}
      <line
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke={color}
        strokeWidth={1.5}
        strokeDasharray="6 4"
        opacity={0.5}
      >
        <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.5s" repeatCount="indefinite" begin={`${delay}s`} />
      </line>
      {/* Glowing pulse dot traveling along the line */}
      <circle r={3} fill={color} opacity={0.8}>
        <animate attributeName="cx" from={x1} to={x2} dur="2.5s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="cy" from={y1} to={y2} dur="2.5s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="opacity" values="0;0.9;0.9;0" dur="2.5s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="r" values="2;3.5;2" dur="2.5s" repeatCount="indefinite" begin={`${delay}s`} />
      </circle>
      {/* Glow filter for the dot */}
      <circle r={6} fill={color} opacity={0.15}>
        <animate attributeName="cx" from={x1} to={x2} dur="2.5s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="cy" from={y1} to={y2} dur="2.5s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="opacity" values="0;0.2;0.2;0" dur="2.5s" repeatCount="indefinite" begin={`${delay}s`} />
      </circle>
    </g>
  );
}

/* ─── Module Node ─── */
function ModuleNode({ cx, cy, mod, index, hovered, onHover, onLeave }: {
  cx: number; cy: number; mod: typeof MODULES[0]; index: number; hovered: string | null; onHover: (id: string) => void; onLeave: () => void;
}) {
  const isHovered = hovered === mod.id;
  const isAnyHovered = hovered !== null;
  const nodeOpacity = isAnyHovered && !isHovered ? 0.5 : 1;
  const scale = isHovered ? 1.08 : 1;
  const lines = mod.label.split('\n');

  return (
    <g
      style={{ cursor: 'pointer', transition: 'opacity 0.3s, transform 0.3s', opacity: nodeOpacity }}
      onMouseEnter={() => onHover(mod.id)}
      onMouseLeave={onLeave}
    >
      {/* Glow behind node on hover */}
      {isHovered && (
        <circle cx={cx} cy={cy} r={52} fill={mod.color} opacity={0.12}>
          <animate attributeName="r" values="48;55;48" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.08;0.15;0.08" dur="2s" repeatCount="indefinite" />
        </circle>
      )}

      {/* Isometric platform base */}
      <IsoBlock x={cx} y={cy - 18} w={38} h={38} depth={8} color={mod.color} opacity={isHovered ? 1 : 0.85} />

      {/* Icon circle on top of the platform */}
      <g transform={`translate(${cx}, ${cy - 22}) scale(${scale})`} style={{ transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)', transformOrigin: '0 0' }}>
        <circle cx={0} cy={0} r={18} fill="white" stroke={mod.color} strokeWidth={2} opacity={0.95} />
        <g transform="translate(-10, -10)" style={{ color: mod.color }}>
          <ModuleIcon type={mod.icon} size={20} />
        </g>
      </g>

      {/* Label below the platform */}
      {lines.map((line, li) => (
        <text
          key={li}
          x={cx}
          y={cy + 16 + li * 14}
          textAnchor="middle"
          fill="#1E1B4B"
          fontSize={11}
          fontWeight={600}
          fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)"
          style={{ transition: 'fill 0.3s' }}
        >
          {line}
        </text>
      ))}

      {/* Hover tooltip with description */}
      {isHovered && (
        <g style={{ animation: 'fadeInTooltip 0.25s ease-out both' }}>
          <rect x={cx - 75} y={cy - 62} width={150} height={28} rx={6} fill="white" stroke={mod.color} strokeWidth={1} opacity={0.95} />
          <text x={cx} y={cy - 44} textAnchor="middle" fill="#374151" fontSize={10} fontWeight={500} fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)">
            {mod.desc}
          </text>
        </g>
      )}
    </g>
  );
}

/* ─── Central JCP Hub ─── */
function CenterHub({ cx, cy, hovered }: { cx: number; cy: number; hovered: string | null }) {
  const isAnyHovered = hovered !== null;
  return (
    <g>
      {/* Outer rotating ring */}
      <g style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle cx={cx} cy={cy} r={48} fill="none" stroke="url(#hubGradient)" strokeWidth={2} strokeDasharray="8 4" opacity={0.4}>
          <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="20s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Pulsing glow */}
      <circle cx={cx} cy={cy} r={42} fill="url(#hubRadial)" opacity={0.15}>
        <animate attributeName="r" values="38;44;38" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.1;0.2;0.1" dur="3s" repeatCount="indefinite" />
      </circle>

      {/* Main isometric platform */}
      <IsoBlock x={cx} y={cy - 22} w={44} h={44} depth={12} color="#4F46E5" />

      {/* JCP logo circle */}
      <circle cx={cx} cy={cy - 26} r={24} fill="white" stroke="#4F46E5" strokeWidth={2.5} />
      <text x={cx} y={cy - 22} textAnchor="middle" fill="#4F46E5" fontSize={16} fontWeight={800} fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)">
        JCP
      </text>

      {/* Label */}
      <text x={cx} y={cy + 18} textAnchor="middle" fill="#1E1B4B" fontSize={10} fontWeight={600} fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)" opacity={0.7}>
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
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Center of the SVG
  const CX = 400;
  const CY = 280;

  // Module positions in a hexagonal arrangement around center
  const radius = 170;
  const modulePositions = MODULES.map((_, i) => {
    const angle = (i * 60 - 90) * (Math.PI / 180); // Start from top, go clockwise
    return {
      x: CX + radius * Math.cos(angle),
      y: CY + radius * Math.sin(angle) * 0.6, // Compress Y for isometric feel
    };
  });

  return (
    <div ref={ref} className="w-full flex items-center justify-center" style={{ minHeight: 520 }}>
      <svg
        viewBox="0 0 800 560"
        className="w-full max-w-4xl"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(30px)',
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
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background subtle grid */}
        <pattern id="isoGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.8" fill="#6366F1" opacity="0.08" />
        </pattern>
        <rect width="800" height="560" fill="url(#isoGrid)" />

        {/* Connection lines from center to each module */}
        {modulePositions.map((pos, i) => (
          <ConnectionLine
            key={MODULES[i].id}
            x1={CX}
            y1={CY}
            x2={pos.x}
            y2={pos.y}
            color={MODULES[i].color}
            delay={i * 0.4}
          />
        ))}

        {/* Outer ring connections between adjacent modules */}
        {modulePositions.map((pos, i) => {
          const next = modulePositions[(i + 1) % modulePositions.length];
          return (
            <line
              key={`ring-${i}`}
              x1={pos.x}
              y1={pos.y}
              x2={next.x}
              y2={next.y}
              stroke="#E5E7EB"
              strokeWidth={1}
              strokeDasharray="3 3"
              opacity={0.4}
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
            index={i}
            hovered={hovered}
            onHover={setHovered}
            onLeave={() => setHovered(null)}
          />
        ))}

        {/* Center JCP Hub (rendered last to be on top) */}
        <CenterHub cx={CX} cy={CY} hovered={hovered} />

        <style>{`
          @keyframes fadeInTooltip {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </svg>
    </div>
  );
}

export default SolutionsHubGraphic;
