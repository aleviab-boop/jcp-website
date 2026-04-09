import React, { useRef, useState, useEffect, useCallback } from 'react';
import { JioButton } from '../Foundation';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import type { IndexFiftyFiftyProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─── Dynamic Animated Graphics per Tab ─── */

function ECommerceGraphic() {
  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ minHeight: 380 }}>
      <div className="absolute" style={{ width: '72%', top: '5%', left: '5%', animation: 'gfxSlideUp 0.8s cubic-bezier(0.16,1,0.3,1) both' }}>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 8px 40px rgba(80,70,230,0.12)', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
          <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} />
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B' }} />
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E' }} />
            <span className="ml-3 flex-1" style={{ height: 6, borderRadius: 3, background: '#E5E7EB' }} />
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-lg" style={{ background: '#F3F4F6' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <div style={{ height: 5, width: '60%', borderRadius: 3, background: '#D1D5DB', animation: 'gfxPulse 2s ease-in-out infinite' }} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[0,1,2,3,4,5].map(i => (
                <div key={i} className="rounded-lg overflow-hidden" style={{ background: '#F9FAFB', border: '1px solid #F3F4F6', animation: `gfxPopIn 0.5s cubic-bezier(0.34,1.56,0.64,1) ${0.3 + i * 0.08}s both` }}>
                  <div style={{ height: 48, background: `linear-gradient(135deg, ${['#E0E7FF','#FCE7F3','#DBEAFE','#FEF3C7','#D1FAE5','#EDE9FE'][i]} 0%, ${['#C7D2FE','#FBCFE8','#BFDBFE','#FDE68A','#A7F3D0','#DDD6FE'][i]} 100%)`, animation: `gfxShimmer 2.5s ease-in-out ${i * 0.3}s infinite` }} />
                  <div className="p-2">
                    <div style={{ height: 4, width: '70%', borderRadius: 2, background: '#E5E7EB', marginBottom: 4 }} />
                    <div style={{ height: 4, width: '40%', borderRadius: 2, background: 'var(--jio-color-primary)', opacity: 0.6 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute" style={{ top: '8%', right: '8%', animation: 'gfxBounceIn 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.8s both' }}>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(80,70,230,0.15)', border: '1px solid #E5E7EB' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--jio-color-primary)" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span className="text-xs font-bold" style={{ color: 'var(--jio-color-primary)' }}>3</span>
        </div>
      </div>
      <div className="absolute" style={{ bottom: '8%', right: '5%', animation: 'gfxSlideLeft 0.7s cubic-bezier(0.16,1,0.3,1) 1s both' }}>
        <div className="px-4 py-3 rounded-xl" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(80,70,230,0.12)', border: '1px solid #E5E7EB' }}>
          <div className="text-xs text-gray-500 mb-1">Conversion</div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold" style={{ color: 'var(--jio-color-primary)' }}><AnimatedCounter value="3.2×" duration={1800} delay={600} /></span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5"><path d="M7 17l5-5 5 5M7 7l5 5 5-5"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function InStoreGraphic() {
  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ minHeight: 380 }}>
      <div className="absolute" style={{ width: '55%', top: '5%', left: '10%', animation: 'gfxSlideUp 0.8s cubic-bezier(0.16,1,0.3,1) both' }}>
        <div style={{ background: '#1E1B4B', borderRadius: 16, padding: '16px', boxShadow: '0 8px 40px rgba(30,27,75,0.2)' }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-white/70">JCP POS</span>
            <span className="w-2 h-2 rounded-full" style={{ background: '#22C55E', animation: 'gfxPulse 1.5s ease-in-out infinite' }} />
          </div>
          {[0,1,2].map(i => (
            <div key={i} className="flex items-center justify-between mb-2 px-3 py-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.08)', animation: `gfxFadeIn 0.5s ease ${0.3 + i * 0.15}s both` }}>
              <div className="flex items-center gap-2">
                <div style={{ width: 24, height: 24, borderRadius: 6, background: ['#6366F1','#8B5CF6','#A78BFA'][i] }} />
                <div>
                  <div style={{ height: 4, width: 50, borderRadius: 2, background: 'rgba(255,255,255,0.5)', marginBottom: 3 }} />
                  <div style={{ height: 3, width: 30, borderRadius: 2, background: 'rgba(255,255,255,0.25)' }} />
                </div>
              </div>
              <span className="text-xs font-bold text-white/80">₹{[299, 599, 149][i]}</span>
            </div>
          ))}
          <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <span className="text-xs text-white/50">Total</span>
            <span className="text-sm font-bold text-white">₹1,047</span>
          </div>
          <div className="mt-3 py-2 rounded-lg text-center text-xs font-bold text-white" style={{ background: 'var(--jio-color-primary)', animation: 'gfxPulse 2s ease-in-out infinite' }}>
            Tap to Pay
          </div>
        </div>
      </div>
      <div className="absolute" style={{ top: '10%', right: '5%', animation: 'gfxBounceIn 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.7s both' }}>
        <div className="px-3 py-2 rounded-xl" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '1px solid #E5E7EB' }}>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#DBEAFE' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            </div>
            <div>
              <div className="text-[10px] font-semibold text-gray-800">BOPIS Ready</div>
              <div className="text-[9px] text-gray-500">Order #8849</div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute" style={{ bottom: '5%', right: '5%', width: '45%', animation: 'gfxSlideLeft 0.7s cubic-bezier(0.16,1,0.3,1) 0.9s both' }}>
        <div className="p-3 rounded-xl" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid #E5E7EB' }}>
          <div className="text-[10px] font-semibold text-gray-500 mb-2">Staff Performance</div>
          <div className="flex gap-1">
            {[85, 62, 78, 91, 55].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm" style={{ height: h * 0.4, background: `var(--jio-color-primary)`, opacity: 0.3 + (h / 100) * 0.7, animation: `gfxGrowUp 0.6s cubic-bezier(0.34,1.56,0.64,1) ${0.9 + i * 0.1}s both` }} />
            ))}
          </div>
          <div className="flex items-center gap-1 mt-2">
            <span className="text-xs font-bold" style={{ color: 'var(--jio-color-primary)' }}><AnimatedCounter value="40%" duration={1800} delay={700} /></span>
            <span className="text-[9px] text-gray-500">faster checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderMgmtGraphic() {
  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ minHeight: 380 }}>
      <div className="absolute" style={{ width: '85%', top: '10%', left: '7.5%', animation: 'gfxSlideUp 0.8s cubic-bezier(0.16,1,0.3,1) both' }}>
        <div className="flex items-center justify-between mb-6">
          {['Placed', 'Routed', 'Packed', 'Shipped', 'Delivered'].map((stage, i) => (
            <div key={i} className="flex flex-col items-center" style={{ position: 'relative', zIndex: 2, animation: `gfxPopIn 0.5s cubic-bezier(0.34,1.56,0.64,1) ${0.2 + i * 0.12}s both` }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-1" style={{ background: i < 4 ? 'var(--jio-color-primary)' : '#E5E7EB', border: '3px solid #F8F9FB', boxShadow: '0 0 0 2px ' + (i < 4 ? 'var(--jio-color-primary)' : '#E5E7EB'), transition: 'all 0.3s' }}>
                {i < 4 ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><path d="M5 12l5 5L20 7"/></svg>
                ) : (
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#9CA3AF', animation: 'gfxPulse 1.5s ease-in-out infinite' }} />
                )}
              </div>
              <span className="text-[10px] font-medium text-gray-500">{stage}</span>
            </div>
          ))}
        </div>
        <div className="absolute" style={{ top: 20, left: '10%', right: '10%', height: 3, background: '#E5E7EB', zIndex: 1, borderRadius: 2 }}>
          <div style={{ height: '100%', width: '75%', background: 'var(--jio-color-primary)', borderRadius: 2, animation: 'gfxExpandWidth 1.5s cubic-bezier(0.16,1,0.3,1) 0.3s both' }} />
        </div>
      </div>
      <div className="absolute" style={{ width: '85%', top: '35%', left: '7.5%' }}>
        {[
          { id: '#ORD-8849', dest: 'Delhi', wh: 'DC-North', status: 'In Transit', color: '#3B82F6' },
          { id: '#ORD-8850', dest: 'Mumbai', wh: 'DC-West', status: 'Packed', color: '#8B5CF6' },
          { id: '#ORD-8851', dest: 'Bangalore', wh: 'Dark Store', status: 'Routing', color: '#F59E0B' },
        ].map((order, i) => (
          <div key={i} className="flex items-center justify-between mb-2 px-3 py-2 rounded-lg" style={{ background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', border: '1px solid #F3F4F6', animation: `gfxFadeIn 0.5s ease ${0.5 + i * 0.15}s both` }}>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono font-bold text-gray-700">{order.id}</span>
              <span className="text-[9px] text-gray-500">{order.dest}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] text-gray-400">{order.wh}</span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold text-white" style={{ background: order.color }}>{order.status}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute" style={{ bottom: '5%', right: '5%', animation: 'gfxBounceIn 0.6s cubic-bezier(0.34,1.56,0.64,1) 1.1s both' }}>
        <div className="px-4 py-3 rounded-xl" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(80,70,230,0.12)', border: '1px solid #E5E7EB' }}>
          <div className="text-[10px] text-gray-500 mb-1">On-time Delivery</div>
          <span className="text-lg font-bold" style={{ color: '#22C55E' }}><AnimatedCounter value="99.2%" duration={1800} delay={600} /></span>
        </div>
      </div>
      <div className="absolute" style={{ bottom: '5%', left: '5%', animation: 'gfxSlideUp 0.7s cubic-bezier(0.16,1,0.3,1) 1s both' }}>
        <div className="px-3 py-2 rounded-xl" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid #E5E7EB' }}>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: '#FEF3C7' }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <span className="text-[10px] font-semibold text-gray-700">Smart Routing</span>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#22C55E', animation: 'gfxPulse 1s ease-in-out infinite' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function CatalogGraphic() {
  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ minHeight: 380 }}>
      <div className="absolute" style={{ width: '75%', top: '5%', left: '5%', animation: 'gfxSlideUp 0.8s cubic-bezier(0.16,1,0.3,1) both' }}>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 8px 40px rgba(80,70,230,0.1)', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
          <div className="flex items-center justify-between px-4 py-2" style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
            <span className="text-[10px] font-bold text-gray-800">Product Catalog</span>
            <div className="flex items-center gap-1">
              <span className="px-2 py-0.5 rounded text-[8px] font-semibold" style={{ background: 'var(--jio-color-primary-pale)', color: 'var(--jio-color-primary)' }}>2.4M SKUs</span>
            </div>
          </div>
          <div className="p-3">
            {[
              { name: 'Premium Kurta Set', cat: 'Apparel', channels: 3, color: '#E0E7FF' },
              { name: 'Wireless Earbuds Pro', cat: 'Electronics', channels: 5, color: '#DBEAFE' },
              { name: 'Organic Face Serum', cat: 'Beauty', channels: 4, color: '#FCE7F3' },
              { name: 'Running Shoes X1', cat: 'Footwear', channels: 6, color: '#D1FAE5' },
            ].map((p, i) => (
              <div key={i} className="flex items-center gap-3 mb-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors" style={{ animation: `gfxFadeIn 0.5s ease ${0.3 + i * 0.12}s both` }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: p.color, flexShrink: 0 }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-semibold text-gray-800 truncate">{p.name}</div>
                  <div className="text-[8px] text-gray-400">{p.cat}</div>
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: p.channels }).map((_, j) => (
                    <span key={j} className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--jio-color-primary)', opacity: 0.3 + (j / p.channels) * 0.7 }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute" style={{ top: '8%', right: '3%', animation: 'gfxBounceIn 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.8s both' }}>
        <div className="px-3 py-2 rounded-xl" style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', boxShadow: '0 4px 20px rgba(99,102,241,0.3)' }}>
          <div className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span className="text-[10px] font-bold text-white">AI Enriched</span>
          </div>
        </div>
      </div>
      <div className="absolute" style={{ bottom: '5%', right: '5%', animation: 'gfxSlideLeft 0.7s cubic-bezier(0.16,1,0.3,1) 1s both' }}>
        <div className="px-4 py-3 rounded-xl" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid #E5E7EB' }}>
          <div className="text-[10px] text-gray-500 mb-1">Time to Shelf</div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold" style={{ color: 'var(--jio-color-primary)' }}><AnimatedCounter value="10×" duration={1800} delay={700} /></span>
            <span className="text-[9px] text-gray-500">faster</span>
          </div>
        </div>
      </div>
      <div className="absolute" style={{ bottom: '5%', left: '5%', animation: 'gfxSlideUp 0.7s cubic-bezier(0.16,1,0.3,1) 1.1s both' }}>
        <div className="px-3 py-2 rounded-xl" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid #E5E7EB' }}>
          <div className="flex items-center gap-2">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--jio-color-primary)" strokeWidth="2"><path d="M4 12h16M12 4v16"/></svg>
            <span className="text-[10px] font-semibold text-gray-700">6 Channels Synced</span>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#22C55E', animation: 'gfxPulse 1s ease-in-out infinite' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

const TAB_GRAPHICS: Record<string, React.FC> = {
  ecommerce: ECommerceGraphic,
  instore: InStoreGraphic,
  orders: OrderMgmtGraphic,
  catalog: CatalogGraphic,
};

/* ─── 3D Flip Card Container ─── */

function FlipCard({ activeId, transitionKey, sections, active }: {
  activeId: string;
  transitionKey: number;
  sections: IndexFiftyFiftyProps['sections'];
  active: IndexFiftyFiftyProps['sections'][0] | undefined;
}) {
  const [isFlipping, setIsFlipping] = useState(false);
  const [displayId, setDisplayId] = useState(activeId);
  const [prevId, setPrevId] = useState(activeId);
  const flipTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Determine flip direction based on tab order
  const getTabIndex = useCallback((id: string) => sections.findIndex(s => s.id === id), [sections]);

  useEffect(() => {
    if (activeId === displayId) return;

    // Start the flip
    setPrevId(displayId);
    setIsFlipping(true);

    // At the halfway point of the flip (when card is edge-on), swap content
    if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
    flipTimeoutRef.current = setTimeout(() => {
      setDisplayId(activeId);
    }, 350); // halfway through 700ms flip

    // End the flip
    const endTimeout = setTimeout(() => {
      setIsFlipping(false);
    }, 750);

    return () => {
      if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
      clearTimeout(endTimeout);
    };
  }, [activeId, displayId]);

  const goingForward = getTabIndex(activeId) > getTabIndex(prevId);
  const GraphicComponent = TAB_GRAPHICS[displayId] || null;

  // Build the flip rotation
  // When flipping forward: rotate from 0 → 180, then snap new content at 0
  // The trick: we use two phases
  //   Phase 1 (isFlipping && displayId === prevId): rotate 0 → 90
  //   Phase 2 (isFlipping && displayId === activeId): rotate -90 → 0
  const getFlipTransform = () => {
    if (!isFlipping) {
      return 'perspective(1200px) rotateY(0deg)';
    }
    if (displayId === prevId) {
      // First half: card rotating away
      return `perspective(1200px) rotateY(${goingForward ? '90deg' : '-90deg'})`;
    }
    // Second half: new card rotating in
    return 'perspective(1200px) rotateY(0deg)';
  };

  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      style={{
        minHeight: 420,
        transformStyle: 'preserve-3d',
        transform: getFlipTransform(),
        transition: isFlipping
          ? 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
          : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        background: 'linear-gradient(135deg, #F5F3FF 0%, #EEF2FF 50%, #F0F9FF 100%)',
      }}
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'radial-gradient(circle, var(--jio-color-primary) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />
      {/* Floating orbs */}
      <div className="absolute w-32 h-32 rounded-full" style={{ top: '-10%', right: '-5%', background: 'radial-gradient(circle, rgba(99,102,241,0.15), transparent)', animation: 'gfxFloat 6s ease-in-out infinite' }} />
      <div className="absolute w-24 h-24 rounded-full" style={{ bottom: '-5%', left: '-5%', background: 'radial-gradient(circle, rgba(139,92,246,0.1), transparent)', animation: 'gfxFloat 8s ease-in-out 2s infinite' }} />

      {/* Shadow overlay during flip */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none z-10"
        style={{
          background: 'linear-gradient(90deg, rgba(0,0,0,0.08) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.08) 100%)',
          opacity: isFlipping ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Dynamic graphic */}
      <div key={`graphic-inner-${displayId}`}>
        {GraphicComponent ? <GraphicComponent /> : (
          active?.image && <img src={active.image} alt={active.sectionTitle} className="w-full h-full object-cover" loading="lazy" decoding="async" />
        )}
      </div>
    </div>
  );
}

const CYCLE_DURATION = 5000; // 5 seconds per tab (fallback timer)
const SCROLL_ADVANCE_THRESHOLD = 0.15; // scroll fraction per tab

export function IndexFiftyFifty({ device='desktop', showHeader=true, showSectionTitle=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, sections, activeSectionId: activeProp }: IndexFiftyFiftyProps & { showSectionTitle?: boolean }) {
  const [activeId, setActiveId] = useState(activeProp??sections[0]?.id??'');
  const active = sections.find(s=>s.id===activeId)??sections[0];
  const vp = device==='mobile'?40:80;
  const [transitionKey, setTransitionKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const sectionHoverRef = useRef(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollDrivenRef = useRef(false);
  const lastScrollTabIdx = useRef(0);

  const { ref: sectionRef, visible } = useReveal();

  // ── Scroll-driven topic switching ──
  // As user scrolls through the section, advance tabs based on scroll progress
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || sections.length <= 1) return;

    const handleScroll = () => {
      const rect = sectionEl.getBoundingClientRect();
      const sectionHeight = sectionEl.offsetHeight;
      const viewportH = window.innerHeight;

      // Calculate how far we've scrolled through the section
      // 0 = section just entered viewport, 1 = section about to leave
      const scrolledPast = viewportH - rect.top;
      const totalTravel = sectionHeight + viewportH;
      const rawProgress = Math.max(0, Math.min(1, scrolledPast / totalTravel));

      // Map scroll progress to tab index
      // Give each tab an equal portion of the scroll range (with some padding)
      const usableRange = 0.85; // use 85% of scroll range for tabs
      const startOffset = 0.08; // start switching after 8% scroll
      const adjustedProgress = Math.max(0, Math.min(1, (rawProgress - startOffset) / usableRange));
      const tabIdx = Math.min(
        sections.length - 1,
        Math.floor(adjustedProgress * sections.length)
      );

      // Only update if section is in viewport and tab changed
      if (rect.top < viewportH && rect.bottom > 0 && tabIdx !== lastScrollTabIdx.current) {
        lastScrollTabIdx.current = tabIdx;
        scrollDrivenRef.current = true;
        const targetId = sections[tabIdx].id;
        setActiveId(prev => {
          if (prev === targetId) return prev;
          return targetId;
        });
        setTransitionKey(k => k + 1);
        // Update progress bar to show position within current tab's scroll zone
        const tabFraction = 1 / sections.length;
        const tabStart = tabIdx * tabFraction;
        const withinTab = (adjustedProgress - tabStart) / tabFraction;
        setProgress(Math.max(0, Math.min(1, withinTab)));
        progressRef.current = withinTab * CYCLE_DURATION;
      } else if (rect.top < viewportH && rect.bottom > 0) {
        // Update progress bar within current tab
        const tabFraction = 1 / sections.length;
        const tabStart = tabIdx * tabFraction;
        const withinTab = (adjustedProgress - tabStart) / tabFraction;
        setProgress(Math.max(0, Math.min(1, withinTab)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to set initial state
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections, sectionRef]);

  // ── Fallback timer-based auto-cycle (only when section is visible and no scroll activity) ──
  useEffect(() => {
    if (!visible || sections.length <= 1) return;

    lastTimeRef.current = performance.now();
    progressRef.current = 0;
    setProgress(0);

    const tick = (now: number) => {
      // Skip timer if scroll-driven switching is active
      if (scrollDrivenRef.current) {
        // Reset scroll-driven flag after 2 seconds of no scroll
        lastTimeRef.current = now;
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      if (!sectionHoverRef.current) {
        const delta = now - lastTimeRef.current;
        progressRef.current += delta;
        const pct = Math.min(progressRef.current / CYCLE_DURATION, 1);
        setProgress(pct);

        if (pct >= 1) {
          setActiveId(prev => {
            const idx = sections.findIndex(s => s.id === prev);
            const nextIdx = (idx + 1) % sections.length;
            return sections[nextIdx].id;
          });
          setTransitionKey(k => k + 1);
          progressRef.current = 0;
          setProgress(0);
        }
      }
      lastTimeRef.current = now;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [visible, sections]);

  // Reset scroll-driven flag after scroll stops
  useEffect(() => {
    let scrollTimer: ReturnType<typeof setTimeout>;
    const handleScrollEnd = () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        scrollDrivenRef.current = false;
        lastTimeRef.current = performance.now();
        progressRef.current = progress * CYCLE_DURATION;
      }, 2000);
    };
    window.addEventListener('scroll', handleScrollEnd, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScrollEnd);
      clearTimeout(scrollTimer);
    };
  }, [progress]);

  const handleTabChange = (id: string, focusTab?: boolean) => {
    if (id === activeId) return;
    setActiveId(id);
    setTransitionKey(k => k + 1);
    // Reset progress on click/keyboard change
    progressRef.current = 0;
    setProgress(0);
    lastTimeRef.current = performance.now();
    // Optionally move focus to the new tab button
    if (focusTab) {
      const idx = sections.findIndex(s => s.id === id);
      if (idx >= 0) tabRefs.current[idx]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const currentIdx = sections.findIndex(s => s.id === activeId);
    let nextIdx = currentIdx;

    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        e.preventDefault();
        nextIdx = (currentIdx + 1) % sections.length;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        e.preventDefault();
        nextIdx = (currentIdx - 1 + sections.length) % sections.length;
        break;
      case 'Home':
        e.preventDefault();
        nextIdx = 0;
        break;
      case 'End':
        e.preventDefault();
        nextIdx = sections.length - 1;
        break;
      default:
        return;
    }

    if (nextIdx !== currentIdx) {
      handleTabChange(sections[nextIdx].id, true);
    }
  };

  const handleSectionMouseEnter = () => {
    sectionHoverRef.current = true;
    setIsPaused(true);
  };
  const handleSectionMouseLeave = () => {
    sectionHoverRef.current = false;
    setIsPaused(false);
    lastTimeRef.current = performance.now();
  };

  const headerReveal = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(30px)',
    filter: visible ? 'blur(0px)' : 'blur(8px)',
    transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, filter 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  const indexReveal = (i: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateX(0) rotate(0deg)' : 'translateX(-40px) rotate(-3deg)',
    transition: `opacity 0.7s cubic-bezier(0.34,1.56,0.64,1) ${0.2 + i * 0.08}s, transform 0.7s cubic-bezier(0.34,1.56,0.64,1) ${0.2 + i * 0.08}s`,
  });

  return (
    <section ref={sectionRef} onMouseEnter={handleSectionMouseEnter} onMouseLeave={handleSectionMouseLeave} style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'transparent'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="mb-10 max-w-3xl">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{...headerReveal(0), background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{...headerReveal(0.08), fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-3" style={{...headerReveal(0.15), fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
        </div>}

        {/* ═══ TRUE 50:50 GRID ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* LEFT HALF — Nav + Pointers */}
          <div className="flex flex-col">
            {/* Tab navigation with inline content — each topic shows its content directly below when active */}
            <div
              className="flex flex-col gap-1"
              role="tablist"
              aria-label={title || 'Section tabs'}
              aria-orientation="vertical"
              onKeyDown={handleKeyDown}
            >
              {sections.map((s,i)=>{
                const isActive = activeId===s.id;
                return (
                  <div key={s.id} style={indexReveal(i)}>
                    <button
                      ref={el => { tabRefs.current[i] = el; }}
                      type="button"
                      role="tab"
                      id={`tab-${s.id}`}
                      aria-selected={isActive}
                      aria-controls={`tabpanel-${s.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={()=>handleTabChange(s.id)}
                      className="relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 hover:bg-[var(--jio-color-primary-pale)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--jio-color-primary)] focus-visible:rounded-xl"
                      style={{background:isActive?'var(--jio-color-primary-pale)':'transparent',border:'none',cursor:'pointer'}}
                    >
                      {/* Left accent bar — progress indicator for active tab */}
                      <span
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full overflow-hidden"
                        style={{
                          background: isActive ? 'var(--jio-color-primary-pale)' : 'transparent',
                          transform: isActive ? 'scaleY(1)' : 'scaleY(0)',
                          transformOrigin: 'top',
                          transition: 'transform 0.45s cubic-bezier(0.34,1.56,0.64,1), background 0.3s',
                        }}
                      >
                        {isActive && (
                          <span
                            className="absolute left-0 top-0 w-full rounded-full"
                            style={{
                              background: 'var(--jio-color-primary)',
                              height: `${progress * 100}%`,
                              transition: isPaused ? 'none' : 'height 0.05s linear',
                            }}
                          />
                        )}
                      </span>
                      <span
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{
                          background:isActive?'var(--jio-color-primary)':'#E5E7EB',
                          color:isActive?'#fff':'#6B7280',
                          transform: isActive ? 'scale(1.15)' : 'scale(1)',
                          transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                        }}
                      >
                        {i+1}
                      </span>
                      <span style={{fontFamily:F,fontSize:'0.9375rem',fontWeight:isActive?600:400,color:isActive?'var(--jio-color-primary)':'var(--jio-color-body)',transition:'all 0.3s'}}>{s.indexLabel}</span>
                    </button>

                    {/* Inline content panel — appears directly below this topic's header when active */}
                    <div
                      role="tabpanel"
                      id={`tabpanel-${s.id}`}
                      aria-labelledby={`tab-${s.id}`}
                      style={{
                        maxHeight: isActive ? 600 : 0,
                        opacity: isActive ? 1 : 0,
                        overflow: 'hidden',
                        transition: 'max-height 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.4s cubic-bezier(0.16,1,0.3,1)',
                      }}
                    >
                      {isActive && (
                        <div
                          key={`pointers-${s.id}-${transitionKey}`}
                          className="flex flex-col gap-3 pl-14 pr-4 pb-3 pt-2"
                        >
                          {showSectionTitle&&<h3 style={{fontFamily:F,fontSize:'1.25rem',fontWeight:600,lineHeight:1.25,letterSpacing:'-0.015em',color:'var(--jio-color-heading)',margin:0}}>{s.sectionTitle}</h3>}
                          {s.pointers&&s.pointers.length>0&&<ul className="flex flex-col gap-2.5">{s.pointers.map((p,pi)=><li key={pi} className="flex items-start gap-3 group" style={{animation: `swoopInItem 0.5s cubic-bezier(0.34,1.56,0.64,1) ${0.05 + pi * 0.06}s both`}}>
                            <span className="mt-1 w-5 h-5 rounded-full bg-[var(--jio-color-primary-pale)] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="var(--jio-color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
                            <div><p className="transition-colors duration-200 group-hover:text-[var(--jio-color-primary)]" style={{fontFamily:F,fontSize:'0.875rem',fontWeight:600,color:'var(--jio-color-heading)',margin:0}}>{p.title}</p>{p.subtext&&<p style={{fontFamily:F,fontSize:'0.8125rem',lineHeight:1.5,color:'var(--jio-color-body)',margin:'2px 0 0'}}>{p.subtext}</p>}</div>
                          </li>)}</ul>}
                          {s.cta&&<div className="mt-1"><JioButton type="primary" size="medium" label={s.cta.label} href={s.cta.href} /></div>}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT HALF — 3D Flip Card Graphic */}
          <FlipCard
            activeId={activeId}
            transitionKey={transitionKey}
            sections={sections}
            active={active}
          />
        </div>

        {(primaryCta||secondaryCta)&&<div className="mt-10 flex flex-wrap gap-3" style={headerReveal(0.35)}>
          {primaryCta&&<JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} />}
          {secondaryCta&&<JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} />}
        </div>}
      </div>
      <style>{`
        @keyframes gfxSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gfxSlideRight {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes gfxSlideLeft {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes gfxPopIn {
          0% { opacity: 0; transform: scale(0.5); }
          70% { opacity: 1; transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        @keyframes gfxBounceIn {
          0% { opacity: 0; transform: scale(0) rotate(-10deg); }
          60% { opacity: 1; transform: scale(1.15) rotate(3deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        @keyframes gfxPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes gfxShimmer {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        @keyframes gfxFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes gfxGrowUp {
          from { transform: scaleY(0); transform-origin: bottom; }
          to { transform: scaleY(1); transform-origin: bottom; }
        }
        @keyframes gfxExpandWidth {
          from { width: 0; }
          to { width: 75%; }
        }
        @keyframes gfxFloat {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-8px, -12px); }
        }
        @keyframes swoopInItem {
          0% { opacity: 0; transform: translateX(-30px) translateY(15px); }
          70% { opacity: 1; transform: translateX(3px) translateY(-2px); }
          100% { transform: translateX(0) translateY(0); }
        }
      `}</style>
    </section>
  );
}
