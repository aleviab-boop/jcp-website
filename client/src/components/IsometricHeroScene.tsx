import { useRef, useState, useEffect, useCallback } from 'react';

/* ─── Feature data mapped to isometric elements ─── */
const FEATURES = [
  {
    id: 'security',
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II, PCI DSS Level 1, GDPR compliant. End-to-end encryption with regular penetration testing.',
    color: '#3635F1',
    bg: '#EEF0FF',
    // SVG-native hotspot rect (viewBox coords 0 0 1100 600)
    sx: 153, sy: 170, sw: 164, sh: 177,
    // Tooltip anchor in SVG coords
    tipSvgX: 320, tipSvgY: 260,
    tipAnchor: 'right' as const,
  },
  {
    id: 'scalability',
    title: 'Instant Scalability',
    desc: 'Microservices architecture handling 1B+ orders. Horizontally scalable to meet any traffic surge.',
    color: '#3635F1',
    bg: '#EEF0FF',
    sx: 470, sy: 235, sw: 160, sh: 225,
    tipSvgX: 640, tipSvgY: 350,
    tipAnchor: 'right' as const,
  },
  {
    id: 'architecture',
    title: 'Composable Architecture',
    desc: 'Modular, API-first design. Integrate with your existing stack or build entirely on JCP.',
    color: '#3635F1',
    bg: '#EEF0FF',
    sx: 75, sy: 62, sw: 140, sh: 113,
    tipSvgX: 220, tipSvgY: 120,
    tipAnchor: 'right' as const,
  },
  {
    id: 'support',
    title: '24/7 Expert Support',
    desc: 'Dedicated success managers, priority SLA response, and proactive monitoring for enterprise accounts.',
    color: '#8B5CF6',
    bg: '#F3EEFF',
    sx: 10, sy: 440, sw: 120, sh: 138,
    tipSvgX: 140, tipSvgY: 510,
    tipAnchor: 'right' as const,
  },
  {
    id: 'innovation',
    title: 'Continuous Innovation',
    desc: '150+ new features shipped in 2025. Quarterly releases with zero-downtime deployments.',
    color: '#FF6B6B',
    bg: '#FFF0F0',
    sx: 488, sy: 0, sw: 125, sh: 200,
    tipSvgX: 620, tipSvgY: 80,
    tipAnchor: 'right' as const,
  },
  {
    id: 'india',
    title: 'India-First Platform',
    desc: "Built for India's unique commerce landscape — UPI, COD, regional languages, and hyperlocal delivery.",
    color: '#00C9A7',
    bg: '#ECFDF5',
    sx: 790, sy: 165, sw: 150, sh: 160,
    tipSvgX: 780, tipSvgY: 245,
    tipAnchor: 'left' as const,
  },
] as const;

type FeatureId = typeof FEATURES[number]['id'];

/* ─── Color palette ─── */
const C = {
  primary: '#3635F1',
  primaryLight: '#6C6BFF',
  primaryPale: '#E8E8FF',
  teal: '#00C9A7',
  tealLight: '#B2F5EA',
  gold: '#FFB547',
  goldLight: '#FFF3D6',
  coral: '#FF6B6B',
  coralLight: '#FFE0E0',
  purple: '#8B5CF6',
  purpleLight: '#EDE9FE',
  slate: '#64748B',
  slatePale: '#F1F5F9',
  white: '#FFFFFF',
  blue100: '#DBEAFE',
  blue200: '#BFDBFE',
  blue300: '#93C5FD',
  blue400: '#60A5FA',
};

/* ─── Fly-in direction configs ─── */
type FlyDir = 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'scale';

