import React, { useState, useEffect, useRef } from "react";

/* ─── Module Data ─── */
const MODULES = [
  { id: "omnichannel", label: "Omnichannel Retail", icon: "store", color: "#6366F1", gradient: ["#6366F1", "#818CF8"], desc: "Unify online & offline channels with a single commerce platform", stats: "200+ stores" },
  { id: "quickcommerce", label: "Quick Commerce", icon: "zap", color: "#06B6D4", gradient: ["#06B6D4", "#22D3EE"], desc: "10-minute delivery with dark stores & real-time routing", stats: "10 min avg" },
  { id: "marketplace", label: "Marketplace", icon: "grid", color: "#8B5CF6", gradient: ["#8B5CF6", "#A78BFA"], desc: "Multi-vendor marketplaces with seller onboarding & payouts", stats: "5000+ sellers" },
  { id: "d2c", label: "D2C Commerce", icon: "user", color: "#EC4899", gradient: ["#EC4899", "#F472B6"], desc: "Direct-to-consumer brands with AI personalisation", stats: "3.2x conversion" },
  { id: "global", label: "Global Commerce", icon: "globe", color: "#10B981", gradient: ["#10B981", "#34D399"], desc: "Multi-currency, cross-border with localised checkout", stats: "50+ countries" },
  { id: "oms", label: "Enterprise OMS", icon: "package", color: "#F59E0B", gradient: ["#F59E0B", "#FBBF24"], desc: "Intelligent order routing across warehouses & dark stores", stats: "1B+ orders" },
];

/* ─── SVG Icon Components (larger, bolder) ─── */
function ModuleIcon({ type, size = 28 }: { type: string; size?: number }) {
  const s = size;
  const half = s / 2;
  const sw = 2;
  switch (type) {
    case "store":
      return (
        <g>
          <rect x={half - 9} y={half - 3} width={18} height={13} rx={1.5} fill="none" stroke="currentColor" strokeWidth={sw} />
          <path d={`M${half - 9} ${half - 3} L${half} ${half - 10} L${half + 9} ${half - 3}`} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" />
          <rect x={half - 2.5} y={half + 3} width={5} height={7} fill="none" stroke="currentColor" strokeWidth={1.5} />
        </g>
      );
    case "zap":
      return (
        <g>
          <path d={`M${half + 2} ${half - 10} L${half - 4} ${half + 1} L${half + 2} ${half + 1} L${half - 2} ${half + 10}`} fill="none" stroke="currentColor" strokeWidth={sw + 0.3} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "grid":
      return (
        <g>
          {[[-5, -5], [2, -5], [-5, 2], [2, 2]].map(([dx, dy], i) => (
            <rect key={i} x={half + dx} y={half + dy} width={6} height={6} rx={1.2} fill="none" stroke="currentColor" strokeWidth={sw} />
          ))}
        </g>
      );
    case "user":
      return (
        <g>
          <circle cx={half} cy={half - 4} r={4.5} fill="none" stroke="currentColor" strokeWidth={sw} />
          <path d={`M${half - 7} ${half + 9} C${half - 7} ${half + 2} ${half + 7} ${half + 2} ${half + 7} ${half + 9}`} fill="none" stroke="currentColor" strokeWidth={sw} />
        </g>
      );
    case "globe":
      return (
        <g>
          <circle cx={half} cy={half} r={9} fill="none" stroke="currentColor" strokeWidth={sw} />
          <ellipse cx={half} cy={half} rx={4.5} ry={9} fill="none" stroke="currentColor" strokeWidth={1.2} />
          <line x1={half - 9} y1={half} x2={half + 9} y2={half} stroke="currentColor" strokeWidth={1.2} />
          <line x1={half - 8} y1={half - 5} x2={half + 8} y2={half - 5} stroke="currentColor" strokeWidth={0.8} opacity={0.6} />
          <line x1={half - 8} y1={half + 5} x2={half + 8} y2={half + 5} stroke="currentColor" strokeWidth={0.8} opacity={0.6} />
        </g>
      );
    case "package":
      return (
        <g>
          <path d={`M${half} ${half - 9} L${half + 9} ${half - 4} L${half + 9} ${half + 5} L${half} ${half + 10} L${half - 9} ${half + 5} L${half - 9} ${half - 4} Z`} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" />
          <line x1={half} y1={half + 10} x2={half} y2={half} stroke="currentColor" strokeWidth={1.5} />
          <line x1={half - 9} y1={half - 4} x2={half} y2={half} stroke="currentColor" strokeWidth={1.5} />
          <line x1={half + 9} y1={half - 4} x2={half} y2={half} stroke="currentColor" strokeWidth={1.5} />
        </g>
      );
    default:
      return <circle cx={half} cy={half} r={8} fill="none" stroke="currentColor" strokeWidth={sw} />;
  }
}

/* ─── Large Isometric Block (3D box with gradient) ─── */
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
      <path d={topFace} fill="none" stroke="white" strokeWidth={0.8} opacity={0.25} />
    </g>
  );
}

