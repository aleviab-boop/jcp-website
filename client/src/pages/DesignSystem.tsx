import React, { useState } from "react";
import { ChevronRight, Play, ArrowRight, Star, Download, Plus } from "lucide-react";
import { JioButton } from "@/sections/Foundation";
import SiteLayout from "@/components/SiteLayout";

/* ─── Token swatch ─────────────────────────────────────────────────────────── */
function Swatch({ name, value, textLight }: { name: string; value: string; textLight?: boolean }) {
  return (
    <div className="flex flex-col rounded-xl overflow-hidden border border-[var(--jio-color-border)] w-36">
      <div className="h-16" style={{ background: value }} />
      <div className="px-3 py-2 bg-white">
        <p className="text-xs font-semibold text-[var(--jio-color-heading)] truncate">{name}</p>
        <p className="text-[10px] text-[var(--jio-color-muted)] font-mono">{value}</p>
      </div>
    </div>
  );
}

/* ─── Section wrapper ───────────────────────────────────────────────────────── */
function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="mb-16">
      <div className="mb-6 pb-4 border-b border-[var(--jio-color-border)]">
        <h2 style={{ fontFamily: "var(--jio-font)", fontSize: "1.5rem", fontWeight: 600, color: "var(--jio-color-heading)", margin: 0 }}>{title}</h2>
        {description && <p className="mt-1 text-sm text-[var(--jio-color-muted)]">{description}</p>}
      </div>
      {children}
    </section>
  );
}

/* ─── Row of variants ───────────────────────────────────────────────────────── */
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--jio-color-muted)] mb-4">{label}</p>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  );
}

/* ─── Code snippet ──────────────────────────────────────────────────────────── */
function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="relative rounded-xl overflow-hidden border border-[var(--jio-color-border)] mt-4">
      <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a2e]">
        <span className="text-xs text-[#8888aa] font-mono">JSX</span>
        <button
          type="button"
          onClick={copy}
          className="text-xs px-2 py-0.5 rounded"
          style={{ background: copied ? "#22c55e22" : "#ffffff15", color: copied ? "#22c55e" : "#aaa", fontFamily: "var(--jio-font)" }}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="p-4 text-xs overflow-x-auto bg-[#0f0f1e] text-[#c5c8ff] font-mono leading-relaxed">{code}</pre>
    </div>
  );
}