function getFlyTransform(dir: FlyDir, active: boolean): string {
  if (active) return 'translate(0,0) scale(1)';
  const d = 80;
  switch (dir) {
    case 'top': return `translate(0,-${d}) scale(0.8)`;
    case 'bottom': return `translate(0,${d}) scale(0.8)`;
    case 'left': return `translate(-${d},0) scale(0.8)`;
    case 'right': return `translate(${d},0) scale(0.8)`;
    case 'top-left': return `translate(-${d},-${d * 0.6}) scale(0.8)`;
    case 'top-right': return `translate(${d},-${d * 0.6}) scale(0.8)`;
    case 'bottom-left': return `translate(-${d},${d * 0.6}) scale(0.8)`;
    case 'bottom-right': return `translate(${d},${d * 0.6}) scale(0.8)`;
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
        transition: `opacity 0.7s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms, transform 0.8s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms`,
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

/* ─── Tooltip (positioned using SVG coordinate mapping) ─── */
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

  // Map SVG coords to pixel position within the container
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
    transition: 'opacity 0.25s ease, transform 0.25s ease',
    maxWidth: 280,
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
        className="rounded-2xl shadow-xl border px-5 py-4"
        style={{
          background: feature.bg,
          borderColor: `${feature.color}30`,
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: feature.color }} />
          <span
            className="text-sm font-bold tracking-tight"
            style={{ color: feature.color, fontFamily: 'var(--jio-font, "JioType", "Inter", sans-serif)' }}
          >
            {feature.title}
          </span>
        </div>
        <p
          className="text-xs leading-relaxed"
          style={{ color: '#374151', fontFamily: 'var(--jio-font, "JioType", "Inter", sans-serif)' }}
        >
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

  // Track container and SVG rects for tooltip positioning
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
    // Update rects on hover for accuracy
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

  // Close pinned on outside click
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
    <div ref={ref} className="w-full flex flex-col items-center py-8 md:py-14 overflow-visible">
      <div
        ref={containerRef}
        className="relative"
        style={{ width: '100%', maxWidth: 1100 }}
      >
        {/* ─── Instruction hint ─── */}
        <div
          className="text-center mb-4"
          style={{
            opacity: currentFeature ? 0 : (v ? 0.5 : 0),
            transition: 'opacity 0.4s ease 1.5s',
            fontFamily: 'var(--jio-font, "JioType", "Inter", sans-serif)',
            fontSize: '0.8125rem',
            color: '#64748B',
          }}
        >
          Hover or tap each element to explore features
        </div>

        {/* ─── Per-element tooltips ─── */}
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
            <linearGradient id="isoHeroPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={C.primary} />
              <stop offset="100%" stopColor={C.primaryLight} />
            </linearGradient>
            <linearGradient id="isoHeroTeal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={C.teal} />
              <stop offset="100%" stopColor="#00E5C3" />
            </linearGradient>
            <linearGradient id="isoHeroGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="100%" stopColor="#FFD080" />
            </linearGradient>
            <linearGradient id="isoHeroPurple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={C.purple} />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
            <filter id="isoShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#000" floodOpacity="0.08" />
            </filter>
          </defs>

          {/* ═══ 1. BASE PLATFORM ═══ */}
          <FlyIn visible={v} from="scale" delay={0} floatClass="iso-float-slow">
            <g filter="url(#isoShadow)">
              <path d="M550 540 L250 420 L550 300 L850 420 Z" fill={C.primaryPale} opacity="0.3" />
              <path d="M550 540 L250 420 L250 430 L550 550 Z" fill={C.primary} opacity="0.07" />
              <path d="M550 540 L850 420 L850 430 L550 550 Z" fill={C.primary} opacity="0.04" />
            </g>
          </FlyIn>

          {/* ═══ CONNECTION LINES ═══ */}
          <g style={{ opacity: v ? 0.25 : 0, transition: `opacity 1.2s ease ${1000}ms` }}>
            <line x1="235" y1="260" x2="550" y2="350" stroke={C.primary} strokeWidth="1.5" strokeDasharray="6 4" />
            <line x1="550" y1="350" x2="865" y2="250" stroke={C.teal} strokeWidth="1.5" strokeDasharray="6 4" />
            <line x1="550" y1="100" x2="550" y2="350" stroke={C.coral} strokeWidth="1.5" strokeDasharray="6 4" />
            <line x1="145" y1="127" x2="550" y2="350" stroke={C.primary} strokeWidth="1" strokeDasharray="4 4" />
            <line x1="70" y1="520" x2="550" y2="350" stroke={C.purple} strokeWidth="1" strokeDasharray="4 4" />
          </g>

          {/* ═══ 2. SERVER TOWER → Scalability ═══ */}
          <FlyIn visible={v} from="bottom" delay={150} floatClass="iso-float">
            <g
              style={{
                filter: currentId === 'scalability' ? 'brightness(1.08) drop-shadow(0 0 18px rgba(54,53,241,0.25))' : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'scalability' ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: '550px 350px',
              }}
            >
              <g filter="url(#isoShadow)">
                <g transform="translate(490, 255)">
                  {[0, 1, 2, 3].map(i => (
                    <g key={i} transform={`translate(0, ${i * 40})`}>
                      <rect x="0" y="0" width="120" height="36" rx="6" fill={i === 0 ? C.primary : i === 1 ? '#4F46E5' : i === 2 ? C.primaryLight : C.teal} />
                      <rect x="8" y="8" width="20" height="20" rx="4" fill={C.white} opacity="0.2" />
                      <circle cx="40" cy="18" r="4" fill={C.white} opacity="0.5" />
                      <circle cx="54" cy="18" r="4" fill={C.white} opacity="0.3" />
                      <rect x="68" y="12" width="40" height="4" rx="2" fill={C.white} opacity="0.25" />
                      <rect x="68" y="20" width="28" height="4" rx="2" fill={C.white} opacity="0.15" />
                    </g>
                  ))}
                </g>
              </g>
              <g style={{ opacity: currentId === 'scalability' ? 0 : 0.7, transition: 'opacity 0.3s ease' }}>
                <rect x="505" y="420" width="90" height="22" rx="11" fill={C.white} stroke={C.primary} strokeWidth="1" />
                <text x="550" y="435" textAnchor="middle" fontSize="10" fontWeight="600" fill={C.primary} fontFamily="Inter, sans-serif">Scalability</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 3. SHIELD → Enterprise Security ═══ */}
          <FlyIn visible={v} from="left" delay={350} floatClass="iso-float-alt">
            <g
              style={{
                filter: currentId === 'security' ? 'brightness(1.08) drop-shadow(0 0 18px rgba(54,53,241,0.25))' : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'security' ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: '235px 260px',
              }}
            >
              <g filter="url(#isoShadow)">
                <g transform="translate(180, 200)">
                  <path d="M55 0 C55 0 110 10 110 10 L110 70 C110 100 55 120 55 120 C55 120 0 100 0 70 L0 10 Z" fill="url(#isoHeroPrimary)" />
                  <path d="M55 10 C55 10 100 18 100 18 L100 65 C100 90 55 108 55 108 C55 108 10 90 10 65 L10 18 Z" fill={C.white} opacity="0.15" />
                  <rect x="35" y="40" width="40" height="30" rx="5" fill={C.white} opacity="0.3" />
                  <circle cx="55" cy="52" r="8" fill={C.white} opacity="0.5" />
                  <rect x="52" y="58" width="6" height="10" rx="2" fill={C.white} opacity="0.5" />
                </g>
              </g>
              <g style={{ opacity: currentId === 'security' ? 0 : 0.7, transition: 'opacity 0.3s ease' }}>
                <rect x="180" y="330" width="80" height="22" rx="11" fill={C.white} stroke={C.primary} strokeWidth="1" />
                <text x="220" y="345" textAnchor="middle" fontSize="10" fontWeight="600" fill={C.primary} fontFamily="Inter, sans-serif">Security</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 4. GLOBE → India-First ═══ */}
          <FlyIn visible={v} from="right" delay={500} floatClass="iso-float">
            <g
              style={{
                filter: currentId === 'india' ? 'brightness(1.08) drop-shadow(0 0 18px rgba(0,201,167,0.25))' : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'india' ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: '865px 250px',
              }}
            >
              <g filter="url(#isoShadow)">
                <g transform="translate(810, 195)">
                  <circle cx="55" cy="55" r="52" fill={C.tealLight} opacity="0.3" />
                  <circle cx="55" cy="55" r="42" fill={C.white} stroke={C.teal} strokeWidth="2" />
                  <ellipse cx="55" cy="55" rx="20" ry="42" fill="none" stroke={C.teal} strokeWidth="1" opacity="0.3" />
                  <line x1="13" y1="55" x2="97" y2="55" stroke={C.teal} strokeWidth="1" opacity="0.3" />
                  <line x1="55" y1="13" x2="55" y2="97" stroke={C.teal} strokeWidth="1" opacity="0.3" />
                  <path d="M40 35 Q55 25 70 35 Q75 50 65 60 Q55 70 45 60 Q35 50 40 35 Z" fill={C.teal} opacity="0.25" />
                  <circle cx="55" cy="48" r="4" fill={C.teal} opacity="0.6" />
                </g>
                <circle r="5" fill={C.teal} opacity="0.6">
                  <animateMotion dur="8s" repeatCount="indefinite" path="M865,250 A60,60 0 1,1 865,249.99 Z" />
                </circle>
              </g>
              <g style={{ opacity: currentId === 'india' ? 0 : 0.7, transition: 'opacity 0.3s ease' }}>
                <rect x="830" y="185" width="80" height="22" rx="11" fill={C.white} stroke={C.teal} strokeWidth="1" />
                <text x="870" y="200" textAnchor="middle" fontSize="10" fontWeight="600" fill={C.teal} fontFamily="Inter, sans-serif">India-First</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 5. ROCKET → Continuous Innovation ═══ */}
          <FlyIn visible={v} from="top" delay={300} floatClass="iso-float-alt">
            <g
              style={{
                filter: currentId === 'innovation' ? 'brightness(1.08) drop-shadow(0 0 18px rgba(255,107,107,0.25))' : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'innovation' ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: '550px 100px',
              }}
            >
              <g filter="url(#isoShadow)">
                <g transform="translate(500, 30)">
                  <ellipse cx="50" cy="80" rx="22" ry="50" fill="url(#isoHeroPrimary)" />
                  <ellipse cx="50" cy="65" rx="14" ry="28" fill={C.white} opacity="0.18" />
                  <path d="M30 38 C30 18 50 2 50 2 C50 2 70 18 70 38" fill={C.coral} />
                  <circle cx="50" cy="60" r="10" fill={C.white} />
                  <circle cx="50" cy="60" r="7" fill="#D6EAFF" />
                  <path d="M28 105 L12 125 L36 116 Z" fill={C.coral} opacity="0.75" />
                  <path d="M72 105 L88 125 L64 116 Z" fill={C.coral} opacity="0.75" />
                </g>
                {/* Flame */}
                <g transform="translate(500, 30)">
                  <path d="M36 128 L50 160 L64 128" fill={C.coral} opacity="0.8">
                    <animate attributeName="d" values="M36 128 L50 160 L64 128;M40 128 L50 150 L60 128;M36 128 L50 160 L64 128" dur="0.4s" repeatCount="indefinite" />
                  </path>
                  <path d="M40 128 L50 148 L60 128" fill={C.gold} opacity="0.9">
                    <animate attributeName="d" values="M40 128 L50 148 L60 128;M43 128 L50 140 L57 128;M40 128 L50 148 L60 128" dur="0.3s" repeatCount="indefinite" />
                  </path>
                </g>
              </g>
              <g style={{ opacity: currentId === 'innovation' ? 0 : 0.7, transition: 'opacity 0.3s ease' }}>
                <rect x="508" y="18" width="85" height="22" rx="11" fill={C.white} stroke={C.coral} strokeWidth="1" />
                <text x="550" y="33" textAnchor="middle" fontSize="10" fontWeight="600" fill={C.coral} fontFamily="Inter, sans-serif">Innovation</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 6. LARGE GEAR — decorative ═══ */}
          <FlyIn visible={v} from="bottom-left" delay={650} floatClass="iso-rotate-slow" extraStyle={{ transformOrigin: '140px 430px' }}>
            <g transform="translate(90, 380)">
              <circle cx="50" cy="50" r="42" fill={C.slatePale} stroke={C.slate} strokeWidth="2" />
              <circle cx="50" cy="50" r="20" fill={C.white} stroke={C.slate} strokeWidth="2" />
              <rect x="43" y="2" width="14" height="14" rx="3" fill={C.slatePale} stroke={C.slate} strokeWidth="1.2" />
              <rect x="43" y="84" width="14" height="14" rx="3" fill={C.slatePale} stroke={C.slate} strokeWidth="1.2" />
              <rect x="2" y="43" width="14" height="14" rx="3" fill={C.slatePale} stroke={C.slate} strokeWidth="1.2" />
              <rect x="84" y="43" width="14" height="14" rx="3" fill={C.slatePale} stroke={C.slate} strokeWidth="1.2" />
              <rect x="12" y="12" width="12" height="12" rx="3" fill={C.slatePale} stroke={C.slate} strokeWidth="1" transform="rotate(45 18 18)" />
              <rect x="76" y="12" width="12" height="12" rx="3" fill={C.slatePale} stroke={C.slate} strokeWidth="1" transform="rotate(45 82 18)" />
              <rect x="12" y="76" width="12" height="12" rx="3" fill={C.slatePale} stroke={C.slate} strokeWidth="1" transform="rotate(45 18 82)" />
              <rect x="76" y="76" width="12" height="12" rx="3" fill={C.slatePale} stroke={C.slate} strokeWidth="1" transform="rotate(45 82 82)" />
            </g>
          </FlyIn>

          {/* ═══ 7. SMALLER GEAR — decorative ═══ */}
          <FlyIn visible={v} from="bottom-right" delay={700} floatClass="iso-rotate-slow-reverse" extraStyle={{ transformOrigin: '960px 430px' }}>
            <g transform="translate(920, 395)">
              <circle cx="35" cy="35" r="30" fill={C.tealLight} stroke={C.teal} strokeWidth="1.5" />
              <circle cx="35" cy="35" r="14" fill={C.white} stroke={C.teal} strokeWidth="1.5" />
              <rect x="29" y="1" width="12" height="10" rx="2.5" fill={C.tealLight} stroke={C.teal} strokeWidth="1" />
              <rect x="29" y="59" width="12" height="10" rx="2.5" fill={C.tealLight} stroke={C.teal} strokeWidth="1" />
              <rect x="1" y="29" width="10" height="12" rx="2.5" fill={C.tealLight} stroke={C.teal} strokeWidth="1" />
              <rect x="59" y="29" width="10" height="12" rx="2.5" fill={C.tealLight} stroke={C.teal} strokeWidth="1" />
            </g>
          </FlyIn>

          {/* ═══ 8. API BLOCK → Composable Architecture ═══ */}
          <FlyIn visible={v} from="top-left" delay={450} floatClass="iso-float">
            <g
              style={{
                filter: currentId === 'architecture' ? 'brightness(1.08) drop-shadow(0 0 18px rgba(54,53,241,0.25))' : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'architecture' ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: '145px 127px',
              }}
            >
              <g transform="translate(100, 100)">
                <rect x="0" y="0" width="90" height="55" rx="12" fill={C.primary} filter="url(#isoShadow)" />
                <text x="45" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">API</text>
                <text x="45" y="42" textAnchor="middle" fontSize="11" fill={C.white} opacity="0.75" fontFamily="Inter, sans-serif">Gateway</text>
              </g>
              <g style={{ opacity: currentId === 'architecture' ? 0 : 0.7, transition: 'opacity 0.3s ease' }}>
                <rect x="95" y="82" width="100" height="22" rx="11" fill={C.white} stroke={C.primary} strokeWidth="1" />
                <text x="145" y="97" textAnchor="middle" fontSize="10" fontWeight="600" fill={C.primary} fontFamily="Inter, sans-serif">Architecture</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 9. PAYMENTS BLOCK — decorative ═══ */}
          <FlyIn visible={v} from="top-right" delay={550} floatClass="iso-float-alt">
            <g transform="translate(880, 100)">
              <rect x="0" y="0" width="90" height="55" rx="12" fill="url(#isoHeroGold)" filter="url(#isoShadow)" />
              <circle cx="45" cy="27" r="14" stroke={C.white} strokeWidth="2" fill="none" />
              <text x="45" y="33" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">₹</text>
            </g>
          </FlyIn>

          {/* ═══ 10. HEADSET → 24/7 Expert Support ═══ */}
          <FlyIn visible={v} from="bottom-left" delay={800} floatClass="iso-float-alt">
            <g
              style={{
                filter: currentId === 'support' ? 'brightness(1.08) drop-shadow(0 0 18px rgba(139,92,246,0.25))' : 'none',
                transition: 'filter 0.3s ease, transform 0.3s ease',
                transform: currentId === 'support' ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: '70px 520px',
              }}
            >
              <g filter="url(#isoShadow)">
                <g transform="translate(30, 480)">
                  <circle cx="40" cy="40" r="38" fill={C.purpleLight} />
                  <path d="M40 14 C26 14 16 24 16 36 V44" stroke={C.purple} strokeWidth="4" strokeLinecap="round" fill="none" />
                  <path d="M40 14 C54 14 64 24 64 36 V44" stroke={C.purple} strokeWidth="4" strokeLinecap="round" fill="none" />
                  <rect x="10" y="40" width="14" height="18" rx="7" fill={C.purple} />
                  <rect x="56" y="40" width="14" height="18" rx="7" fill={C.purple} />
                </g>
              </g>
              <g style={{ opacity: currentId === 'support' ? 0 : 0.7, transition: 'opacity 0.3s ease' }}>
                <rect x="30" y="460" width="80" height="22" rx="11" fill={C.white} stroke={C.purple} strokeWidth="1" />
                <text x="70" y="475" textAnchor="middle" fontSize="10" fontWeight="600" fill={C.purple} fontFamily="Inter, sans-serif">24/7 Support</text>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 11. CHART — decorative ═══ */}
          <FlyIn visible={v} from="bottom-right" delay={850} floatClass="iso-float">
            <g filter="url(#isoShadow)">
              <g transform="translate(990, 460)">
                <rect x="0" y="0" width="80" height="60" rx="12" fill={C.white} stroke="#E2E8F0" strokeWidth="1.5" />
                <rect x="12" y="34" width="10" height="18" rx="3" fill={C.primaryPale} />
                <rect x="26" y="22" width="10" height="30" rx="3" fill={C.primaryLight} />
                <rect x="40" y="12" width="10" height="40" rx="3" fill={C.primary} />
                <rect x="54" y="28" width="10" height="24" rx="3" fill={C.teal} />
                <path d="M17 30 L31 18 L45 8 L59 24" stroke={C.coral} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </g>
            </g>
          </FlyIn>

          {/* ═══ 12. DATABASE CYLINDER — decorative ═══ */}
          <FlyIn visible={v} from="left" delay={600} floatClass="iso-float">
            <g filter="url(#isoShadow)">
              <g transform="translate(340, 400)">
                <ellipse cx="30" cy="50" rx="30" ry="10" fill={C.blue300} />
                <rect x="0" y="20" width="60" height="30" fill={C.blue200} />
                <ellipse cx="30" cy="20" rx="30" ry="10" fill={C.blue100} />
                <ellipse cx="30" cy="20" rx="30" ry="10" fill="none" stroke={C.blue400} strokeWidth="1.5" />
                <ellipse cx="30" cy="35" rx="30" ry="10" fill="none" stroke={C.blue400} strokeWidth="0.8" opacity="0.4" />
                <ellipse cx="30" cy="50" rx="30" ry="10" fill="none" stroke={C.blue400} strokeWidth="1.5" />
              </g>
            </g>
          </FlyIn>

          {/* ═══ 13. DASHBOARD SCREEN — decorative ═══ */}
          <FlyIn visible={v} from="right" delay={650} floatClass="iso-float-alt">
            <g filter="url(#isoShadow)">
              <g transform="translate(680, 380)">
                <rect x="0" y="0" width="80" height="55" rx="6" fill={C.white} stroke="#E2E8F0" strokeWidth="1.5" />
                <rect x="8" y="8" width="64" height="4" rx="2" fill={C.primaryPale} />
                <rect x="8" y="16" width="45" height="4" rx="2" fill={C.tealLight} />
                <rect x="8" y="24" width="55" height="4" rx="2" fill={C.goldLight} />
                <rect x="8" y="32" width="38" height="4" rx="2" fill={C.coralLight} />
                <rect x="8" y="40" width="50" height="4" rx="2" fill={C.purpleLight} />
                <rect x="34" y="55" width="12" height="10" fill="#E2E8F0" />
                <rect x="24" y="63" width="32" height="4" rx="2" fill="#CBD5E1" />
              </g>
            </g>
          </FlyIn>

          {/* ═══ STAT BADGES ═══ */}
          <FlyIn visible={v} from="scale" delay={900} floatClass="iso-float-alt">
            <g transform="translate(650, 300)">
              <rect x="0" y="0" width="90" height="40" rx="20" fill={C.white} stroke={C.teal} strokeWidth="2" filter="url(#isoShadow)" />
              <text x="45" y="26" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.teal} fontFamily="Inter, sans-serif">99.9%</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1000} floatClass="iso-float">
            <g transform="translate(340, 340)">
              <rect x="0" y="0" width="72" height="36" rx="18" fill={C.primary} filter="url(#isoShadow)" />
              <text x="36" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">1B+</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1050} floatClass="iso-float-alt">
            <g transform="translate(60, 340)">
              <rect x="0" y="0" width="68" height="34" rx="17" fill={C.coral} filter="url(#isoShadow)" />
              <text x="34" y="23" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">24/7</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1100} floatClass="iso-float">
            <g transform="translate(960, 340)">
              <rect x="0" y="0" width="60" height="34" rx="17" fill={C.white} stroke={C.teal} strokeWidth="2" filter="url(#isoShadow)" />
              <text x="30" y="23" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.teal} fontFamily="Inter, sans-serif">UPI</text>
            </g>
          </FlyIn>

          <FlyIn visible={v} from="scale" delay={1150} floatClass="iso-float-alt">
            <g transform="translate(480, 210)">
              <rect x="0" y="0" width="55" height="30" rx="15" fill="url(#isoHeroPurple)" filter="url(#isoShadow)" />
              <text x="27.5" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">AI</text>
            </g>
          </FlyIn>

          {/* ═══ PARTICLES & SPARKLES ═══ */}
          <g style={{ opacity: v ? 1 : 0, transition: `opacity 1.5s ease ${1300}ms` }}>
            <circle cx="420" cy="180" r="5" fill={C.primaryPale} opacity="0.6">
              <animate attributeName="cy" values="180;165;180" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="700" cy="180" r="4" fill={C.tealLight} opacity="0.5">
              <animate attributeName="cy" values="180;165;180" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="300" cy="480" r="5" fill={C.goldLight} opacity="0.4">
              <animate attributeName="cy" values="480;465;480" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="800" cy="480" r="4" fill={C.coralLight} opacity="0.4">
              <animate attributeName="cy" values="480;465;480" dur="2.8s" repeatCount="indefinite" />
            </circle>

            {/* Sparkle stars */}
            <g opacity="0.5">
              <path d="M80 60 L84 50 L88 60 L98 64 L88 68 L84 78 L80 68 L70 64 Z" fill={C.gold}>
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
              </path>
              <path d="M1020 70 L1024 62 L1028 70 L1036 74 L1028 78 L1024 86 L1020 78 L1012 74 Z" fill={C.primaryLight}>
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.5s" repeatCount="indefinite" />
              </path>
              <path d="M50 200 L53 192 L56 200 L64 203 L56 206 L53 214 L50 206 L42 203 Z" fill={C.teal}>
                <animate attributeName="opacity" values="0.4;0.9;0.4" dur="1.8s" repeatCount="indefinite" />
              </path>
              <path d="M1060 300 L1063 293 L1066 300 L1073 303 L1066 306 L1063 313 L1060 306 L1053 303 Z" fill={C.gold}>
                <animate attributeName="opacity" values="0.3;0.7;0.3" dur="3s" repeatCount="indefinite" />
              </path>
            </g>
          </g>

          {/* ═══ SVG-NATIVE HOTSPOT LAYER (on top of everything) ═══ */}
          {/* These transparent rects are in SVG coordinate space so they perfectly align with the visual elements */}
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
