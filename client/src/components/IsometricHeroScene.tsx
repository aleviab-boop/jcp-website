import { useRef, useState, useEffect, useCallback } from 'react';

/* ─── Feature data mapped to isometric elements ─── */
const FEATURES = [
  {
    id: 'security',
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II, PCI DSS Level 1, GDPR compliant. End-to-end encryption with regular penetration testing.',
    color: '#818CF8',
    glow: 'rgba(99,102,241,0.4)',
    sx: 153, sy: 170, sw: 164, sh: 177,
    tipSvgX: 320, tipSvgY: 260,
    tipAnchor: 'right' as const,
  },
  {
    id: 'scalability',
    title: 'Instant Scalability',
    desc: 'Microservices architecture handling 1B+ orders. Horizontally scalable to meet any traffic surge.',
    color: '#60A5FA',
    glow: 'rgba(96,165,250,0.4)',
    sx: 470, sy: 235, sw: 160, sh: 225,
    tipSvgX: 640, tipSvgY: 350,
    tipAnchor: 'right' as const,
  },
  {
    id: 'architecture',
    title: 'Composable Architecture',
    desc: 'Modular, API-first design. Integrate with your existing stack or build entirely on JCP.',
    color: '#818CF8',
    glow: 'rgba(99,102,241,0.4)',
    sx: 75, sy: 62, sw: 140, sh: 113,
    tipSvgX: 220, tipSvgY: 120,
    tipAnchor: 'right' as const,
  },
  {
    id: 'support',
    title: '24/7 Expert Support',
    desc: 'Dedicated success managers, priority SLA response, and proactive monitoring for enterprise accounts.',
    color: '#A78BFA',
    glow: 'rgba(167,139,250,0.4)',
    sx: 10, sy: 440, sw: 120, sh: 138,
    tipSvgX: 140, tipSvgY: 510,
    tipAnchor: 'right' as const,
  },
  {
    id: 'innovation',
    title: 'Continuous Innovation',
    desc: '150+ new features shipped in 2025. Quarterly releases with zero-downtime deployments.',
    color: '#F472B6',
    glow: 'rgba(244,114,182,0.4)',
    sx: 488, sy: 0, sw: 125, sh: 200,
    tipSvgX: 620, tipSvgY: 80,
    tipAnchor: 'right' as const,
  },
  {
    id: 'india',
    title: 'India-First Platform',
    desc: "Built for India's unique commerce landscape — UPI, COD, regional languages, and hyperlocal delivery.",
    color: '#34D399',
    glow: 'rgba(52,211,153,0.4)',
    sx: 790, sy: 165, sw: 150, sh: 160,
    tipSvgX: 780, tipSvgY: 245,
    tipAnchor: 'left' as const,
  },
] as const;

type FeatureId = typeof FEATURES[number]['id'];

/* ─── Dark premium color palette ─── */
const C = {
  bg: '#0d1117',
  bgCard: '#161b22',
  bgCardHover: '#1c2230',
  border: 'rgba(255,255,255,0.08)',
  borderHover: 'rgba(99,102,241,0.4)',
  primary: '#6366F1',
  primaryLight: '#818CF8',
  primaryGlow: 'rgba(99,102,241,0.25)',
  teal: '#34D399',
  tealGlow: 'rgba(52,211,153,0.2)',
  gold: '#FBBF24',
  goldGlow: 'rgba(251,191,36,0.2)',
  coral: '#F472B6',
  coralGlow: 'rgba(244,114,182,0.2)',
  purple: '#A78BFA',
  purpleGlow: 'rgba(167,139,250,0.2)',
  blue: '#60A5FA',
  blueGlow: 'rgba(96,165,250,0.2)',
  white: '#FFFFFF',
  text: 'rgba(255,255,255,0.9)',
  textMuted: 'rgba(255,255,255,0.4)',
  gridLine: 'rgba(255,255,255,0.04)',
};

/* ─── Fly-in direction configs ─── */
type FlyDir = 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'scale';

function getFlyTransform(dir: FlyDir, active: boolean): string {
  if (active) return 'translate(0,0) scale(1)';
  const d = 60;
  switch (dir) {
    case 'top': return `translate(0,-${d}) scale(0.85)`;
    case 'bottom': return `translate(0,${d}) scale(0.85)`;
    case 'left': return `translate(-${d},0) scale(0.85)`;
    case 'right': return `translate(${d},0) scale(0.85)`;
    case 'top-left': return `translate(-${d},-${d * 0.6}) scale(0.85)`;
    case 'top-right': return `translate(${d},-${d * 0.6}) scale(0.85)`;
    case 'bottom-left': return `translate(-${d},${d * 0.6}) scale(0.85)`;
    case 'bottom-right': return `translate(${d},${d * 0.6}) scale(0.85)`;
    case 'scale': return 'translate(0,0) scale(0)';
    default: return 'translate(0,0) scale(1)';
  }
}

