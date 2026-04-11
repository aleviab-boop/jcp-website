import React from 'react';

/* ─── Shared isometric transform ─── */
const ISO = 'skewY(-6deg)';
const ISO_R = 'skewY(6deg)';

/* ─── Color palette (inspired by jiocommerce.io warm isometric style) ─── */
const C = {
  primary: '#0057FF',
  primaryLight: '#6C6BFF',
  primaryPale: '#E8E8FF',
  teal: '#00C9A7',
  tealLight: '#B2F5EA',
  gold: '#FFB547',
  goldLight: '#FFF3D6',
  coral: '#FF6B6B',
  coralLight: '#FFE0E0',
  blue: '#4A90D9',
  blueLight: '#D6EAFF',
  purple: '#8B5CF6',
  purpleLight: '#EDE9FE',
  slate: '#64748B',
  slatePale: '#F1F5F9',
  white: '#FFFFFF',
  shadow: 'rgba(54,53,241,0.08)',
};

/* ═══════════════════════════════════════════════════════════════════════════
   1. Enterprise Security — Shield + Server Rack + Lock
   ═══════════════════════════════════════════════════════════════════════════ */
export function IsoSecurity({ size = 160 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Base platform */}
      <g transform="translate(20, 90)">
        <path d="M60 0 L120 15 L60 30 L0 15 Z" fill={C.primaryPale} stroke={C.primaryLight} strokeWidth="0.5" />
        <path d="M0 15 L0 22 L60 37 L60 30 Z" fill="#D5D5FF" />
        <path d="M120 15 L120 22 L60 37 L60 30 Z" fill="#BCBBFF" />
      </g>

      {/* Server rack left */}
      <g transform="translate(22, 48)">
        <rect x="0" y="0" width="36" height="52" rx="4" fill={C.slatePale} stroke={C.slate} strokeWidth="0.8" />
        <rect x="4" y="6" width="28" height="8" rx="2" fill={C.white} stroke="#CBD5E1" strokeWidth="0.5" />
        <circle cx="8" cy="10" r="2" fill={C.teal} />
        <rect x="12" y="9" width="14" height="2" rx="1" fill="#E2E8F0" />
        <rect x="4" y="18" width="28" height="8" rx="2" fill={C.white} stroke="#CBD5E1" strokeWidth="0.5" />
        <circle cx="8" cy="22" r="2" fill={C.teal} />
        <rect x="12" y="21" width="14" height="2" rx="1" fill="#E2E8F0" />
        <rect x="4" y="30" width="28" height="8" rx="2" fill={C.white} stroke="#CBD5E1" strokeWidth="0.5" />
        <circle cx="8" cy="34" r="2" fill={C.gold} />
        <rect x="12" y="33" width="14" height="2" rx="1" fill="#E2E8F0" />
        <rect x="4" y="42" width="28" height="6" rx="2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.5" />
        <circle cx="8" cy="45" r="1.5" fill={C.coral} />
      </g>

      {/* Central shield */}
      <g transform="translate(58, 18)">
        <defs>
          <linearGradient id="shieldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.primary} />
            <stop offset="100%" stopColor={C.primaryLight} />
          </linearGradient>
        </defs>
        <path
          d="M22 4 L40 12 L40 32 C40 50 22 62 22 62 C22 62 4 50 4 32 L4 12 Z"
          fill="url(#shieldGrad)" opacity="0.9"
        />
        <path
          d="M22 10 L36 16 L36 32 C36 46 22 56 22 56 C22 56 8 46 8 32 L8 16 Z"
          fill={C.white} opacity="0.15"
        />
        {/* Lock icon inside shield */}
        <rect x="16" y="28" width="12" height="10" rx="2" fill={C.white} />
        <path d="M19 28 V24 C19 21 25 21 25 24 V28" stroke={C.white} strokeWidth="2" fill="none" />
        <circle cx="22" cy="33" r="1.5" fill={C.primary} />
        <rect x="21.25" y="33" width="1.5" height="3" rx="0.5" fill={C.primary} />
      </g>

      {/* Floating key */}
      <g transform="translate(112, 30)">
        <circle cx="12" cy="12" r="12" fill={C.goldLight} />
        <circle cx="12" cy="10" r="5" stroke={C.gold} strokeWidth="2" fill="none" />
        <rect x="11" y="14" width="2" height="8" rx="1" fill={C.gold} />
        <rect x="13" y="18" width="4" height="2" rx="1" fill={C.gold} />
      </g>

      {/* Floating checkmark badge */}
      <g transform="translate(100, 70)">
        <circle cx="14" cy="14" r="14" fill={C.tealLight} />
        <path d="M8 14 L12 18 L20 10" stroke={C.teal} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Small floating dots */}
      <circle cx="15" cy="35" r="3" fill={C.primaryPale} />
      <circle cx="145" cy="55" r="2" fill={C.goldLight} />
      <circle cx="130" cy="100" r="2.5" fill={C.tealLight} />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   2. Instant Scalability — Server Stack + Upward Arrows
   ═══════════════════════════════════════════════════════════════════════════ */