/* ─── Floating Mini UI Card ─── */
function FloatingCard({ x, y, w, h, delay, color }: { x: number; y: number; w: number; h: number; delay: number; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill="white" stroke={color} strokeWidth={0.8} opacity={0.7}>
        <animate attributeName="y" values={`${y};${y - 4};${y}`} dur="4s" begin={`${delay}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0.85;0.6" dur="4s" begin={`${delay}s`} repeatCount="indefinite" />
      </rect>
      {/* Mini bar chart inside */}
      {[0, 1, 2, 3].map(i => (
        <rect key={i} x={x + 4 + i * (w / 5)} y={y + h - 4 - (i + 1) * 3} width={w / 7} height={(i + 1) * 3} rx={1} fill={color} opacity={0.4}>
          <animate attributeName="y" values={`${y + h - 4 - (i + 1) * 3};${y + h - 4 - (i + 1) * 3 - 4};${y + h - 4 - (i + 1) * 3}`} dur="4s" begin={`${delay}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </g>
  );
}

/* ─── Animated Connection Line (thicker, more visible) ─── */
function ConnectionLine({ x1, y1, x2, y2, color, delay = 0 }: {
  x1: number; y1: number; x2: number; y2: number; color: string; delay?: number;
}) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2} opacity={0.12} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2} strokeDasharray="8 5" opacity={0.4}>
        <animate attributeName="stroke-dashoffset" from="26" to="0" dur="2s" repeatCount="indefinite" begin={`${delay}s`} />
      </line>
      {/* Traveling pulse dot */}
      <circle r={4} fill={color} opacity={0.9}>
        <animate attributeName="cx" from={x1} to={x2} dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="cy" from={y1} to={y2} dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="r" values="2;5;2" dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
      </circle>
      {/* Glow halo */}
      <circle r={10} fill={color} opacity={0.1}>
        <animate attributeName="cx" from={x1} to={x2} dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="cy" from={y1} to={y2} dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
        <animate attributeName="opacity" values="0;0.15;0.15;0" dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
      </circle>
    </g>
  );
}

/* ─── Data Particle (small floating dots) ─── */
function DataParticles({ cx, cy, color, count = 4 }: { cx: number; cy: number; color: string; count?: number }) {
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const r = 30 + Math.random() * 20;
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r * 0.6;
        const dur = 3 + Math.random() * 2;
        return (
          <circle key={i} cx={px} cy={py} r={1.5} fill={color} opacity={0.3}>
            <animate attributeName="opacity" values="0;0.5;0" dur={`${dur}s`} begin={`${i * 0.5}s`} repeatCount="indefinite" />
            <animate attributeName="r" values="1;2.5;1" dur={`${dur}s`} begin={`${i * 0.5}s`} repeatCount="indefinite" />
          </circle>
        );
      })}
    </g>
  );
}

