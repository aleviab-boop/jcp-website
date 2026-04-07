import React, { useRef, useState, useEffect } from 'react';

/* ─── Color palette (warm isometric tones inspired by jiocommerce.io) ─── */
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
  const d = 80; // distance in px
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

/* ─── FlyIn wrapper for SVG <g> elements ─── */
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
  delay: number; // ms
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

export function IsometricHeroScene() {
  const { ref, visible } = useReveal(0.1);

  // Check reduced motion preference
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // If reduced motion, show everything immediately
  const v = reducedMotion ? true : visible;

  return (
    <div ref={ref} className="w-full flex justify-center py-8 md:py-14 overflow-visible">
      <div
        style={{
          width: '100%',
          maxWidth: 1100,
        }}
      >
        <svg
          viewBox="0 0 1100 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          style={{ height: 'auto', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="isoHeroPrimary" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.primary} />
              <stop offset="100%" stopColor={C.primaryLight} />
            </linearGradient>
            <linearGradient id="isoHeroTeal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={C.teal} />
              <stop offset="100%" stopColor="#00E4BF" />
            </linearGradient>
            <linearGradient id="isoHeroGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={C.gold} />
              <stop offset="100%" stopColor="#FFD080" />
            </linearGradient>
            <linearGradient id="isoHeroPurple" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.purple} />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
            <linearGradient id="isoHeroCoral" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={C.coral} />
              <stop offset="100%" stopColor="#FF9999" />
            </linearGradient>
            <filter id="isoShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor={C.primary} floodOpacity="0.1" />
            </filter>
            <filter id="isoGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* ═══ 1. BASE PLATFORM — scale in from center (delay: 0ms) ═══ */}
          <FlyIn visible={v} from="scale" delay={0} floatClass="iso-float-slow">
            <path d="M550 500 L880 380 L550 260 L220 380 Z" fill={C.primaryPale} opacity="0.35" />
            <path d="M220 380 L220 410 L550 530 L550 500 Z" fill="#D5D5FF" opacity="0.25" />
            <path d="M880 380 L880 410 L550 530 L550 500 Z" fill="#BCBBFF" opacity="0.25" />
          </FlyIn>

          {/* ═══ 2. CENTRAL SERVER TOWER — rise from bottom (delay: 150ms) ═══ */}
          <FlyIn visible={v} from="bottom" delay={150} floatClass="iso-float">
            <g filter="url(#isoShadow)">
              {/* Bottom server block */}
              <path d="M490 380 L550 410 L610 380 L550 350 Z" fill={C.blue100} />
              <path d="M490 380 L490 410 L550 440 L550 410 Z" fill={C.blue300} />
              <path d="M610 380 L610 410 L550 440 L550 410 Z" fill={C.blue400} />
              {/* Middle server block */}
              <path d="M490 340 L550 370 L610 340 L550 310 Z" fill={C.primaryPale} />
              <path d="M490 340 L490 370 L550 400 L550 370 Z" fill="#C7C6FF" />
              <path d="M610 340 L610 370 L550 400 L550 370 Z" fill="#A5A4FF" />
              {/* Top server block */}
              <path d="M490 300 L550 330 L610 300 L550 270 Z" fill={C.primaryPale} />
              <path d="M490 300 L490 330 L550 360 L550 330 Z" fill="#B5B4FF" />
              <path d="M610 300 L610 330 L550 360 L550 330 Z" fill="#9897FF" />
              {/* Status LEDs */}
              <circle cx="510" cy="360" r="4" fill={C.teal}>
                <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="522" cy="366" r="4" fill={C.teal}>
                <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="510" cy="320" r="4" fill={C.primary}>
                <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="522" cy="326" r="4" fill={C.gold}>
                <animate attributeName="opacity" values="0.4;1;0.4" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="510" cy="398" r="4" fill={C.coral}>
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" />
              </circle>
            </g>
          </FlyIn>

          {/* ═══ 3. SHIELD — fly in from left (delay: 350ms) ═══ */}
          <FlyIn visible={v} from="left" delay={350} floatClass="iso-float-alt">
            <g filter="url(#isoShadow)">
              <g transform="translate(180, 200)">
                <path
                  d="M55 10 L100 28 L100 70 C100 100 55 120 55 120 C55 120 10 100 10 70 L10 28 Z"
                  fill="url(#isoHeroPrimary)" opacity="0.92"
                />
                <path
                  d="M55 20 L90 34 L90 68 C90 92 55 110 55 110 C55 110 20 92 20 68 L20 34 Z"
                  fill={C.white} opacity="0.15"
                />
                <rect x="42" y="56" width="26" height="22" rx="5" fill={C.white} />
                <path d="M47 56 V47 C47 39 63 39 63 47 V56" stroke={C.white} strokeWidth="4" fill="none" />
                <circle cx="55" cy="67" r="4" fill={C.primary} />
                <rect x="53" y="67" width="4" height="6" rx="2" fill={C.primary} />
              </g>
              <circle cx="235" cy="265" r="60" fill="none" stroke={C.primaryLight} strokeWidth="1.5" opacity="0.3">
                <animate attributeName="r" values="60;80;60" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
              </circle>
            </g>
          </FlyIn>

          {/* ═══ 4. GLOBE — fly in from right (delay: 500ms) ═══ */}
          <FlyIn visible={v} from="right" delay={500} floatClass="iso-float">
            <g filter="url(#isoShadow)">
              <g transform="translate(810, 195)">
                <circle cx="55" cy="55" r="55" fill={C.tealLight} />
                <circle cx="55" cy="55" r="55" fill="none" stroke={C.teal} strokeWidth="2" />
                <ellipse cx="55" cy="55" rx="55" ry="18" fill="none" stroke={C.teal} strokeWidth="1" opacity="0.5" />
                <ellipse cx="55" cy="55" rx="55" ry="38" fill="none" stroke={C.teal} strokeWidth="1" opacity="0.4" />
                <ellipse cx="55" cy="55" rx="18" ry="55" fill="none" stroke={C.teal} strokeWidth="1" opacity="0.5" />
                <circle cx="66" cy="50" r="6" fill={C.teal}>
                  <animate attributeName="r" values="6;8;6" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
                </circle>
                <path d="M25 32 Q55 12 85 32" stroke={C.teal} strokeWidth="1.5" fill="none" opacity="0.4" strokeDasharray="4 3">
                  <animate attributeName="stroke-dashoffset" values="0;-14" dur="2s" repeatCount="indefinite" />
                </path>
              </g>
              <circle r="5" fill={C.teal} opacity="0.6">
                <animateMotion dur="8s" repeatCount="indefinite" path="M865,250 A60,60 0 1,1 865,249.9 Z" />
              </circle>
            </g>
          </FlyIn>

          {/* ═══ 5. ROCKET — fly in from top (delay: 300ms) ═══ */}
          <FlyIn visible={v} from="top" delay={300} floatClass="iso-float-alt">
            <g filter="url(#isoShadow)">
              <g transform="translate(500, 30)">
                <ellipse cx="50" cy="80" rx="22" ry="50" fill="url(#isoHeroPrimary)" />
                <ellipse cx="50" cy="65" rx="14" ry="28" fill={C.white} opacity="0.18" />
                <path d="M30 38 C30 18 50 2 50 2 C50 2 70 18 70 38" fill={C.coral} />
                <circle cx="50" cy="60" r="10" fill={C.white} />
                <circle cx="50" cy="60" r="7" fill="#D6EAFF" />
                <path d="M28 105 L12 125 L36 116 Z" fill={C.coral} opacity="0.75" />
                <path d="M72 105 L88 125 L64 116 Z" fill={C.coral} opacity="0.75" />
                <path d="M36 128 L50 160 L64 128" fill={C.gold} opacity="0.7">
                  <animate attributeName="d" values="M36 128 L50 160 L64 128;M40 128 L50 150 L60 128;M36 128 L50 160 L64 128" dur="0.4s" repeatCount="indefinite" />
                </path>
                <path d="M40 128 L50 148 L60 128" fill={C.gold} opacity="0.9">
                  <animate attributeName="d" values="M40 128 L50 148 L60 128;M43 128 L50 140 L57 128;M40 128 L50 148 L60 128" dur="0.3s" repeatCount="indefinite" />
                </path>
              </g>
            </g>
          </FlyIn>

          {/* ═══ 6. LARGE GEAR — fly in from bottom-left (delay: 650ms) ═══ */}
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

          {/* ═══ 7. SMALLER GEAR — fly in from bottom-right (delay: 700ms) ═══ */}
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

          {/* ═══ 8. API BLOCK — fly in from top-left (delay: 450ms) ═══ */}
          <FlyIn visible={v} from="top-left" delay={450} floatClass="iso-float">
            <g transform="translate(100, 100)">
              <rect x="0" y="0" width="90" height="55" rx="12" fill={C.primary} filter="url(#isoShadow)" />
              <text x="45" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">API</text>
              <text x="45" y="42" textAnchor="middle" fontSize="11" fill={C.white} opacity="0.75" fontFamily="Inter, sans-serif">Gateway</text>
            </g>
          </FlyIn>

          {/* ═══ 9. PAYMENTS BLOCK — fly in from top-right (delay: 550ms) ═══ */}
          <FlyIn visible={v} from="top-right" delay={550} floatClass="iso-float-alt">
            <g transform="translate(880, 100)">
              <rect x="0" y="0" width="90" height="55" rx="12" fill="url(#isoHeroGold)" filter="url(#isoShadow)" />
              <circle cx="45" cy="27" r="14" stroke={C.white} strokeWidth="2" fill="none" />
              <text x="45" y="33" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">₹</text>
            </g>
          </FlyIn>

          {/* ═══ 10. HEADSET — fly in from bottom-left (delay: 800ms) ═══ */}
          <FlyIn visible={v} from="bottom-left" delay={800} floatClass="iso-float-alt">
            <g filter="url(#isoShadow)">
              <g transform="translate(30, 480)">
                <circle cx="40" cy="40" r="38" fill={C.purpleLight} />
                <path d="M40 14 C26 14 16 24 16 36 V44" stroke={C.purple} strokeWidth="4" strokeLinecap="round" fill="none" />
                <path d="M40 14 C54 14 64 24 64 36 V44" stroke={C.purple} strokeWidth="4" strokeLinecap="round" fill="none" />
                <rect x="10" y="40" width="14" height="18" rx="7" fill={C.purple} />
                <rect x="56" y="40" width="14" height="18" rx="7" fill={C.purple} />
              </g>
            </g>
          </FlyIn>

          {/* ═══ 11. CHART — fly in from bottom-right (delay: 850ms) ═══ */}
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

          {/* ═══ 12. DATABASE CYLINDER — fly in from left (delay: 600ms) ═══ */}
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

          {/* ═══ 13. DASHBOARD SCREEN — fly in from right (delay: 650ms) ═══ */}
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

          {/* ═══ 14. CONNECTION LINES — fade in last (delay: 1000ms) ═══ */}
          <g
            style={{
              opacity: v ? 0.3 : 0,
              transition: `opacity 1.2s ease ${1000}ms`,
            }}
          >
            <path d="M310 280 Q420 290 490 340" stroke={C.primaryLight} strokeWidth="2" strokeDasharray="6 5" fill="none">
              <animate attributeName="stroke-dashoffset" values="0;-22" dur="3s" repeatCount="indefinite" />
            </path>
            <path d="M810 260 Q700 290 610 340" stroke={C.teal} strokeWidth="2" strokeDasharray="6 5" fill="none">
              <animate attributeName="stroke-dashoffset" values="0;-22" dur="3s" repeatCount="indefinite" />
            </path>
            <path d="M550 200 L550 270" stroke={C.coral} strokeWidth="2" strokeDasharray="6 5" fill="none">
              <animate attributeName="stroke-dashoffset" values="0;-22" dur="2s" repeatCount="indefinite" />
            </path>
            <path d="M190 155 Q210 200 230 220" stroke={C.primaryLight} strokeWidth="1.5" strokeDasharray="5 4" fill="none">
              <animate attributeName="stroke-dashoffset" values="0;-18" dur="2.5s" repeatCount="indefinite" />
            </path>
            <path d="M880 155 Q870 200 850 220" stroke={C.gold} strokeWidth="1.5" strokeDasharray="5 4" fill="none">
              <animate attributeName="stroke-dashoffset" values="0;-18" dur="2.5s" repeatCount="indefinite" />
            </path>
            <path d="M190 430 Q350 410 490 380" stroke={C.slate} strokeWidth="1.5" strokeDasharray="5 4" fill="none">
              <animate attributeName="stroke-dashoffset" values="0;-20" dur="4s" repeatCount="indefinite" />
            </path>
            <path d="M920 430 Q760 410 610 380" stroke={C.teal} strokeWidth="1.5" strokeDasharray="5 4" fill="none">
              <animate attributeName="stroke-dashoffset" values="0;-20" dur="4s" repeatCount="indefinite" />
            </path>
            <path d="M400 420 Q450 400 490 390" stroke={C.blue400} strokeWidth="1.5" strokeDasharray="5 4" fill="none">
              <animate attributeName="stroke-dashoffset" values="0;-16" dur="3s" repeatCount="indefinite" />
            </path>
            <path d="M680 410 Q640 400 610 390" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="5 4" fill="none">
              <animate attributeName="stroke-dashoffset" values="0;-16" dur="3s" repeatCount="indefinite" />
            </path>
          </g>

          {/* ═══ 15. STAT BADGES — pop in with stagger (delay: 900-1200ms) ═══ */}
          {/* 99.9% */}
          <FlyIn visible={v} from="scale" delay={900} floatClass="iso-float-alt">
            <g transform="translate(650, 300)">
              <rect x="0" y="0" width="90" height="40" rx="20" fill={C.white} stroke={C.teal} strokeWidth="2" filter="url(#isoShadow)" />
              <text x="45" y="26" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.teal} fontFamily="Inter, sans-serif">99.9%</text>
            </g>
          </FlyIn>

          {/* 1B+ */}
          <FlyIn visible={v} from="scale" delay={1000} floatClass="iso-float">
            <g transform="translate(340, 340)">
              <rect x="0" y="0" width="72" height="36" rx="18" fill={C.primary} filter="url(#isoShadow)" />
              <text x="36" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">1B+</text>
            </g>
          </FlyIn>

          {/* 24/7 */}
          <FlyIn visible={v} from="scale" delay={1050} floatClass="iso-float-alt">
            <g transform="translate(60, 340)">
              <rect x="0" y="0" width="68" height="34" rx="17" fill={C.coral} filter="url(#isoShadow)" />
              <text x="34" y="23" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">24/7</text>
            </g>
          </FlyIn>

          {/* UPI */}
          <FlyIn visible={v} from="scale" delay={1100} floatClass="iso-float">
            <g transform="translate(960, 340)">
              <rect x="0" y="0" width="60" height="34" rx="17" fill={C.white} stroke={C.teal} strokeWidth="2" filter="url(#isoShadow)" />
              <text x="30" y="23" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.teal} fontFamily="Inter, sans-serif">UPI</text>
            </g>
          </FlyIn>

          {/* AI */}
          <FlyIn visible={v} from="scale" delay={1150} floatClass="iso-float-alt">
            <g transform="translate(480, 210)">
              <rect x="0" y="0" width="55" height="30" rx="15" fill="url(#isoHeroPurple)" filter="url(#isoShadow)" />
              <text x="27.5" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.white} fontFamily="Inter, sans-serif">AI</text>
            </g>
          </FlyIn>

          {/* ═══ 16. PARTICLES & SPARKLES — fade in last (delay: 1300ms) ═══ */}
          <g
            style={{
              opacity: v ? 1 : 0,
              transition: `opacity 1.5s ease ${1300}ms`,
            }}
          >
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