export function IsoScalability({ size = 160 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Base platform */}
      <g transform="translate(20, 100)">
        <path d="M60 0 L120 15 L60 30 L0 15 Z" fill={C.tealLight} stroke={C.teal} strokeWidth="0.5" opacity="0.6" />
      </g>

      {/* Stacked server blocks (isometric) */}
      <g transform="translate(35, 40)">
        {/* Bottom block */}
        <path d="M0 60 L45 75 L90 60 L45 45 Z" fill="#E0F2FE" />
        <path d="M0 60 L0 72 L45 87 L45 75 Z" fill="#BAE6FD" />
        <path d="M90 60 L90 72 L45 87 L45 75 Z" fill="#7DD3FC" />

        {/* Middle block */}
        <path d="M0 40 L45 55 L90 40 L45 25 Z" fill="#DBEAFE" />
        <path d="M0 40 L0 52 L45 67 L45 55 Z" fill="#93C5FD" />
        <path d="M90 40 L90 52 L45 67 L45 55 Z" fill="#60A5FA" />

        {/* Top block */}
        <path d="M0 20 L45 35 L90 20 L45 5 Z" fill={C.primaryPale} />
        <path d="M0 20 L0 32 L45 47 L45 35 Z" fill="#C7C6FF" />
        <path d="M90 20 L90 32 L45 47 L45 35 Z" fill="#A5A4FF" />

        {/* Status lights on front face */}
        <circle cx="20" cy="66" r="2" fill={C.teal} />
        <circle cx="28" cy="68" r="2" fill={C.teal} />
        <circle cx="20" cy="46" r="2" fill={C.primary} />
        <circle cx="28" cy="48" r="2" fill={C.primary} />
        <circle cx="20" cy="26" r="2" fill={C.gold} />
        <circle cx="28" cy="28" r="2" fill={C.gold} />
      </g>

      {/* Upward scaling arrows */}
      <g transform="translate(115, 20)">
        <path d="M10 50 L10 15" stroke={C.teal} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M5 22 L10 14 L15 22" stroke={C.teal} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <g transform="translate(130, 30)">
        <path d="M10 40 L10 12" stroke={C.primaryLight} strokeWidth="2" strokeLinecap="round" />
        <path d="M5 19 L10 11 L15 19" stroke={C.primaryLight} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Floating metric badge */}
      <g transform="translate(108, 65)">
        <rect x="0" y="0" width="40" height="22" rx="11" fill={C.white} stroke={C.teal} strokeWidth="1" />
        <text x="20" y="15" textAnchor="middle" fontSize="9" fontWeight="700" fill={C.teal} fontFamily="JioTypeW05, sans-serif">1B+</text>
      </g>

      {/* Floating speed indicator */}
      <g transform="translate(5, 25)">
        <circle cx="14" cy="14" r="14" fill={C.goldLight} />
        <path d="M14 8 L14 14 L19 17" stroke={C.gold} strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* Small dots */}
      <circle cx="12" cy="80" r="2.5" fill={C.tealLight} />
      <circle cx="148" cy="95" r="2" fill={C.primaryPale} />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   3. Composable Architecture — Modular API Blocks + Connectors
   ═══════════════════════════════════════════════════════════════════════════ */