/* ─── Module Node (much larger) ─── */
function ModuleNode({ cx, cy, mod, index, hovered, onHover, onLeave }: {
  cx: number; cy: number; mod: typeof MODULES[0]; index: number; hovered: string | null; onHover: (id: string) => void; onLeave: () => void;
}) {
  const isHovered = hovered === mod.id;
  const isAnyHovered = hovered !== null;
  const nodeOpacity = isAnyHovered && !isHovered ? 0.4 : 1;
  const scale = isHovered ? 1.06 : 1;

  // Darker shades for isometric faces
  const topColor = mod.gradient[0];
  const leftColor = mod.gradient[0] + "99"; // semi-transparent
  const rightColor = mod.gradient[1] + "77";

  return (
    <g
      style={{ cursor: 'pointer', transition: 'opacity 0.4s ease', opacity: nodeOpacity }}
      onMouseEnter={() => onHover(mod.id)}
      onMouseLeave={onLeave}
    >
      {/* Ambient glow */}
      {isHovered && (
        <circle cx={cx} cy={cy} r={80} fill={mod.color} opacity={0.08}>
          <animate attributeName="r" values="70;85;70" dur="2.5s" repeatCount="indefinite" />
        </circle>
      )}

      {/* Data particles around node */}
      <DataParticles cx={cx} cy={cy - 10} color={mod.color} count={3} />

      {/* Isometric platform base — larger */}
      <IsoBlock x={cx} y={cy - 20} w={52} depth={14} topColor={topColor} leftColor={leftColor} rightColor={rightColor} opacity={isHovered ? 1 : 0.85} />

      {/* Icon circle on top */}
      <g transform={`translate(${cx}, ${cy - 28}) scale(${scale})`} style={{ transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)', transformOrigin: '0 0' }}>
        <circle cx={0} cy={0} r={24} fill="white" stroke={mod.color} strokeWidth={2.5} />
        <g transform="translate(-14, -14)" style={{ color: mod.color }}>
          <ModuleIcon type={mod.icon} size={28} />
        </g>
      </g>

      {/* Label below the platform */}
      <text
        x={cx}
        y={cy + 24}
        textAnchor="middle"
        fill="#1E1B4B"
        fontSize={14}
        fontWeight={700}
        fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)"
      >
        {mod.label}
      </text>

      {/* Stats badge */}
      <g>
        <rect x={cx - 30} y={cy + 30} width={60} height={18} rx={9} fill={mod.color} opacity={0.12} />
        <text x={cx} y={cy + 42} textAnchor="middle" fill={mod.color} fontSize={10} fontWeight={600} fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)">
          {mod.stats}
        </text>
      </g>

      {/* Hover tooltip card */}
      {isHovered && (
        <g style={{ animation: 'fadeInTooltip 0.3s ease-out both' }}>
          <rect x={cx - 110} y={cy - 82} width={220} height={40} rx={8} fill="white" stroke={mod.color} strokeWidth={1.5} filter="url(#cardShadow)" />
          <text x={cx} y={cy - 58} textAnchor="middle" fill="#374151" fontSize={11.5} fontWeight={500} fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)">
            {mod.desc}
          </text>
        </g>
      )}
    </g>
  );
}