function FlyIn({
  children,
  visible,
  from,
  delay,
  floatClass,
  extraStyle,
}: {
  children: React.ReactNode;
  visible: boolean;
  from: FlyDir;
  delay: number;
  floatClass?: string;
  extraStyle?: React.CSSProperties;
}) {
  return (
    <g
      className={visible ? floatClass : undefined}
      style={{
        opacity: visible ? 1 : 0,
        transform: getFlyTransform(from, visible),
        transition: `opacity 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        pointerEvents: 'none',
        ...extraStyle,
      }}
    >
      {children}
    </g>
  );
}

function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─── Tooltip (dark premium style) ─── */
function FeatureTooltip({
  feature,
  visible,
  containerRect,
  svgRect,
}: {
  feature: typeof FEATURES[number] | null;
  visible: boolean;
  containerRect: DOMRect | null;
  svgRect: DOMRect | null;
}) {
  if (!feature || !containerRect || !svgRect) return null;

  const scaleX = svgRect.width / 1100;
  const scaleY = svgRect.height / 600;
  const offsetX = svgRect.left - containerRect.left;
  const offsetY = svgRect.top - containerRect.top;

  const pixelX = offsetX + feature.tipSvgX * scaleX;
  const pixelY = offsetY + feature.tipSvgY * scaleY;

  const base: React.CSSProperties = {
    position: 'absolute',
    zIndex: 40,
    pointerEvents: 'none',
    opacity: visible ? 1 : 0,
    transition: 'opacity 0.2s ease, transform 0.2s ease',
    maxWidth: 260,
    minWidth: 200,
    top: pixelY,
  };

  if (feature.tipAnchor === 'right') {
    base.left = pixelX;
    base.transform = visible ? 'translateY(-50%)' : 'translateY(-50%) translateX(-8px)';
  } else {
    base.right = containerRect.width - pixelX;
    base.transform = visible ? 'translateY(-50%)' : 'translateY(-50%) translateX(8px)';
  }

  return (
    <div style={base}>
      <div
        style={{
          background: 'rgba(13,17,23,0.95)',
          border: `1px solid ${feature.color}40`,
          borderRadius: 14,
          padding: '12px 16px',
          backdropFilter: 'blur(16px)',
          boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px ${feature.color}20`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: feature.color, boxShadow: `0 0 8px ${feature.color}` }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: feature.color, fontFamily: 'var(--jio-font, "Inter", sans-serif)', letterSpacing: '-0.01em' }}>
            {feature.title}
          </span>
        </div>
        <p style={{ fontSize: 12, lineHeight: 1.5, color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--jio-font, "Inter", sans-serif)', margin: 0 }}>
          {feature.desc}
        </p>
      </div>
    </div>
  );
}