export default function DesignSystem() {
  return (
    <SiteLayout>
      {/* Page header */}
      <div
        className="py-16 px-4"
        style={{
          background: "linear-gradient(135deg, #EEF0FE 0%, #F8F9FF 50%, #EEF0FE 100%)",
          borderBottom: "1px solid var(--jio-color-border)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <span
            className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase"
            style={{ background: "var(--jio-color-primary-pale)", color: "var(--jio-color-primary)", fontFamily: "var(--jio-font)" }}
          >
            Internal · Design System
          </span>
          <h1
            style={{
              fontFamily: "var(--jio-font)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: "var(--jio-color-heading)",
              margin: 0,
            }}
          >
            JioButton Component
          </h1>
          <p className="mt-4 text-base text-[var(--jio-color-body)] max-w-xl" style={{ fontFamily: "var(--jio-font)" }}>
            A unified, design-system-driven button component used across all 20 sections of the JCP website. All variants, sizes, states, and
            dark-background modes in one place.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 py-16">

        {/* ── 1. Type variants ─────────────────────────────────────────────── */}
        <Section title="Type Variants" description="Primary fills the action hierarchy; secondary provides a softer alternative.">
          <Row label="Light background">
            <JioButton type="primary" label="Primary" />
            <JioButton type="secondary" label="Secondary" />
          </Row>
          <Row label="Dark background">
            <div className="flex flex-wrap gap-4 p-6 rounded-2xl" style={{ background: "#1a1a2e" }}>
              <JioButton type="primary" onDarkBg label="Primary on Dark" />
              <JioButton type="secondary" onDarkBg label="Secondary on Dark" />
            </div>
          </Row>
          <CodeBlock
            code={`<JioButton type="primary" label="Primary" />
<JioButton type="secondary" label="Secondary" />

{/* Dark background */}
<JioButton type="primary" onDarkBg label="Primary on Dark" />
<JioButton type="secondary" onDarkBg label="Secondary on Dark" />`}
          />
        </Section>

        {/* ── 2. Size variants ─────────────────────────────────────────────── */}
        <Section title="Size Variants" description="Three sizes to match context: small for inline/card links, medium for section CTAs, large for hero CTAs.">
          <Row label="Primary sizes">
            <JioButton type="primary" size="small" label="Small" />
            <JioButton type="primary" size="medium" label="Medium" />
            <JioButton type="primary" size="large" label="Large" />
          </Row>
          <Row label="Secondary sizes">
            <JioButton type="secondary" size="small" label="Small" />
            <JioButton type="secondary" size="medium" label="Medium" />
            <JioButton type="secondary" size="large" label="Large" />
          </Row>
          <CodeBlock
            code={`<JioButton type="primary" size="small" label="Small" />
<JioButton type="primary" size="medium" label="Medium" />
<JioButton type="primary" size="large" label="Large" />`}
          />
        </Section>

        {/* ── 3. Icon variants ─────────────────────────────────────────────── */}
        <Section title="Icon Variants" description="Icons can appear on the left, right, or as icon-only. Pass any React node as leftIcon / rightIcon.">
          <Row label="Icon right (default for CTAs)">
            <JioButton type="primary" variant="icon-right" label="Request a Demo" rightIcon={<ChevronRight className="w-4 h-4" />} />
            <JioButton type="secondary" variant="icon-right" label="Learn More" rightIcon={<ArrowRight className="w-4 h-4" />} />
          </Row>
          <Row label="Icon left">
            <JioButton type="primary" variant="icon-left" label="Watch Demo" leftIcon={<Play className="w-4 h-4" />} />
            <JioButton type="secondary" variant="icon-left" label="Download" leftIcon={<Download className="w-4 h-4" />} />
          </Row>
          <Row label="Icon only">
            <JioButton type="primary" variant="icon-only" leftIcon={<Plus className="w-4 h-4" />} label="" />
            <JioButton type="secondary" variant="icon-only" leftIcon={<Star className="w-4 h-4" />} label="" />
          </Row>
          <CodeBlock
            code={`import { ChevronRight } from "lucide-react";

<JioButton
  type="primary"
  size="large"
  variant="icon-right"
  label="Request a Demo"
  rightIcon={<ChevronRight className="w-4 h-4" />}
/>

<JioButton
  type="secondary"
  variant="icon-left"
  label="Watch Demo"
  leftIcon={<Play className="w-4 h-4" />}
/>`}
          />
        </Section>

        {/* ── 4. States ────────────────────────────────────────────────────── */}
        <Section title="States" description="Disabled state reduces opacity and removes pointer events. All other states are handled by CSS hover/focus.">
          <Row label="Default vs Disabled">
            <JioButton type="primary" label="Default" />
            <JioButton type="primary" state="disabled" label="Disabled" />
            <JioButton type="secondary" label="Default" />
            <JioButton type="secondary" state="disabled" label="Disabled" />
          </Row>
          <CodeBlock
            code={`<JioButton type="primary" label="Default" />
<JioButton type="primary" state="disabled" label="Disabled" />`}
          />
        </Section>

        {/* ── 5. As link ───────────────────────────────────────────────────── */}
        <Section title="As Link" description="Pass href to render an <a> tag instead of <button>. The component handles disabled state by falling back to <button>.">
          <Row label="Anchor buttons">
            <JioButton type="primary" label="Go to Pricing" href="/pricing" />
            <JioButton type="secondary" label="Contact Us" href="/contact-us" />
          </Row>
          <CodeBlock
            code={`<JioButton type="primary" label="Go to Pricing" href="/pricing" />
<JioButton type="secondary" label="Contact Us" href="/contact-us" />`}
          />
        </Section>

        {/* ── 6. Inline card link pattern ──────────────────────────────────── */}
        <Section title="Inline Card Link Pattern" description="Used inside product cards and bento cards. Borderless, padless secondary button with a small arrow icon.">
          <Row label="Card link (small, borderless)">
            <div className="p-6 rounded-2xl border border-[var(--jio-color-border)] bg-white flex flex-col gap-3 w-72">
              <h3 style={{ fontFamily: "var(--jio-font)", fontSize: "1rem", fontWeight: 600, color: "var(--jio-color-heading)", margin: 0 }}>
                Order Management
              </h3>
              <p style={{ fontFamily: "var(--jio-font)", fontSize: "0.875rem", lineHeight: 1.6, color: "var(--jio-color-body)", margin: 0 }}>
                End-to-end order lifecycle management with real-time tracking.
              </p>
              <div className="mt-auto pt-2">
                <JioButton
                  type="secondary"
                  size="small"
                  variant="icon-right"
                  label="Learn more"
                  href="#"
                  rightIcon={
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  }
                  className="border-0 px-0 text-[var(--jio-color-primary)] hover:bg-transparent hover:underline"
                />
              </div>
            </div>
          </Row>
          <CodeBlock
            code={`<JioButton
  type="secondary"
  size="small"
  variant="icon-right"
  label="Learn more"
  href="/product"
  rightIcon={<ArrowIcon />}
  className="border-0 px-0 text-[var(--jio-color-primary)] hover:bg-transparent hover:underline"
/>`}
          />
        </Section>

        {/* ── 7. Color tokens ──────────────────────────────────────────────── */}
        <Section title="Color Tokens" description="CSS variables that drive button colours. All defined in :root in index.css.">
          <div className="flex flex-wrap gap-4">
            <Swatch name="--jio-color-primary" value="#0057FF" />
            <Swatch name="--jio-color-primary-dark" value="#0041CC" />
            <Swatch name="--jio-color-primary-pale" value="#EEF0FE" />
            <Swatch name="--jio-color-heading" value="#131313" textLight />
            <Swatch name="--jio-color-body" value="#4B4F56" textLight />
            <Swatch name="--jio-color-muted" value="#8C919C" textLight />
            <Swatch name="--jio-color-border" value="#E5E7EB" />
            <Swatch name="--jio-color-bg-soft" value="#F1F3F5" />
          </div>
        </Section>

        {/* ── 8. Props reference ───────────────────────────────────────────── */}
        <Section title="Props Reference">
          <div className="overflow-x-auto rounded-xl border border-[var(--jio-color-border)]">
            <table className="w-full text-sm" style={{ fontFamily: "var(--jio-font)" }}>
              <thead>
                <tr style={{ background: "var(--jio-color-bg-soft)" }}>
                  {["Prop", "Type", "Default", "Description"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-widest text-[var(--jio-color-muted)]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["type", "'primary' | 'secondary'", "'primary'", "Visual style of the button"],
                  ["size", "'small' | 'medium' | 'large'", "'medium'", "Controls padding and font size"],
                  ["state", "'default' | 'disabled'", "'default'", "Disabled state removes interaction"],
                  ["variant", "'text-only' | 'icon-left' | 'icon-right' | 'icon-only'", "'text-only'", "Controls icon placement"],
                  ["onDarkBg", "boolean", "false", "Inverts colours for dark backgrounds"],
                  ["label", "string", "—", "Button text content"],
                  ["href", "string", "—", "Renders as <a> when provided"],
                  ["leftIcon", "ReactNode", "—", "Icon element for left position"],
                  ["rightIcon", "ReactNode", "—", "Icon element for right position"],
                  ["onClick", "() => void", "—", "Click handler (button mode only)"],
                  ["className", "string", "''", "Additional CSS classes"],
                ].map(([prop, type, def, desc]) => (
                  <tr key={prop} className="border-t border-[var(--jio-color-border)]">
                    <td className="px-4 py-3 font-mono text-xs text-[var(--jio-color-primary)]">{prop}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[var(--jio-color-muted)]">{type}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[var(--jio-color-body)]">{def}</td>
                    <td className="px-4 py-3 text-xs text-[var(--jio-color-body)]">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </div>
    </SiteLayout>
  );
}
