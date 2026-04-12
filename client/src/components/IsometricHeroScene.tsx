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

  // On mobile (container < 480px wide), clamp tooltip to stay within bounds
  const isMobile = containerRect.width < 480;
  const tooltipWidth = isMobile ? Math.min(containerRect.width - 24, 240) : 260;

  const base: React.CSSProperties = {
    position: 'absolute',
    zIndex: 40,
    pointerEvents: 'none',
    opacity: visible ? 1 : 0,
    transition: 'opacity 0.2s ease, transform 0.2s ease',
    maxWidth: tooltipWidth,
    minWidth: isMobile ? 160 : 200,
    top: pixelY,
  };

  if (isMobile) {
    // On mobile, always anchor to left edge with a safe margin
    const safeLeft = Math.max(8, Math.min(pixelX, containerRect.width - tooltipWidth - 8));
    base.left = safeLeft;
    base.transform = visible ? 'translateY(-50%)' : 'translateY(-50%) translateX(-8px)';
  } else if (feature.tipAnchor === 'right') {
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
          <span style={{ fontSize: 13, fontWeight: 600, color: feature.color, fontFamily: 'JioTypeW05, sans-serif', letterSpacing: '-0.01em' }}>
            {feature.title}
          </span>
        </div>
        <p style={{ fontSize: 12, lineHeight: 1.5, color: 'rgba(255,255,255,0.6)', fontFamily: 'JioTypeW05, sans-serif', margin: 0 }}>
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
            fontFamily: 'JioTypeW05, sans-serif',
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
                  fill="#60A5FA" fontFamily="JioTypeW05, sans-serif">Scalability</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 3. SHIELD → Enterprise Security (3D Isometric) ═══ */}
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
                {/* 3D Shield: top face (parallelogram), left face, right face */}
                <g transform="translate(172, 185)">
                  {/* Platform base - isometric top */}
                  <path d="M60 110 L0 80 L60 50 L120 80 Z" fill="rgba(99,102,241,0.18)" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />
                  {/* Platform left face */}
                  <path d="M0 80 L0 92 L60 122 L60 110 Z" fill="rgba(60,60,180,0.25)" />
                  {/* Platform right face */}
                  <path d="M120 80 L120 92 L60 122 L60 110 Z" fill="rgba(40,40,140,0.3)" />
                  {/* Shield front face (3D box top) */}
                  <path d="M60 8 L30 22 L30 60 C30 80 60 95 60 95 C60 95 90 80 90 60 L90 22 Z"
                    fill="rgba(99,102,241,0.22)" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5" />
                  {/* Shield left depth face */}
                  <path d="M30 22 L22 26 L22 64 C22 84 52 99 52 99 L60 95 C60 95 30 80 30 60 Z"
                    fill="rgba(60,60,180,0.35)" />
                  {/* Shield inner highlight */}
                  <path d="M60 16 L36 28 L36 58 C36 74 60 87 60 87 C60 87 84 74 84 58 L84 28 Z"
                    fill="rgba(99,102,241,0.1)" />
                  {/* Lock body - 3D box */}
                  <path d="M52 52 L60 48 L68 52 L68 64 L60 68 L52 64 Z" fill="rgba(99,102,241,0.5)" stroke="rgba(129,140,248,0.6)" strokeWidth="1" />
                  {/* Lock top face */}
                  <path d="M52 52 L60 48 L68 52 L60 56 Z" fill="rgba(129,140,248,0.6)" />
                  {/* Lock shackle */}
                  <path d="M55 52 L55 44 C55 40 65 40 65 44 L65 52" stroke="#818CF8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  {/* Keyhole */}
                  <circle cx="60" cy="58" r="3" fill="rgba(13,17,23,0.8)" />
                  <rect x="58.5" y="59" width="3" height="4" rx="1" fill="rgba(13,17,23,0.8)" />
                  {/* Floating security badge */}
                  <g transform="translate(82, 18)">
                    <path d="M12 0 L24 4 L24 14 C24 22 12 28 12 28 C12 28 0 22 0 14 L0 4 Z" fill="rgba(52,211,153,0.7)" />
                    <path d="M6 14 L10 18 L18 10" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </g>
              </g>
              <g style={{ opacity: currentId === 'security' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="180" y="332" width="80" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(99,102,241,0.5)" strokeWidth="1" />
                <text x="220" y="348" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#818CF8" fontFamily="JioTypeW05, sans-serif">Security</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 4. GLOBE → India-First (3D Isometric) ═══ */}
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
                <g transform="translate(808, 190)">
                  {/* Globe base platform - isometric */}
                  <path d="M57 130 L10 108 L57 86 L104 108 Z" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.25)" strokeWidth="1" />
                  <path d="M10 108 L10 118 L57 140 L57 130 Z" fill="rgba(20,120,80,0.3)" />
                  <path d="M104 108 L104 118 L57 140 L57 130 Z" fill="rgba(15,90,60,0.35)" />
                  {/* Globe sphere - outer glow */}
                  <circle cx="57" cy="55" r="50" fill="rgba(52,211,153,0.05)" />
                  {/* Globe sphere - main body */}
                  <circle cx="57" cy="55" r="42" fill="rgba(13,17,23,0.85)" stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" />
                  {/* Latitude lines */}
                  <ellipse cx="57" cy="55" rx="42" ry="14" fill="none" stroke="rgba(52,211,153,0.18)" strokeWidth="1" />
                  <ellipse cx="57" cy="38" rx="32" ry="10" fill="none" stroke="rgba(52,211,153,0.12)" strokeWidth="0.8" />
                  <ellipse cx="57" cy="72" rx="32" ry="10" fill="none" stroke="rgba(52,211,153,0.12)" strokeWidth="0.8" />
                  {/* Longitude lines */}
                  <ellipse cx="57" cy="55" rx="18" ry="42" fill="none" stroke="rgba(52,211,153,0.18)" strokeWidth="1" />
                  <line x1="57" y1="13" x2="57" y2="97" stroke="rgba(52,211,153,0.15)" strokeWidth="0.8" />
                  {/* India continent shape */}
                  <path d="M44 38 Q57 28 70 38 Q76 52 66 62 Q57 72 48 62 Q38 52 44 38 Z" fill="rgba(52,211,153,0.25)" stroke="rgba(52,211,153,0.4)" strokeWidth="0.8" />
                  {/* Location pin */}
                  <circle cx="57" cy="50" r="5" fill="#34D399" opacity="0.9" />
                  <circle cx="57" cy="50" r="2.5" fill="rgba(13,17,23,0.8)" />
                  {/* Orbiting satellite dot */}
                  <circle r="4" fill="#34D399" opacity="0.85">
                    <animateMotion dur="6s" repeatCount="indefinite" path="M57,13 A44,44 0 1,1 56.99,13 Z" />
                  </circle>
                  {/* UPI badge floating */}
                  <g transform="translate(82, 20)">
                    <rect x="0" y="0" width="36" height="18" rx="9"
                      fill="rgba(13,17,23,0.9)" stroke="rgba(52,211,153,0.6)" strokeWidth="1" />
                    <text x="18" y="13" textAnchor="middle" fontSize="9" fontWeight="700"
                      fill="#34D399" fontFamily="JioTypeW05, sans-serif">UPI</text>
                  </g>
                </g>
              </g>
              <g style={{ opacity: currentId === 'india' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="830" y="187" width="80" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(52,211,153,0.5)" strokeWidth="1" />
                <text x="870" y="203" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#34D399" fontFamily="JioTypeW05, sans-serif">India-First</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 5. ROCKET → Continuous Innovation (3D Isometric) ═══ */}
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
                <g transform="translate(498, 18)">
                  {/* Launch pad - isometric platform */}
                  <path d="M52 155 L20 140 L52 125 L84 140 Z" fill="rgba(244,114,182,0.15)" stroke="rgba(244,114,182,0.3)" strokeWidth="1" />
                  <path d="M20 140 L20 150 L52 165 L52 155 Z" fill="rgba(150,40,100,0.3)" />
                  <path d="M84 140 L84 150 L52 165 L52 155 Z" fill="rgba(120,30,80,0.35)" />
                  {/* Exhaust flame - outer */}
                  <path d="M38 128 L52 162 L66 128" fill="rgba(244,114,182,0.6)">
                    <animate attributeName="d" values="M38 128 L52 162 L66 128;M42 128 L52 150 L62 128;M38 128 L52 162 L66 128" dur="0.4s" repeatCount="indefinite" />
                  </path>
                  {/* Exhaust flame - inner gold */}
                  <path d="M42 128 L52 148 L62 128" fill="rgba(251,191,36,0.85)">
                    <animate attributeName="d" values="M42 128 L52 148 L62 128;M45 128 L52 138 L59 128;M42 128 L52 148 L62 128" dur="0.3s" repeatCount="indefinite" />
                  </path>
                  {/* Rocket body - left face (3D depth) */}
                  <path d="M36 38 L28 42 L28 110 L36 114 Z" fill="rgba(70,50,160,0.5)" />
                  {/* Rocket body - right face (3D depth) */}
                  <path d="M68 38 L76 42 L76 110 L68 114 Z" fill="rgba(50,35,130,0.5)" />
                  {/* Rocket body - front face */}
                  <path d="M36 38 L36 114 L68 114 L68 38 Z" fill="rgba(99,102,241,0.25)" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5" />
                  {/* Nose cone - front */}
                  <path d="M36 38 C36 18 52 2 52 2 C52 2 68 18 68 38 Z" fill="rgba(244,114,182,0.8)" />
                  {/* Nose cone - left depth */}
                  <path d="M36 38 L28 42 C28 22 44 6 52 2 Z" fill="rgba(180,50,100,0.6)" />
                  {/* Window - 3D porthole */}
                  <ellipse cx="52" cy="68" rx="12" ry="12" fill="rgba(13,17,23,0.9)" stroke="rgba(129,140,248,0.7)" strokeWidth="2" />
                  <ellipse cx="52" cy="68" rx="8" ry="8" fill="rgba(99,102,241,0.35)" />
                  <ellipse cx="49" cy="65" rx="3" ry="2" fill="rgba(255,255,255,0.35)" />
                  {/* Left fin - 3D */}
                  <path d="M36 100 L14 122 L36 116 Z" fill="rgba(244,114,182,0.6)" />
                  <path d="M36 100 L28 104 L14 126 L14 122 Z" fill="rgba(150,40,100,0.5)" />
                  {/* Right fin - 3D */}
                  <path d="M68 100 L90 122 L68 116 Z" fill="rgba(244,114,182,0.6)" />
                  <path d="M68 100 L76 104 L90 126 L90 122 Z" fill="rgba(150,40,100,0.5)" />
                  {/* Speed lines */}
                  <line x1="18" y1="75" x2="6" y2="75" stroke="rgba(244,114,182,0.4)" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="16" y1="85" x2="4" y2="88" stroke="rgba(244,114,182,0.25)" strokeWidth="1" strokeLinecap="round" />
                </g>
              </g>
              <g style={{ opacity: currentId === 'innovation' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="508" y="18" width="85" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(244,114,182,0.5)" strokeWidth="1" />
                <text x="550" y="34" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#F472B6" fontFamily="JioTypeW05, sans-serif">Innovation</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 6. LARGE GEAR — decorative (3D Isometric Cog) ═══ */}
          <FlyIn visible={v} from="bottom-left" delay={650} floatClass="iso-rotate-slow" extraStyle={{ transformOrigin: '140px 430px' }}>
            <g transform="translate(90, 378)">
              {/* Gear base shadow */}
              <ellipse cx="50" cy="58" rx="44" ry="14" fill="rgba(0,0,0,0.2)" />
              {/* Gear body - bottom face (3D depth) */}
              <ellipse cx="50" cy="56" rx="40" ry="13" fill="rgba(40,40,60,0.6)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              {/* Gear teeth bottom */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 50 + Math.cos(rad) * 38;
                const y1 = 56 + Math.sin(rad) * 12;
                const x2 = 50 + Math.cos(rad) * 46;
                const y2 = 56 + Math.sin(rad) * 14.5;
                return <line key={`bt${angle}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.06)" strokeWidth="6" strokeLinecap="round" />;
              })}
              {/* Gear body - top face */}
              <ellipse cx="50" cy="44" rx="40" ry="13" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
              {/* Gear teeth top */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 50 + Math.cos(rad) * 38;
                const y1 = 44 + Math.sin(rad) * 12;
                const x2 = 50 + Math.cos(rad) * 46;
                const y2 = 44 + Math.sin(rad) * 14.5;
                return <line key={`tt${angle}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.1)" strokeWidth="6" strokeLinecap="round" />;
              })}
              {/* Cylinder side connecting top/bottom */}
              <path d="M10 44 L10 56" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <path d="M90 44 L90 56" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              {/* Center hole - bottom */}
              <ellipse cx="50" cy="56" rx="16" ry="5" fill="rgba(13,17,23,0.9)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              {/* Center hole - top */}
              <ellipse cx="50" cy="44" rx="16" ry="5" fill="rgba(13,17,23,0.85)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
              {/* Center axle highlight */}
              <ellipse cx="50" cy="44" rx="6" ry="2" fill="rgba(255,255,255,0.08)" />
            </g>
          </FlyIn>

          {/* ═══ 7. SMALLER GEAR — decorative (3D Isometric) ═══ */}
          <FlyIn visible={v} from="bottom-right" delay={700} floatClass="iso-rotate-slow-reverse" extraStyle={{ transformOrigin: '960px 430px' }}>
            <g transform="translate(920, 393)">
              {/* Gear bottom face */}
              <ellipse cx="35" cy="44" rx="30" ry="10" fill="rgba(20,80,60,0.5)" stroke="rgba(52,211,153,0.12)" strokeWidth="1" />
              {/* Gear teeth bottom */}
              {[0, 60, 120, 180, 240, 300].map(angle => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 35 + Math.cos(rad) * 28;
                const y1 = 44 + Math.sin(rad) * 9;
                const x2 = 35 + Math.cos(rad) * 34;
                const y2 = 44 + Math.sin(rad) * 11;
                return <line key={`sbt${angle}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(52,211,153,0.15)" strokeWidth="5" strokeLinecap="round" />;
              })}
              {/* Gear top face */}
              <ellipse cx="35" cy="34" rx="30" ry="10" fill="rgba(52,211,153,0.06)" stroke="rgba(52,211,153,0.3)" strokeWidth="1.5" />
              {/* Gear teeth top */}
              {[0, 60, 120, 180, 240, 300].map(angle => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 35 + Math.cos(rad) * 28;
                const y1 = 34 + Math.sin(rad) * 9;
                const x2 = 35 + Math.cos(rad) * 34;
                const y2 = 34 + Math.sin(rad) * 11;
                return <line key={`stt${angle}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(52,211,153,0.2)" strokeWidth="5" strokeLinecap="round" />;
              })}
              {/* Center hole bottom */}
              <ellipse cx="35" cy="44" rx="12" ry="4" fill="rgba(13,17,23,0.9)" stroke="rgba(52,211,153,0.12)" strokeWidth="1" />
              {/* Center hole top */}
              <ellipse cx="35" cy="34" rx="12" ry="4" fill="rgba(13,17,23,0.85)" stroke="rgba(52,211,153,0.25)" strokeWidth="1.5" />
              {/* Center axle */}
              <ellipse cx="35" cy="34" rx="5" ry="1.5" fill="rgba(52,211,153,0.15)" />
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
                  fill="#818CF8" fontFamily="JioTypeW05, sans-serif">API</text>
                <text x="45" y="43" textAnchor="middle" fontSize="11"
                  fill="rgba(255,255,255,0.5)" fontFamily="JioTypeW05, sans-serif">Gateway</text>
              </g>
              <g style={{ opacity: currentId === 'architecture' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="95" y="82" width="100" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(99,102,241,0.5)" strokeWidth="1" />
                <text x="145" y="98" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#818CF8" fontFamily="JioTypeW05, sans-serif">Architecture</text>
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
                fill="#FBBF24" fontFamily="JioTypeW05, sans-serif">₹</text>
            </g>
          </FlyIn>

          {/* ═══ 10. HEADSET → 24/7 Expert Support (3D Isometric) ═══ */}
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
                <g transform="translate(22, 472)">
                  {/* Desk platform - isometric */}
                  <path d="M48 100 L8 82 L48 64 L88 82 Z" fill="rgba(167,139,250,0.12)" stroke="rgba(167,139,250,0.25)" strokeWidth="1" />
                  <path d="M8 82 L8 92 L48 110 L48 100 Z" fill="rgba(80,50,160,0.3)" />
                  <path d="M88 82 L88 92 L48 110 L48 100 Z" fill="rgba(60,35,130,0.35)" />
                  {/* Headset band - 3D arc with depth */}
                  <path d="M18 55 C18 30 78 30 78 55" stroke="#A78BFA" strokeWidth="5" fill="none" strokeLinecap="round" />
                  {/* Band depth shadow */}
                  <path d="M18 58 C18 33 78 33 78 58" stroke="rgba(80,50,160,0.5)" strokeWidth="5" fill="none" strokeLinecap="round" />
                  {/* Left ear cup - 3D box */}
                  <path d="M12 55 L6 58 L6 74 L12 71 Z" fill="rgba(80,50,160,0.5)" />
                  <rect x="12" y="52" width="14" height="22" rx="7" fill="rgba(167,139,250,0.55)" stroke="#A78BFA" strokeWidth="1.5" />
                  <path d="M12 52 L6 55 L6 58 L12 55 Z" fill="rgba(120,80,220,0.4)" />
                  {/* Left cup speaker detail */}
                  <circle cx="19" cy="63" r="4" fill="rgba(13,17,23,0.6)" />
                  <circle cx="19" cy="63" r="2" fill="rgba(167,139,250,0.4)" />
                  {/* Right ear cup - 3D box */}
                  <path d="M70 55 L76 58 L76 74 L70 71 Z" fill="rgba(60,35,130,0.5)" />
                  <rect x="70" y="52" width="14" height="22" rx="7" fill="rgba(167,139,250,0.55)" stroke="#A78BFA" strokeWidth="1.5" />
                  <path d="M84 52 L84 55 L76 58 L76 55 Z" fill="rgba(120,80,220,0.4)" />
                  {/* Right cup speaker detail */}
                  <circle cx="77" cy="63" r="4" fill="rgba(13,17,23,0.6)" />
                  <circle cx="77" cy="63" r="2" fill="rgba(167,139,250,0.4)" />
                  {/* Mic boom - 3D */}
                  <path d="M12 70 C8 78 14 88 22 88" stroke="#A78BFA" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <circle cx="22" cy="88" r="5" fill="rgba(167,139,250,0.5)" stroke="#A78BFA" strokeWidth="1.5" />
                  <circle cx="22" cy="88" r="2.5" fill="rgba(13,17,23,0.8)" />
                  {/* Signal waves from mic */}
                  <path d="M28 85 C32 82 32 94 28 91" stroke="rgba(167,139,250,0.5)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M32 83 C38 79 38 97 32 93" stroke="rgba(167,139,250,0.3)" strokeWidth="1" fill="none" strokeLinecap="round" />
                </g>
              </g>
              <g style={{ opacity: currentId === 'support' ? 0 : 0.8, transition: 'opacity 0.3s ease' }}>
                <rect x="30" y="462" width="80" height="24" rx="12"
                  fill="rgba(13,17,23,0.8)" stroke="rgba(167,139,250,0.5)" strokeWidth="1" />
                <text x="70" y="478" textAnchor="middle" fontSize="10" fontWeight="600"
                  fill="#A78BFA" fontFamily="JioTypeW05, sans-serif">24/7 Support</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 11. CHART — decorative (3D Isometric Bar Chart) ═══ */}
          <FlyIn visible={v} from="bottom-right" delay={850} floatClass="iso-float">
            <g filter="url(#cardShadow)">
              <g transform="translate(985, 452)">
                {/* Chart base platform */}
                <path d="M45 78 L5 62 L45 46 L85 62 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <path d="M5 62 L5 70 L45 86 L45 78 Z" fill="rgba(0,0,0,0.3)" />
                <path d="M85 62 L85 70 L45 86 L45 78 Z" fill="rgba(0,0,0,0.2)" />
                {/* Bar 1 (shortest) - 3D isometric */}
                {/* Top face */}
                <path d="M18 58 L10 54 L18 50 L26 54 Z" fill="rgba(99,102,241,0.6)" />
                {/* Left face */}
                <path d="M10 54 L10 62 L18 66 L18 58 Z" fill="rgba(60,60,180,0.5)" />
                {/* Right face */}
                <path d="M26 54 L26 62 L18 66 L18 58 Z" fill="rgba(40,40,140,0.6)" />
                {/* Bar 2 (medium) - 3D isometric */}
                <path d="M32 50 L24 46 L32 42 L40 46 Z" fill="rgba(99,102,241,0.75)" />
                <path d="M24 46 L24 62 L32 66 L32 50 Z" fill="rgba(60,60,180,0.6)" />
                <path d="M40 46 L40 62 L32 66 L32 50 Z" fill="rgba(40,40,140,0.7)" />
                {/* Bar 3 (tallest) - 3D isometric */}
                <path d="M46 42 L38 38 L46 34 L54 38 Z" fill="#6366F1" />
                <path d="M38 38 L38 62 L46 66 L46 42 Z" fill="rgba(70,70,200,0.7)" />
                <path d="M54 38 L54 62 L46 66 L46 42 Z" fill="rgba(50,50,160,0.8)" />
                {/* Bar 4 (medium-short) - teal */}
                <path d="M60 48 L52 44 L60 40 L68 44 Z" fill="#34D399" />
                <path d="M52 44 L52 62 L60 66 L60 48 Z" fill="rgba(20,140,100,0.6)" />
                <path d="M68 44 L68 62 L60 66 L60 48 Z" fill="rgba(15,110,80,0.7)" />
                {/* Trend line floating above */}
                <path d="M18 46 L32 38 L46 30 L60 36" stroke="#F472B6" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                {/* Trend line dots */}
                <circle cx="18" cy="46" r="2.5" fill="#F472B6" />
                <circle cx="32" cy="38" r="2.5" fill="#F472B6" />
                <circle cx="46" cy="30" r="2.5" fill="#F472B6" />
                <circle cx="60" cy="36" r="2.5" fill="#F472B6" />
              </g>
            </g>
          </FlyIn>

          {/* ═══ 12. DATABASE CYLINDER — decorative (3D Isometric) ═══ */}
          <FlyIn visible={v} from="left" delay={600} floatClass="iso-float">
            <g filter="url(#cardShadow)">
              <g transform="translate(335, 392)">
                {/* Stack of 3 database disks with isometric depth */}
                {/* Bottom disk */}
                <path d="M35 72 L5 60 L35 48 L65 60 Z" fill="rgba(96,165,250,0.12)" stroke="rgba(96,165,250,0.2)" strokeWidth="1" />
                <path d="M5 60 L5 68 L35 80 L35 72 Z" fill="rgba(30,80,160,0.4)" />
                <path d="M65 60 L65 68 L35 80 L35 72 Z" fill="rgba(20,60,130,0.45)" />
                <path d="M35 48 L5 60 L5 68 L35 56 Z" fill="rgba(40,100,200,0.3)" />
                <path d="M35 48 L65 60 L65 68 L35 56 Z" fill="rgba(30,80,170,0.35)" />
                <path d="M35 48 L5 60 L35 72 L65 60 Z" fill="rgba(96,165,250,0.18)" stroke="rgba(96,165,250,0.3)" strokeWidth="1" />
                {/* Middle disk */}
                <path d="M35 36 L5 24 L35 12 L65 24 Z" fill="rgba(96,165,250,0.12)" stroke="rgba(96,165,250,0.2)" strokeWidth="1" />
                <path d="M5 24 L5 48 L35 60 L35 36 Z" fill="rgba(30,80,160,0.35)" />
                <path d="M65 24 L65 48 L35 60 L35 36 Z" fill="rgba(20,60,130,0.4)" />
                <path d="M35 12 L5 24 L35 36 L65 24 Z" fill="rgba(96,165,250,0.22)" stroke="rgba(96,165,250,0.35)" strokeWidth="1" />
                {/* Data stripe on middle disk */}
                <path d="M20 24 L35 18 L50 24" stroke="rgba(96,165,250,0.5)" strokeWidth="1.5" fill="none" />
                {/* Top disk */}
                <path d="M5 0 L35 -12 L65 0 Z" fill="rgba(30,80,160,0.3)" />
                <path d="M65 0 L65 24 L35 36 L35 12 Z" fill="rgba(20,60,130,0.38)" />
                <path d="M5 0 L5 24 L35 36 L35 12 Z" fill="rgba(30,80,160,0.32)" />
                <path d="M35 -12 L5 0 L35 12 L65 0 Z" fill="rgba(96,165,250,0.28)" stroke="rgba(96,165,250,0.45)" strokeWidth="1.5" />
                {/* Top disk data stripes */}
                <path d="M20 0 L35 -6 L50 0" stroke="rgba(96,165,250,0.6)" strokeWidth="1.5" fill="none" />
                <path d="M25 3 L35 -1 L45 3" stroke="rgba(96,165,250,0.35)" strokeWidth="1" fill="none" />
                {/* Glowing indicator dot */}
                <circle cx="50" cy="-4" r="3" fill="#60A5FA" opacity="0.9">
                  <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
                </circle>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 13. DASHBOARD SCREEN — decorative (3D Isometric Monitor) ═══ */}
          <FlyIn visible={v} from="right" delay={650} floatClass="iso-float-alt">
            <g filter="url(#cardShadow)">
              <g transform="translate(675, 372)">
                {/* Monitor stand */}
                <path d="M45 82 L35 78 L45 74 L55 78 Z" fill="rgba(255,255,255,0.06)" />
                <path d="M35 78 L35 86 L45 90 L45 82 Z" fill="rgba(0,0,0,0.3)" />
                <path d="M55 78 L55 86 L45 90 L45 82 Z" fill="rgba(0,0,0,0.2)" />
                {/* Monitor base */}
                <path d="M55 86 L25 74 L55 62 L85 74 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <path d="M25 74 L25 80 L55 92 L55 86 Z" fill="rgba(0,0,0,0.25)" />
                <path d="M85 74 L85 80 L55 92 L55 86 Z" fill="rgba(0,0,0,0.2)" />
                {/* Monitor body - left depth face */}
                <path d="M4 8 L4 70 L12 74 L12 12 Z" fill="rgba(20,20,40,0.7)" />
                {/* Monitor body - right depth face */}
                <path d="M88 8 L88 70 L80 74 L80 12 Z" fill="rgba(15,15,30,0.7)" />
                {/* Monitor body - bottom depth face */}
                <path d="M4 70 L12 74 L80 74 L88 70 Z" fill="rgba(10,10,25,0.6)" />
                {/* Monitor screen bezel */}
                <rect x="4" y="4" width="84" height="66" rx="6"
                  fill="rgba(13,17,23,0.95)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                {/* Screen content - dashboard rows */}
                <rect x="10" y="10" width="72" height="3" rx="1.5" fill="rgba(99,102,241,0.5)" />
                <rect x="10" y="18" width="50" height="3" rx="1.5" fill="rgba(52,211,153,0.45)" />
                <rect x="10" y="26" width="62" height="3" rx="1.5" fill="rgba(251,191,36,0.4)" />
                <rect x="10" y="34" width="42" height="3" rx="1.5" fill="rgba(244,114,182,0.4)" />
                <rect x="10" y="42" width="56" height="3" rx="1.5" fill="rgba(167,139,250,0.4)" />
                {/* Mini chart in screen */}
                <rect x="10" y="50" width="8" height="10" rx="1" fill="rgba(99,102,241,0.4)" />
                <rect x="22" y="46" width="8" height="14" rx="1" fill="rgba(99,102,241,0.6)" />
                <rect x="34" y="52" width="8" height="8" rx="1" fill="rgba(52,211,153,0.5)" />
                {/* Screen top notch/camera */}
                <circle cx="46" cy="7" r="1.5" fill="rgba(255,255,255,0.15)" />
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
                fill="#34D399" fontFamily="JioTypeW05, sans-serif">99.9%</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1000} floatClass="iso-float">
            <g transform="translate(340, 340)">
              <rect x="0" y="0" width="72" height="36" rx="18"
                fill="rgba(99,102,241,0.8)" filter="url(#cardShadow)" />
              <text x="36" y="24" textAnchor="middle" fontSize="14" fontWeight="700"
                fill={C.white} fontFamily="JioTypeW05, sans-serif">1B+</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1050} floatClass="iso-float-alt">
            <g transform="translate(60, 340)">
              <rect x="0" y="0" width="68" height="34" rx="17"
                fill="rgba(244,114,182,0.8)" filter="url(#cardShadow)" />
              <text x="34" y="23" textAnchor="middle" fontSize="14" fontWeight="700"
                fill={C.white} fontFamily="JioTypeW05, sans-serif">24/7</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1100} floatClass="iso-float">
            <g transform="translate(960, 340)">
              <rect x="0" y="0" width="60" height="34" rx="17"
                fill="rgba(13,17,23,0.9)" stroke="rgba(52,211,153,0.5)" strokeWidth="1.5"
                filter="url(#cardShadow)" />
              <text x="30" y="23" textAnchor="middle" fontSize="13" fontWeight="700"
                fill="#34D399" fontFamily="JioTypeW05, sans-serif">UPI</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1150} floatClass="iso-float-alt">
            <g transform="translate(480, 210)">
              <rect x="0" y="0" width="55" height="30" rx="15"
                fill="url(#darkPurple)" filter="url(#cardShadow)" />
              <text x="27.5" y="20" textAnchor="middle" fontSize="12" fontWeight="700"
                fill={C.white} fontFamily="JioTypeW05, sans-serif">AI</text>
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

      {/* Interaction hint */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        marginTop: 8,
        paddingBottom: 4,
        fontFamily: "'JioTypeW05', sans-serif",
        fontSize: 12,
        color: 'rgba(200,210,255,0.65)',
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M5 2.5C5 1.67 5.67 1 6.5 1S8 1.67 8 2.5v4.25l1.5 1.5a1.5 1.5 0 0 1 0 2.12l-.88.88A1.5 1.5 0 0 1 7.5 11.25H5.75A2.75 2.75 0 0 1 3 8.5V5.5A1.5 1.5 0 0 1 4.5 4" stroke="rgba(200,210,255,0.65)" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
        Hover the icons to explore features
      </div>
    </div>
  );
}