export function IsometricHeroScene() {
  const { ref, visible } = useReveal(0.1);
  const [activeFeature, setActiveFeature] = useState<FeatureId | null>(null);
  const [pinnedFeature, setPinnedFeature] = useState<FeatureId | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [containerRect, setContainerRect] = useState<DOMRect | null>(null);
  const [svgRect, setSvgRect] = useState<DOMRect | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const updateRects = () => {
      if (containerRef.current) setContainerRect(containerRef.current.getBoundingClientRect());
      if (svgRef.current) setSvgRect(svgRef.current.getBoundingClientRect());
    };
    updateRects();
    window.addEventListener('resize', updateRects);
    window.addEventListener('scroll', updateRects);
    return () => {
      window.removeEventListener('resize', updateRects);
      window.removeEventListener('scroll', updateRects);
    };
  }, []);

  const v = reducedMotion ? true : visible;

  const currentId = pinnedFeature ?? activeFeature;
  const currentFeature = FEATURES.find(f => f.id === currentId) ?? null;

  const handleHover = useCallback((id: FeatureId) => {
    if (!pinnedFeature) setActiveFeature(id);
    if (containerRef.current) setContainerRect(containerRef.current.getBoundingClientRect());
    if (svgRef.current) setSvgRect(svgRef.current.getBoundingClientRect());
  }, [pinnedFeature]);

  const handleLeave = useCallback(() => {
    if (!pinnedFeature) setActiveFeature(null);
  }, [pinnedFeature]);

  const handleClick = useCallback((id: FeatureId) => {
    setPinnedFeature(prev => prev === id ? null : id);
    setActiveFeature(id);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setPinnedFeature(null);
        setActiveFeature(null);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return (
    <div ref={ref} className="w-full flex flex-col items-center pt-4 pb-0 overflow-visible">
      <div
        ref={containerRef}
        className="relative"
        style={{ width: '100%', maxWidth: 1100 }}
      >
        {/* Instruction hint */}
        <div
          className="text-center mb-4"
          style={{
            opacity: currentFeature ? 0 : (v ? 0.4 : 0),
            transition: 'opacity 0.4s ease 1.5s',
            fontFamily: 'var(--jio-font, "Inter", sans-serif)',
            fontSize: '0.75rem',
            color: 'rgba(255,255,255,0.35)',
            letterSpacing: '0.04em',
          }}
        >
          Hover or tap each element to explore features
        </div>

        {/* Tooltips */}
        {FEATURES.map(f => (
          <FeatureTooltip
            key={f.id}
            feature={f}
            visible={currentId === f.id}
            containerRect={containerRect}
            svgRect={svgRect}
          />
        ))}

        <svg
          ref={svgRef}
          viewBox="0 0 1100 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          style={{ height: 'auto', overflow: 'visible' }}
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="darkPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
            <linearGradient id="darkTeal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
            <linearGradient id="darkGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
            <linearGradient id="darkPurple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
            <linearGradient id="darkCoral" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
            <linearGradient id="platformBase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(99,102,241,0.15)" />
              <stop offset="100%" stopColor="rgba(99,102,241,0.05)" />
            </linearGradient>
            <linearGradient id="platformBaseSide" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(99,102,241,0.2)" />
              <stop offset="100%" stopColor="rgba(99,102,241,0.05)" />
            </linearGradient>
            {/* Glow filters */}
            <filter id="glowBlue" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="glowTeal" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#000" floodOpacity="0.5" />
            </filter>
            <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#000" floodOpacity="0.4" />
            </filter>
            {/* Radial glow for center */}
            <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(99,102,241,0.15)" />
              <stop offset="100%" stopColor="rgba(99,102,241,0)" />
            </radialGradient>
          </defs>

          {/* ═══ AMBIENT CENTER GLOW ═══ */}
          <ellipse cx="550" cy="380" rx="300" ry="160" fill="url(#centerGlow)" />

          {/* ═══ SUBTLE GRID LINES ═══ */}
          <g style={{ opacity: v ? 1 : 0, transition: 'opacity 1.5s ease' }}>
            {[0, 1, 2, 3, 4, 5, 6].map(i => (
              <line key={`h${i}`} x1="0" y1={i * 100} x2="1100" y2={i * 100}
                stroke={C.gridLine} strokeWidth="1" />
            ))}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
              <line key={`v${i}`} x1={i * 110} y1="0" x2={i * 110} y2="600"
                stroke={C.gridLine} strokeWidth="1" />
            ))}
          </g>

          {/* ═══ 1. BASE PLATFORM ═══ */}
          <FlyIn visible={v} from="scale" delay={0} floatClass="iso-float-slow">
            <g filter="url(#softShadow)">
              <path d="M550 540 L250 420 L550 300 L850 420 Z" fill="url(#platformBase)" />
              <path d="M550 540 L250 420 L250 430 L550 550 Z" fill="url(#platformBaseSide)" />
              <path d="M550 540 L850 420 L850 430 L550 550 Z" fill="rgba(99,102,241,0.08)" />
              {/* Platform edge highlight */}
              <path d="M250 420 L550 300 L850 420" stroke="rgba(99,102,241,0.3)" strokeWidth="1" fill="none" />
            </g>
          </FlyIn>

          {/* ═══ CONNECTION LINES ═══ */}
          <g style={{ opacity: v ? 1 : 0, transition: `opacity 1.2s ease 1000ms` }}>
            <line x1="235" y1="260" x2="550" y2="350" stroke="rgba(99,102,241,0.3)" strokeWidth="1" strokeDasharray="5 4" />
            <line x1="550" y1="350" x2="865" y2="250" stroke="rgba(52,211,153,0.3)" strokeWidth="1" strokeDasharray="5 4" />
            <line x1="550" y1="100" x2="550" y2="350" stroke="rgba(244,114,182,0.3)" strokeWidth="1" strokeDasharray="5 4" />
            <line x1="145" y1="127" x2="550" y2="350" stroke="rgba(99,102,241,0.2)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="70" y1="520" x2="550" y2="350" stroke="rgba(167,139,250,0.2)" strokeWidth="1" strokeDasharray="4 4" />
            {/* Animated dots on lines */}
            <circle r="3" fill="#6366F1" opacity="0.7">
              <animateMotion dur="3s" repeatCount="indefinite" path="M235,260 L550,350" />
            </circle>
            <circle r="3" fill="#34D399" opacity="0.7">
              <animateMotion dur="4s" repeatCount="indefinite" path="M550,350 L865,250" />
            </circle>
            <circle r="3" fill="#F472B6" opacity="0.7">
              <animateMotion dur="2.5s" repeatCount="indefinite" path="M550,100 L550,350" />
            </circle>
          </g>

          {/* ═══ 2. SERVER TOWER → Scalability ═══ */}
          <FlyIn visible={v} from="bottom" delay={150} floatClass="iso-float">
            <g
              style={{
                filter: currentId === 'scalability' ? `drop-shadow(0 0 20px ${C.blue})` : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'scalability' ? 'scale(1.05)' : 'scale(1)',
                transformOrigin: '550px 350px',
              }}
            >
              <g filter="url(#cardShadow)">
                <g transform="translate(490, 255)">
                  {[0, 1, 2, 3].map(i => {
                    const colors = ['#6366F1', '#4F46E5', '#818CF8', '#10B981'];
                    const borderColors = ['rgba(99,102,241,0.5)', 'rgba(79,70,229,0.5)', 'rgba(129,140,248,0.5)', 'rgba(16,185,129,0.5)'];
                    return (
                      <g key={i} transform={`translate(0, ${i * 42})`}>
                        <rect x="0" y="0" width="120" height="38" rx="8"
                          fill={`rgba(${i === 0 ? '99,102,241' : i === 1 ? '79,70,229' : i === 2 ? '129,140,248' : '16,185,129'},0.15)`}
                          stroke={borderColors[i]} strokeWidth="1" />
                        <rect x="8" y="9" width="18" height="18" rx="4" fill={colors[i]} opacity="0.8" />
                        <circle cx="40" cy="19" r="3.5" fill={C.white} opacity="0.6" />
                        <circle cx="52" cy="19" r="3.5" fill={C.white} opacity="0.35" />
                        <rect x="65" y="13" width="42" height="3" rx="1.5" fill={C.white} opacity="0.2" />
                        <rect x="65" y="21" width="30" height="3" rx="1.5" fill={C.white} opacity="0.12" />
                      </g>
                    );
                  })}
                </g>
              </g>
              <g style={{ opacity: currentId === 'scalability' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="505" y="425" width="90" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(96,165,250,0.5)" strokeWidth="1" />
                <text x="550" y="441" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#60A5FA" fontFamily="Inter, sans-serif">Scalability</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 3. SHIELD → Enterprise Security ═══ */}
          <FlyIn visible={v} from="left" delay={350} floatClass="iso-float-alt">
            <g
              style={{
                filter: currentId === 'security' ? `drop-shadow(0 0 20px ${C.primary})` : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'security' ? 'scale(1.05)' : 'scale(1)',
                transformOrigin: '235px 260px',
              }}
            >
              <g filter="url(#cardShadow)">
                <g transform="translate(180, 200)">
                  <path d="M55 0 C55 0 110 10 110 10 L110 70 C110 100 55 120 55 120 C55 120 0 100 0 70 L0 10 Z"
                    fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.4)" strokeWidth="1.5" />
                  <path d="M55 10 C55 10 100 18 100 18 L100 65 C100 90 55 108 55 108 C55 108 10 90 10 65 L10 18 Z"
                    fill="rgba(99,102,241,0.1)" />
                  <rect x="35" y="40" width="40" height="30" rx="6" fill="rgba(99,102,241,0.25)" />
                  <circle cx="55" cy="52" r="9" fill="rgba(99,102,241,0.4)" />
                  <circle cx="55" cy="52" r="5" fill="#818CF8" opacity="0.9" />
                  <rect x="52" y="59" width="6" height="10" rx="2" fill="#818CF8" opacity="0.7" />
                </g>
              </g>
              <g style={{ opacity: currentId === 'security' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="180" y="332" width="80" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(99,102,241,0.5)" strokeWidth="1" />
                <text x="220" y="348" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#818CF8" fontFamily="Inter, sans-serif">Security</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 4. GLOBE → India-First ═══ */}
          <FlyIn visible={v} from="right" delay={500} floatClass="iso-float">
            <g
              style={{
                filter: currentId === 'india' ? `drop-shadow(0 0 20px ${C.teal})` : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'india' ? 'scale(1.05)' : 'scale(1)',
                transformOrigin: '865px 250px',
              }}
            >
              <g filter="url(#cardShadow)">
                <g transform="translate(810, 195)">
                  <circle cx="55" cy="55" r="52" fill="rgba(52,211,153,0.06)" />
                  <circle cx="55" cy="55" r="42" fill="rgba(13,17,23,0.8)" stroke="rgba(52,211,153,0.4)" strokeWidth="1.5" />
                  <ellipse cx="55" cy="55" rx="20" ry="42" fill="none" stroke="rgba(52,211,153,0.2)" strokeWidth="1" />
                  <line x1="13" y1="55" x2="97" y2="55" stroke="rgba(52,211,153,0.2)" strokeWidth="1" />
                  <line x1="55" y1="13" x2="55" y2="97" stroke="rgba(52,211,153,0.2)" strokeWidth="1" />
                  <path d="M40 35 Q55 25 70 35 Q75 50 65 60 Q55 70 45 60 Q35 50 40 35 Z" fill="rgba(52,211,153,0.2)" />
                  <circle cx="55" cy="48" r="4" fill="#34D399" opacity="0.8" />
                </g>
                <circle r="4" fill="#34D399" opacity="0.8">
                  <animateMotion dur="8s" repeatCount="indefinite" path="M865,250 A60,60 0 1,1 865,249.99 Z" />
                </circle>
              </g>
              <g style={{ opacity: currentId === 'india' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="830" y="187" width="80" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(52,211,153,0.5)" strokeWidth="1" />
                <text x="870" y="203" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#34D399" fontFamily="Inter, sans-serif">India-First</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 5. ROCKET → Continuous Innovation ═══ */}
          <FlyIn visible={v} from="top" delay={300} floatClass="iso-float-alt">
            <g
              style={{
                filter: currentId === 'innovation' ? `drop-shadow(0 0 20px ${C.coral})` : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'innovation' ? 'scale(1.05)' : 'scale(1)',
                transformOrigin: '550px 100px',
              }}
            >
              <g filter="url(#cardShadow)">
                <g transform="translate(500, 30)">
                  {/* Rocket body */}
                  <ellipse cx="50" cy="80" rx="22" ry="50" fill="rgba(99,102,241,0.2)" stroke="rgba(99,102,241,0.4)" strokeWidth="1.5" />
                  <ellipse cx="50" cy="65" rx="14" ry="28" fill="rgba(99,102,241,0.15)" />
                  {/* Nose cone */}
                  <path d="M30 38 C30 18 50 2 50 2 C50 2 70 18 70 38" fill="rgba(244,114,182,0.7)" />
                  {/* Window */}
                  <circle cx="50" cy="60" r="10" fill="rgba(13,17,23,0.9)" stroke="rgba(129,140,248,0.6)" strokeWidth="1.5" />
                  <circle cx="50" cy="60" r="6" fill="rgba(99,102,241,0.3)" />
                  <circle cx="48" cy="58" r="2" fill="rgba(255,255,255,0.4)" />
                  {/* Fins */}
                  <path d="M28 105 L12 125 L36 116 Z" fill="rgba(244,114,182,0.5)" />
                  <path d="M72 105 L88 125 L64 116 Z" fill="rgba(244,114,182,0.5)" />
                </g>
                {/* Flame */}
                <g transform="translate(500, 30)">
                  <path d="M36 128 L50 160 L64 128" fill="rgba(244,114,182,0.7)">
                    <animate attributeName="d" values="M36 128 L50 160 L64 128;M40 128 L50 150 L60 128;M36 128 L50 160 L64 128" dur="0.4s" repeatCount="indefinite" />
                  </path>
                  <path d="M40 128 L50 148 L60 128" fill="rgba(251,191,36,0.8)">
                    <animate attributeName="d" values="M40 128 L50 148 L60 128;M43 128 L50 140 L57 128;M40 128 L50 148 L60 128" dur="0.3s" repeatCount="indefinite" />
                  </path>
                </g>
              </g>
              <g style={{ opacity: currentId === 'innovation' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="508" y="18" width="85" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(244,114,182,0.5)" strokeWidth="1" />
                <text x="550" y="34" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#F472B6" fontFamily="Inter, sans-serif">Innovation</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 6. LARGE GEAR — decorative ═══ */}
          <FlyIn visible={v} from="bottom-left" delay={650} floatClass="iso-rotate-slow" extraStyle={{ transformOrigin: '140px 430px' }}>
            <g transform="translate(90, 380)">
              <circle cx="50" cy="50" r="42" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="20" fill="rgba(13,17,23,0.8)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
              {[0, 90, 180, 270].map(angle => (
                <rect key={angle} x="43" y="2" width="14" height="14" rx="3"
                  fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1"
                  transform={`rotate(${angle} 50 50)`} />
              ))}
              {[45, 135, 225, 315].map(angle => (
                <rect key={angle} x="43" y="2" width="12" height="12" rx="2.5"
                  fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"
                  transform={`rotate(${angle} 50 50)`} />
              ))}
            </g>
          </FlyIn>

          {/* ═══ 7. SMALLER GEAR — decorative ═══ */}
          <FlyIn visible={v} from="bottom-right" delay={700} floatClass="iso-rotate-slow-reverse" extraStyle={{ transformOrigin: '960px 430px' }}>
            <g transform="translate(920, 395)">
              <circle cx="35" cy="35" r="30" fill="rgba(52,211,153,0.05)" stroke="rgba(52,211,153,0.2)" strokeWidth="1.5" />
              <circle cx="35" cy="35" r="14" fill="rgba(13,17,23,0.8)" stroke="rgba(52,211,153,0.2)" strokeWidth="1.5" />
              {[0, 90, 180, 270].map(angle => (
                <rect key={angle} x="29" y="1" width="12" height="10" rx="2.5"
                  fill="rgba(52,211,153,0.08)" stroke="rgba(52,211,153,0.2)" strokeWidth="1"
                  transform={`rotate(${angle} 35 35)`} />
              ))}
            </g>
          </FlyIn>

          {/* ═══ 8. API BLOCK → Composable Architecture ═══ */}
          <FlyIn visible={v} from="top-left" delay={450} floatClass="iso-float">
            <g
              style={{
                filter: currentId === 'architecture' ? `drop-shadow(0 0 20px ${C.primary})` : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'architecture' ? 'scale(1.05)' : 'scale(1)',
                transformOrigin: '145px 127px',
              }}
            >
              <g transform="translate(100, 100)">
                <rect x="0" y="0" width="90" height="55" rx="12"
                  fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.4)" strokeWidth="1.5"
                  filter="url(#cardShadow)" />
                <text x="45" y="25" textAnchor="middle" fontSize="14" fontWeight="700"
                  fill="#818CF8" fontFamily="Inter, sans-serif">API</text>
                <text x="45" y="43" textAnchor="middle" fontSize="11"
                  fill="rgba(255,255,255,0.5)" fontFamily="Inter, sans-serif">Gateway</text>
              </g>
              <g style={{ opacity: currentId === 'architecture' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="95" y="82" width="100" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(99,102,241,0.5)" strokeWidth="1" />
                <text x="145" y="98" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#818CF8" fontFamily="Inter, sans-serif">Architecture</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 9. PAYMENTS BLOCK — decorative ═══ */}
          <FlyIn visible={v} from="top-right" delay={550} floatClass="iso-float-alt">
            <g transform="translate(880, 100)">
              <rect x="0" y="0" width="90" height="55" rx="12"
                fill="rgba(251,191,36,0.12)" stroke="rgba(251,191,36,0.35)" strokeWidth="1.5"
                filter="url(#cardShadow)" />
              <circle cx="45" cy="27" r="14" stroke="rgba(251,191,36,0.6)" strokeWidth="1.5" fill="none" />
              <text x="45" y="33" textAnchor="middle" fontSize="16" fontWeight="700"
                fill="#FBBF24" fontFamily="Inter, sans-serif">₹</text>
            </g>
          </FlyIn>

          {/* ═══ 10. HEADSET → 24/7 Expert Support ═══ */}
          <FlyIn visible={v} from="bottom-left" delay={800} floatClass="iso-float-alt">
            <g
              style={{
                filter: currentId === 'support' ? `drop-shadow(0 0 20px ${C.purple})` : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'support' ? 'scale(1.05)' : 'scale(1)',
                transformOrigin: '70px 520px',
              }}
            >
              <g filter="url(#cardShadow)">
                <g transform="translate(30, 480)">
                  <circle cx="40" cy="40" r="38" fill="rgba(167,139,250,0.08)" stroke="rgba(167,139,250,0.2)" strokeWidth="1" />
                  <path d="M40 14 C26 14 16 24 16 36 V44" stroke="#A78BFA" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <path d="M40 14 C54 14 64 24 64 36 V44" stroke="#A78BFA" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <rect x="10" y="40" width="14" height="18" rx="7" fill="rgba(167,139,250,0.5)" stroke="#A78BFA" strokeWidth="1" />
                  <rect x="56" y="40" width="14" height="18" rx="7" fill="rgba(167,139,250,0.5)" stroke="#A78BFA" strokeWidth="1" />
                </g>
              </g>
              <g style={{ opacity: currentId === 'support' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="30" y="462" width="80" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(167,139,250,0.5)" strokeWidth="1" />
                <text x="70" y="478" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#A78BFA" fontFamily="Inter, sans-serif">24/7 Support</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 11. CHART — decorative ═══ */}
          <FlyIn visible={v} from="bottom-right" delay={850} floatClass="iso-float">
            <g filter="url(#cardShadow)">
              <g transform="translate(990, 460)">
                <rect x="0" y="0" width="80" height="60" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
                <rect x="12" y="34" width="10" height="18" rx="3" fill="rgba(99,102,241,0.3)" />
                <rect x="26" y="22" width="10" height="30" rx="3" fill="rgba(99,102,241,0.5)" />
                <rect x="40" y="12" width="10" height="40" rx="3" fill="#6366F1" />
                <rect x="54" y="28" width="10" height="24" rx="3" fill="#34D399" />
                <path d="M17 30 L31 18 L45 8 L59 24" stroke="#F472B6" strokeWidth="2" fill="none" strokeLinecap="round" />
              </g>
            </g>
          </FlyIn>

          {/* ═══ 12. DATABASE CYLINDER — decorative ═══ */}
          <FlyIn visible={v} from="left" delay={600} floatClass="iso-float">
            <g filter="url(#cardShadow)">
              <g transform="translate(340, 400)">
                <ellipse cx="30" cy="50" rx="30" ry="10" fill="rgba(96,165,250,0.2)" stroke="rgba(96,165,250,0.3)" strokeWidth="1" />
                <rect x="0" y="20" width="60" height="30" fill="rgba(96,165,250,0.08)" />
                <ellipse cx="30" cy="20" rx="30" ry="10" fill="rgba(96,165,250,0.15)" stroke="rgba(96,165,250,0.3)" strokeWidth="1" />
                <ellipse cx="30" cy="35" rx="30" ry="10" fill="none" stroke="rgba(96,165,250,0.15)" strokeWidth="0.8" />
                <ellipse cx="30" cy="50" rx="30" ry="10" fill="none" stroke="rgba(96,165,250,0.3)" strokeWidth="1" />
              </g>
            </g>
          </FlyIn>

          {/* ═══ 13. DASHBOARD SCREEN — decorative ═══ */}
          <FlyIn visible={v} from="right" delay={650} floatClass="iso-float-alt">
            <g filter="url(#cardShadow)">
              <g transform="translate(680, 380)">
                <rect x="0" y="0" width="80" height="55" rx="8"
                  fill="rgba(13,17,23,0.9)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
                <rect x="8" y="8" width="64" height="3" rx="1.5" fill="rgba(99,102,241,0.4)" />
                <rect x="8" y="16" width="45" height="3" rx="1.5" fill="rgba(52,211,153,0.4)" />
                <rect x="8" y="24" width="55" height="3" rx="1.5" fill="rgba(251,191,36,0.4)" />
                <rect x="8" y="32" width="38" height="3" rx="1.5" fill="rgba(244,114,182,0.4)" />
                <rect x="8" y="40" width="50" height="3" rx="1.5" fill="rgba(167,139,250,0.4)" />
              </g>
            </g>
          </FlyIn>

          {/* ═══ STAT BADGES ═══ */}
          <FlyIn visible={v} from="scale" delay={900} floatClass="iso-float-alt">
            <g transform="translate(650, 300)">
              <rect x="0" y="0" width="90" height="40" rx="20"
                fill="rgba(13,17,23,0.9)" stroke="rgba(52,211,153,0.5)" strokeWidth="1.5"
                filter="url(#cardShadow)" />
              <text x="45" y="26" textAnchor="middle" fontSize="15" fontWeight="700"
                fill="#34D399" fontFamily="Inter, sans-serif">99.9%</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1000} floatClass="iso-float">
            <g transform="translate(340, 340)">
              <rect x="0" y="0" width="72" height="36" rx="18"
                fill="rgba(99,102,241,0.8)" filter="url(#cardShadow)" />
              <text x="36" y="24" textAnchor="middle" fontSize="14" fontWeight="700"
                fill={C.white} fontFamily="Inter, sans-serif">1B+</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1050} floatClass="iso-float-alt">
            <g transform="translate(60, 340)">
              <rect x="0" y="0" width="68" height="34" rx="17"
                fill="rgba(244,114,182,0.8)" filter="url(#cardShadow)" />
              <text x="34" y="23" textAnchor="middle" fontSize="14" fontWeight="700"
                fill={C.white} fontFamily="Inter, sans-serif">24/7</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1100} floatClass="iso-float">
            <g transform="translate(960, 340)">
              <rect x="0" y="0" width="60" height="34" rx="17"
                fill="rgba(13,17,23,0.9)" stroke="rgba(52,211,153,0.5)" strokeWidth="1.5"
                filter="url(#cardShadow)" />
              <text x="30" y="23" textAnchor="middle" fontSize="13" fontWeight="700"
                fill="#34D399" fontFamily="Inter, sans-serif">UPI</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1150} floatClass="iso-float-alt">
            <g transform="translate(480, 210)">
              <rect x="0" y="0" width="55" height="30" rx="15"
                fill="url(#darkPurple)" filter="url(#cardShadow)" />
              <text x="27.5" y="20" textAnchor="middle" fontSize="12" fontWeight="700"
                fill={C.white} fontFamily="Inter, sans-serif">AI</text>
            </g>
          </FlyIn>

          {/* ═══ PARTICLES & SPARKLES ═══ */}
          <g style={{ opacity: v ? 1 : 0, transition: `opacity 1.5s ease 1300ms` }}>
            <circle cx="420" cy="180" r="4" fill="rgba(99,102,241,0.5)">
              <animate attributeName="cy" values="180;165;180" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0.9;0.5" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="700" cy="180" r="3" fill="rgba(52,211,153,0.5)">
              <animate attributeName="cy" values="180;165;180" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="300" cy="480" r="4" fill="rgba(251,191,36,0.4)">
              <animate attributeName="cy" values="480;465;480" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="800" cy="480" r="3" fill="rgba(244,114,182,0.4)">
              <animate attributeName="cy" values="480;465;480" dur="2.8s" repeatCount="indefinite" />
            </circle>

            {/* Sparkle stars */}
            <g>
              <path d="M80 60 L84 50 L88 60 L98 64 L88 68 L84 78 L80 68 L70 64 Z" fill="rgba(251,191,36,0.6)">
                <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2s" repeatCount="indefinite" />
              </path>
              <path d="M1020 70 L1024 62 L1028 70 L1036 74 L1028 78 L1024 86 L1020 78 L1012 74 Z" fill="rgba(129,140,248,0.6)">
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.5s" repeatCount="indefinite" />
              </path>
              <path d="M50 200 L53 192 L56 200 L64 203 L56 206 L53 214 L50 206 L42 203 Z" fill="rgba(52,211,153,0.6)">
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.8s" repeatCount="indefinite" />
              </path>
              <path d="M1060 300 L1063 293 L1066 300 L1073 303 L1066 306 L1063 313 L1060 306 L1053 303 Z" fill="rgba(251,191,36,0.5)">
                <animate attributeName="opacity" values="0.3;0.7;0.3" dur="3s" repeatCount="indefinite" />
              </path>
            </g>
          </g>

          {/* ═══ SVG-NATIVE HOTSPOT LAYER ═══ */}
          {FEATURES.map(f => (
            <rect
              key={f.id}
              x={f.sx}
              y={f.sy}
              width={f.sw}
              height={f.sh}
              rx={12}
              fill="transparent"
              style={{ cursor: 'pointer', pointerEvents: 'all' }}
              onMouseEnter={() => handleHover(f.id)}
              onMouseLeave={handleLeave}
              onClick={() => handleClick(f.id)}
            />
          ))}
        </svg>
      </div>

      {/* CSS animations */}
      <style>{`
        @keyframes isoFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes isoFloatAlt {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes isoFloatSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes isoRotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes isoRotateSlowReverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .iso-float { animation: isoFloat 4s ease-in-out infinite; }
        .iso-float-alt { animation: isoFloatAlt 5s ease-in-out infinite 0.5s; }
        .iso-float-slow { animation: isoFloatSlow 6s ease-in-out infinite 1s; }
        .iso-rotate-slow { animation: isoRotateSlow 20s linear infinite; }
        .iso-rotate-slow-reverse { animation: isoRotateSlowReverse 15s linear infinite; }

        @media (prefers-reduced-motion: reduce) {
          .iso-float, .iso-float-alt, .iso-float-slow,
          .iso-rotate-slow, .iso-rotate-slow-reverse {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