export function IsoArchitecture({ size = 160 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Connection lines */}
      <path d="M40 65 L80 45" stroke={C.primaryLight} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
      <path d="M80 45 L120 65" stroke={C.teal} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
      <path d="M40 65 L80 105" stroke={C.gold} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
      <path d="M120 65 L80 105" stroke={C.primaryLight} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />

      {/* Top block — API Gateway */}
      <g transform="translate(55, 15)">
        <rect x="0" y="0" width="50" height="35" rx="8" fill={C.primary} />
        <rect x="4" y="4" width="42" height="27" rx="6" fill={C.white} opacity="0.15" />
        <text x="25" y="17" textAnchor="middle" fontSize="7" fontWeight="700" fill={C.white} fontFamily="JioTypeW05, sans-serif">API</text>
        <text x="25" y="26" textAnchor="middle" fontSize="6" fill={C.white} opacity="0.8" fontFamily="JioTypeW05, sans-serif">Gateway</text>
      </g>

      {/* Left block — Commerce */}
      <g transform="translate(8, 50)">
        <rect x="0" y="0" width="50" height="35" rx="8" fill={C.teal} />
        <rect x="4" y="4" width="42" height="27" rx="6" fill={C.white} opacity="0.15" />
        <path d="M18 14 L25 10 L32 14 L32 22 L25 26 L18 22 Z" stroke={C.white} strokeWidth="1.5" fill="none" />
      </g>

      {/* Right block — Payments */}
      <g transform="translate(102, 50)">
        <rect x="0" y="0" width="50" height="35" rx="8" fill={C.gold} />
        <rect x="4" y="4" width="42" height="27" rx="6" fill={C.white} opacity="0.15" />
        <circle cx="25" cy="17" r="8" stroke={C.white} strokeWidth="1.5" fill="none" />
        <text x="25" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill={C.white} fontFamily="JioTypeW05, sans-serif">$</text>
      </g>

      {/* Bottom block — Data */}
      <g transform="translate(55, 90)">
        <rect x="0" y="0" width="50" height="35" rx="8" fill={C.purple} />
        <rect x="4" y="4" width="42" height="27" rx="6" fill={C.white} opacity="0.15" />
        <rect x="14" y="10" width="22" height="4" rx="2" fill={C.white} opacity="0.7" />
        <rect x="14" y="17" width="16" height="4" rx="2" fill={C.white} opacity="0.5" />
        <rect x="14" y="24" width="19" height="3" rx="1.5" fill={C.white} opacity="0.35" />
      </g>

      {/* Connection dots at intersections */}
      <circle cx="80" cy="45" r="4" fill={C.white} stroke={C.primary} strokeWidth="1.5" />
      <circle cx="40" cy="65" r="4" fill={C.white} stroke={C.teal} strokeWidth="1.5" />
      <circle cx="120" cy="65" r="4" fill={C.white} stroke={C.gold} strokeWidth="1.5" />
      <circle cx="80" cy="105" r="4" fill={C.white} stroke={C.purple} strokeWidth="1.5" />

      {/* Floating puzzle piece */}
      <g transform="translate(120, 10)">
        <circle cx="14" cy="14" r="14" fill={C.purpleLight} />
        <path d="M8 11 H12 V9 C12 7 16 7 16 9 V11 H20 V15 H18 C16 15 16 19 18 19 H20 V23 H8 Z" fill={C.purple} opacity="0.7" />
      </g>

      {/* Floating brackets */}
      <g transform="translate(2, 100)">
        <circle cx="12" cy="12" r="12" fill={C.primaryPale} />
        <text x="12" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.primary} fontFamily="monospace">{ }</text>
      </g>

      <circle cx="145" cy="110" r="2.5" fill={C.goldLight} />
      <circle cx="8" cy="30" r="2" fill={C.tealLight} />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   4. 24/7 Expert Support — Headset + Dashboard + Clock
   ═══════════════════════════════════════════════════════════════════════════ */