/* ─── Central JCP Hub (much larger) ─── */
function CenterHub({ cx, cy, hovered }: { cx: number; cy: number; hovered: string | null }) {
  return (
    <g>
      {/* Outer rotating ring — larger */}
      <circle cx={cx} cy={cy - 5} r={68} fill="none" stroke="url(#hubGradient)" strokeWidth={2.5} strokeDasharray="10 5" opacity={0.35}>
        <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy - 5}`} to={`360 ${cx} ${cy - 5}`} dur="25s" repeatCount="indefinite" />
      </circle>

      {/* Second ring */}
      <circle cx={cx} cy={cy - 5} r={58} fill="none" stroke="url(#hubGradient)" strokeWidth={1} strokeDasharray="4 6" opacity={0.2}>
        <animateTransform attributeName="transform" type="rotate" from={`360 ${cx} ${cy - 5}`} to={`0 ${cx} ${cy - 5}`} dur="18s" repeatCount="indefinite" />
      </circle>

      {/* Pulsing glow */}
      <circle cx={cx} cy={cy - 5} r={55} fill="url(#hubRadial)" opacity={0.12}>
        <animate attributeName="r" values="50;60;50" dur="3.5s" repeatCount="indefinite" />
      </circle>

      {/* Main isometric platform — larger */}
      <IsoBlock x={cx} y={cy - 30} w={60} depth={18} topColor="#4F46E5" leftColor="#3730A3" rightColor="#6366F1" />

      {/* JCP logo circle */}
      <circle cx={cx} cy={cy - 38} r={32} fill="white" stroke="#4F46E5" strokeWidth={3} />
      <text x={cx} y={cy - 32} textAnchor="middle" fill="#4F46E5" fontSize={22} fontWeight={800} fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)">
        JCP
      </text>

      {/* Label */}
      <text x={cx} y={cy + 22} textAnchor="middle" fill="#1E1B4B" fontSize={13} fontWeight={700} fontFamily="var(--jio-font, 'JioType', 'Inter', sans-serif)" opacity={0.6}>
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

  // Larger viewBox for full-width feel
  const VW = 1200;
  const VH = 750;
  const CX = VW / 2;
  const CY = VH / 2 + 10;

  // Module positions — wider hexagonal spread
  const radius = 280;
  const modulePositions = MODULES.map((_, i) => {
    const angle = (i * 60 - 90) * (Math.PI / 180);
    return {
      x: CX + radius * Math.cos(angle),
      y: CY + radius * Math.sin(angle) * 0.55, // Compress Y for isometric perspective
    };
  });

  // Floating card positions (decorative)
  const floatingCards = [
    { x: 80, y: 120, w: 65, h: 40, delay: 0, color: "#6366F1" },
    { x: 1050, y: 100, w: 70, h: 45, delay: 1.2, color: "#06B6D4" },
    { x: 60, y: 550, w: 60, h: 38, delay: 2, color: "#10B981" },
    { x: 1070, y: 560, w: 55, h: 35, delay: 0.8, color: "#EC4899" },
    { x: 180, y: 60, w: 50, h: 32, delay: 1.5, color: "#8B5CF6" },
    { x: 960, y: 650, w: 58, h: 36, delay: 2.5, color: "#F59E0B" },
  ];

  return (
    <div ref={ref} className="w-full flex items-center justify-center" style={{ minHeight: 650 }}>
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        className="w-full"
        style={{
          maxWidth: '1100px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1) translateY(0)' : 'scale(0.92) translateY(40px)',
          transition: 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <defs>
          <linearGradient id="hubGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <radialGradient id="hubRadial" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </radialGradient>
          <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#000" floodOpacity="0.1" />
          </filter>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background dot grid */}
        <pattern id="isoGrid2" width="50" height="50" patternUnits="userSpaceOnUse">
          <circle cx="25" cy="25" r="1" fill="#6366F1" opacity={0.06} />
        </pattern>
        <rect width={VW} height={VH} fill="url(#isoGrid2)" />

        {/* Decorative concentric rings around center */}
        {[180, 240, 310].map((r, i) => (
          <ellipse key={i} cx={CX} cy={CY} rx={r} ry={r * 0.55} fill="none" stroke="#6366F1" strokeWidth={0.6} strokeDasharray="4 8" opacity={0.08 + i * 0.02} />
        ))}

        {/* Floating decorative UI cards */}
        {floatingCards.map((card, i) => (
          <FloatingCard key={i} {...card} />
        ))}

        {/* Connection lines from center to each module */}
        {modulePositions.map((pos, i) => (
          <ConnectionLine
            key={MODULES[i].id}
            x1={CX}
            y1={CY}
            x2={pos.x}
            y2={pos.y}
            color={MODULES[i].color}
            delay={i * 0.5}
          />
        ))}

        {/* Outer ring connections between adjacent modules */}
        {modulePositions.map((pos, i) => {
          const next = modulePositions[(i + 1) % modulePositions.length];
          return (
            <line
              key={`ring-${i}`}
              x1={pos.x} y1={pos.y}
              x2={next.x} y2={next.y}
              stroke="#CBD5E1"
              strokeWidth={1}
              strokeDasharray="4 4"
              opacity={0.3}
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
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </svg>
    </div>
  );
}

export default SolutionsHubGraphic;