export function IsoSupport({ size = 160 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Support dashboard screen */}
      <g transform="translate(30, 40)">
        <rect x="0" y="0" width="80" height="55" rx="6" fill={C.white} stroke="#E2E8F0" strokeWidth="1" />
        <rect x="0" y="0" width="80" height="12" rx="6" fill={C.slatePale} />
        <circle cx="8" cy="6" r="2" fill={C.coral} />
        <circle cx="15" cy="6" r="2" fill={C.gold} />
        <circle cx="22" cy="6" r="2" fill={C.teal} />

        {/* Chat lines */}
        <rect x="6" y="18" width="30" height="6" rx="3" fill={C.primaryPale} />
        <rect x="30" y="28" width="44" height="6" rx="3" fill={C.tealLight} />
        <rect x="6" y="38" width="36" height="6" rx="3" fill={C.primaryPale} />

        {/* Status indicator */}
        <circle cx="70" cy="44" r="5" fill={C.teal} opacity="0.2" />
        <circle cx="70" cy="44" r="3" fill={C.teal} />
      </g>

      {/* Headset icon */}
      <g transform="translate(55, 5)">
        <defs>
          <linearGradient id="headsetGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={C.primary} />
            <stop offset="100%" stopColor={C.primaryLight} />
          </linearGradient>
        </defs>
        <path
          d="M25 12 C15 12 8 20 8 30 V35"
          stroke="url(#headsetGrad)" strokeWidth="3" strokeLinecap="round" fill="none"
        />
        <path
          d="M25 12 C35 12 42 20 42 30 V35"
          stroke="url(#headsetGrad)" strokeWidth="3" strokeLinecap="round" fill="none"
        />
        <rect x="4" y="32" width="10" height="14" rx="5" fill={C.primary} />
        <rect x="36" y="32" width="10" height="14" rx="5" fill={C.primary} />
        <circle cx="25" cy="28" r="3" fill={C.primaryLight} opacity="0.3" />
      </g>

      {/* 24/7 badge */}
      <g transform="translate(110, 25)">
        <rect x="0" y="0" width="40" height="22" rx="11" fill={C.primary} />
        <text x="20" y="15" textAnchor="middle" fontSize="9" fontWeight="700" fill={C.white} fontFamily="JioTypeW05, sans-serif">24/7</text>
      </g>

      {/* Clock */}
      <g transform="translate(115, 70)">
        <circle cx="16" cy="16" r="16" fill={C.goldLight} />
        <circle cx="16" cy="16" r="12" fill={C.white} stroke={C.gold} strokeWidth="1.5" />
        <path d="M16 10 V16 L20 19" stroke={C.gold} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Floating chat bubble */}
      <g transform="translate(5, 80)">
        <rect x="0" y="0" width="28" height="20" rx="10" fill={C.tealLight} />
        <circle cx="8" cy="10" r="2" fill={C.teal} />
        <circle cx="14" cy="10" r="2" fill={C.teal} />
        <circle cx="20" cy="10" r="2" fill={C.teal} />
      </g>

      {/* Small floating elements */}
      <circle cx="25" cy="25" r="3" fill={C.primaryPale} />
      <circle cx="140" cy="110" r="2" fill={C.tealLight} />

      {/* Base shadow */}
      <ellipse cx="80" cy="120" rx="55" ry="8" fill={C.shadow} />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   5. Continuous Innovation — Rocket + Gears + Feature Flags
   ═══════════════════════════════════════════════════════════════════════════ */
export function IsoInnovation({ size = 160 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Rocket */}
      <g transform="translate(50, 8)">
        <defs>
          <linearGradient id="rocketGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.primary} />
            <stop offset="100%" stopColor={C.primaryLight} />
          </linearGradient>
        </defs>
        {/* Rocket body */}
        <path
          d="M30 65 C30 65 30 30 30 20 C30 8 30 4 30 4 C30 4 30 8 30 20 C30 30 30 65 30 65"
          stroke="none" fill="none"
        />
        <ellipse cx="30" cy="35" rx="12" ry="28" fill="url(#rocketGrad)" />
        <ellipse cx="30" cy="25" rx="8" ry="15" fill={C.white} opacity="0.2" />
        {/* Rocket nose */}
        <path d="M22 15 C22 5 30 0 30 0 C30 0 38 5 38 15" fill={C.coral} />
        {/* Window */}
        <circle cx="30" cy="28" r="5" fill={C.white} />
        <circle cx="30" cy="28" r="3" fill={C.blueLight} />
        {/* Fins */}
        <path d="M18 50 L12 60 L22 55 Z" fill={C.coral} opacity="0.8" />
        <path d="M42 50 L48 60 L38 55 Z" fill={C.coral} opacity="0.8" />
        {/* Exhaust */}
        <path d="M24 62 L30 75 L36 62" fill={C.gold} opacity="0.6" />
        <path d="M26 62 L30 70 L34 62" fill={C.gold} opacity="0.9" />
      </g>

      {/* Gear left */}
      <g transform="translate(10, 60)">
        <circle cx="20" cy="20" r="16" fill={C.slatePale} stroke={C.slate} strokeWidth="1" />
        <circle cx="20" cy="20" r="8" fill={C.white} stroke={C.slate} strokeWidth="1" />
        {/* Gear teeth */}
        <rect x="17" y="2" width="6" height="6" rx="1" fill={C.slatePale} stroke={C.slate} strokeWidth="0.8" />
        <rect x="17" y="32" width="6" height="6" rx="1" fill={C.slatePale} stroke={C.slate} strokeWidth="0.8" />
        <rect x="2" y="17" width="6" height="6" rx="1" fill={C.slatePale} stroke={C.slate} strokeWidth="0.8" />
        <rect x="32" y="17" width="6" height="6" rx="1" fill={C.slatePale} stroke={C.slate} strokeWidth="0.8" />
      </g>

      {/* Gear right (smaller) */}
      <g transform="translate(115, 50)">
        <circle cx="14" cy="14" r="12" fill={C.tealLight} stroke={C.teal} strokeWidth="1" />
        <circle cx="14" cy="14" r="5" fill={C.white} stroke={C.teal} strokeWidth="1" />
        <rect x="12" y="0" width="4" height="5" rx="1" fill={C.tealLight} stroke={C.teal} strokeWidth="0.6" />
        <rect x="12" y="23" width="4" height="5" rx="1" fill={C.tealLight} stroke={C.teal} strokeWidth="0.6" />
        <rect x="0" y="12" width="5" height="4" rx="1" fill={C.tealLight} stroke={C.teal} strokeWidth="0.6" />
        <rect x="23" y="12" width="5" height="4" rx="1" fill={C.tealLight} stroke={C.teal} strokeWidth="0.6" />
      </g>

      {/* Feature flags */}
      <g transform="translate(108, 85)">
        <rect x="0" y="0" width="40" height="28" rx="6" fill={C.white} stroke="#E2E8F0" strokeWidth="1" />
        <rect x="6" y="6" width="20" height="4" rx="2" fill={C.teal} />
        <rect x="28" y="7" width="6" height="2" rx="1" fill={C.tealLight} />
        <rect x="6" y="14" width="20" height="4" rx="2" fill={C.primaryPale} />
        <rect x="28" y="15" width="6" height="2" rx="1" fill={C.primaryPale} />
        <rect x="6" y="22" width="14" height="3" rx="1.5" fill={C.goldLight} />
      </g>

      {/* 150+ badge */}
      <g transform="translate(5, 100)">
        <rect x="0" y="0" width="44" height="22" rx="11" fill={C.primary} />
        <text x="22" y="15" textAnchor="middle" fontSize="9" fontWeight="700" fill={C.white} fontFamily="JioTypeW05, sans-serif">150+</text>
      </g>

      {/* Sparkle dots */}
      <circle cx="90" cy="90" r="2" fill={C.goldLight} />
      <circle cx="50" cy="95" r="3" fill={C.primaryPale} />
      <circle cx="145" cy="40" r="2.5" fill={C.coralLight} />

      {/* Exhaust trail particles */}
      <circle cx="75" cy="88" r="4" fill={C.gold} opacity="0.2" />
      <circle cx="85" cy="100" r="6" fill={C.gold} opacity="0.1" />
      <circle cx="68" cy="98" r="3" fill={C.coral} opacity="0.15" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   6. India-First Platform — India Map + UPI + Local Elements
   ═══════════════════════════════════════════════════════════════════════════ */
export function IsoIndiaFirst({ size = 160 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Simplified India map outline */}
      <g transform="translate(35, 10)">
        <path
          d="M45 5 C50 3 55 5 58 10 C62 16 65 20 68 22 C72 25 75 30 73 36 C71 42 74 48 72 54 C70 60 68 66 65 72 C62 78 58 82 55 88 C52 92 48 96 45 100 C42 96 38 90 36 84 C34 78 30 72 28 66 C26 60 22 54 20 48 C18 42 20 36 22 30 C24 24 28 18 32 14 C36 10 40 7 45 5 Z"
          fill={C.primaryPale}
          stroke={C.primaryLight}
          strokeWidth="1.5"
        />
        {/* Saffron stripe */}
        <rect x="30" y="35" width="30" height="4" rx="2" fill="#FF9933" opacity="0.7" />
        {/* White stripe */}
        <rect x="30" y="41" width="30" height="4" rx="2" fill={C.white} stroke="#E2E8F0" strokeWidth="0.5" />
        {/* Green stripe */}
        <rect x="30" y="47" width="30" height="4" rx="2" fill="#138808" opacity="0.7" />
        {/* Ashoka Chakra dot */}
        <circle cx="45" cy="43" r="3" fill="none" stroke="#000088" strokeWidth="0.8" />
      </g>

      {/* UPI badge */}
      <g transform="translate(105, 20)">
        <rect x="0" y="0" width="44" height="24" rx="12" fill={C.white} stroke={C.teal} strokeWidth="1.5" />
        <text x="22" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill={C.teal} fontFamily="JioTypeW05, sans-serif">UPI</text>
      </g>

      {/* COD badge */}
      <g transform="translate(108, 55)">
        <rect x="0" y="0" width="40" height="22" rx="11" fill={C.goldLight} stroke={C.gold} strokeWidth="1" />
        <text x="20" y="15" textAnchor="middle" fontSize="8" fontWeight="600" fill="#92400E" fontFamily="JioTypeW05, sans-serif">COD</text>
      </g>

      {/* Language icons */}
      <g transform="translate(5, 55)">
        <rect x="0" y="0" width="32" height="32" rx="8" fill={C.white} stroke="#E2E8F0" strokeWidth="1" />
        <text x="16" y="15" textAnchor="middle" fontSize="9" fontWeight="600" fill={C.primary} fontFamily="JioTypeW05, sans-serif">हि</text>
        <text x="16" y="26" textAnchor="middle" fontSize="7" fill={C.slate} fontFamily="JioTypeW05, sans-serif">Hindi</text>
      </g>

      <g transform="translate(5, 95)">
        <rect x="0" y="0" width="32" height="32" rx="8" fill={C.white} stroke="#E2E8F0" strokeWidth="1" />
        <text x="16" y="15" textAnchor="middle" fontSize="9" fontWeight="600" fill={C.teal} fontFamily="JioTypeW05, sans-serif">த</text>
        <text x="16" y="26" textAnchor="middle" fontSize="7" fill={C.slate} fontFamily="JioTypeW05, sans-serif">Tamil</text>
      </g>

      {/* Delivery scooter icon (simplified) */}
      <g transform="translate(100, 90)">
        <circle cx="18" cy="18" r="18" fill={C.tealLight} />
        {/* Scooter body */}
        <rect x="8" y="12" width="16" height="8" rx="3" fill={C.teal} />
        <rect x="4" y="10" width="8" height="6" rx="2" fill={C.gold} />
        {/* Wheels */}
        <circle cx="10" cy="22" r="3" fill={C.white} stroke={C.teal} strokeWidth="1.5" />
        <circle cx="22" cy="22" r="3" fill={C.white} stroke={C.teal} strokeWidth="1.5" />
      </g>

      {/* Floating rupee symbol */}
      <g transform="translate(110, 120)">
        <circle cx="12" cy="12" r="12" fill={C.primaryPale} />
        <text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.primary} fontFamily="JioTypeW05, sans-serif">₹</text>
      </g>

      {/* Small dots */}
      <circle cx="55" cy="125" r="3" fill={C.goldLight} />
      <circle cx="145" cy="140" r="2" fill={C.tealLight} />
      <circle cx="30" cy="140" r="2.5" fill={C.coralLight} />
    </svg>
  );
}
