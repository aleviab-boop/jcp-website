import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Minus,
  Plus,
  ScanLine,
} from "lucide-react";
import "./ratio-pack-demo.css";

const sizes = ["S", "M", "L"] as const;
const stages = [
  {
    title: "Create & approve",
    caption: "Define the pack",
    detail: "The size mix becomes the reference for the pack's journey.",
  },
  {
    title: "Production",
    caption: "Make to the mix",
    detail:
      "Production works with the same pack composition defined at creation.",
  },
  {
    title: "QC & scan",
    caption: "Check the composition",
    detail: "The pack can be checked and scanned with its size mix attached.",
  },
  {
    title: "DC receipt",
    caption: "Receive the same pack",
    detail:
      "The distribution centre receives the pack with its composition intact.",
  },
];

export default function RatioPackDemo() {
  const [counts, setCounts] = useState([1, 2, 1]);
  const [stage, setStage] = useState(0);
  const [following, setFollowing] = useState(false);
  const reduced = useReducedMotion();
  const total = counts.reduce((sum, count) => sum + count, 0);
  const composition = sizes
    .map((size, i) => `${counts[i]} ${size}`)
    .join(" · ");

  function changeCount(index: number, delta: number) {
    setCounts(previous => {
      const next = [...previous];
      next[index] = Math.min(9, Math.max(0, next[index] + delta));
      return next.some(Boolean) ? next : previous;
    });
  }

  return (
    <div className="u27-ratio-demo">
      <div className="u27-ratio-topline">
        <span>
          <Box size={15} aria-hidden="true" /> RATIO PACKS
        </span>
        <small>Feature illustration · Sample data</small>
      </div>

      <div className="u27-ratio-workspace">
        <div className="u27-ratio-visual">
          <div className="u27-ratio-grid" aria-hidden="true" />
          <div className="u27-ratio-pack-top">
            <span>PACK 001</span>
            <span>{String(total).padStart(2, "0")} PIECES</span>
          </div>
          <div className="u27-ratio-garments" aria-hidden="true">
            {sizes.map((size, index) => (
              <div className="u27-ratio-garment-column" key={size}>
                <div className="u27-ratio-stack">
                  <AnimatePresence initial={false}>
                    {Array.from({ length: counts[index] }, (_, item) => (
                      <motion.div
                        className={`u27-ratio-garment u27-ratio-garment-${index}`}
                        key={`${size}-${item}`}
                        initial={
                          reduced ? false : { opacity: 0, y: -24, rotate: -6 }
                        }
                        animate={{ opacity: 1, y: -item * 9, rotate: 0 }}
                        exit={{ opacity: 0, y: -item * 9 - 24 }}
                        transition={{ duration: reduced ? 0 : 0.28 }}
                        style={{ zIndex: item + 1 }}
                      >
                        <svg viewBox="0 0 100 112" fill="none">
                          <path
                            d="M30 14 10 26 2 47 20 57 28 44 28 102 72 102 72 44 80 57 98 47 90 26 70 14C65 29 35 29 30 14Z"
                            fill="currentColor"
                            stroke="rgba(255,255,255,.55)"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M31 14C36 36 64 36 69 14M32 95H68M10 43 21 49M79 49 90 43"
                            stroke="white"
                            opacity=".45"
                          />
                        </svg>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                <span>
                  {size} <b>× {counts[index]}</b>
                </span>
              </div>
            ))}
          </div>
          <div className="u27-ratio-pack-label">
            <div>
              <span>SIZE COMPOSITION</span>
              <strong>{composition}</strong>
            </div>
            <div className="u27-ratio-barcode" aria-hidden="true" />
            {following && stage === 2 && (
              <motion.div
                className="u27-ratio-scan"
                initial={{ top: "15%" }}
                animate={{ top: "85%" }}
                transition={{ duration: reduced ? 0 : 1.4 }}
                aria-hidden="true"
              />
            )}
          </div>
          <p className="u27-ratio-kept">
            <ScanLine size={14} aria-hidden="true" /> One pack. A consistent
            size mix.
          </p>
        </div>

        <div className="u27-ratio-controls">
          <AnimatePresence mode="wait" initial={false}>
            {!following ? (
              <motion.div
                key="configure"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.15 }}
              >
                <span className="u27-ratio-eyebrow">01 / BUILD A SIZE MIX</span>
                <h4>
                  What goes in
                  <br />
                  stays together.
                </h4>
                <p>
                  Choose a composition, then follow it from factory to
                  distribution centre.
                </p>
                <div className="u27-ratio-quantities">
                  {sizes.map((size, index) => (
                    <div className="u27-ratio-quantity" key={size}>
                      <span>Size {size}</span>
                      <div role="group" aria-label={`Size ${size} quantity`}>
                        <button
                          type="button"
                          aria-label={`Remove one size ${size}`}
                          disabled={counts[index] === 0 || total === 1}
                          onClick={() => changeCount(index, -1)}
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <output aria-label={`Size ${size} count`}>
                          {counts[index]}
                        </output>
                        <button
                          type="button"
                          aria-label={`Add one size ${size}`}
                          disabled={counts[index] === 9}
                          onClick={() => changeCount(index, 1)}
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  className="u27-ratio-primary"
                  type="button"
                  onClick={() => {
                    setFollowing(true);
                    setStage(0);
                  }}
                >
                  Follow this pack <ArrowRight size={17} aria-hidden="true" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="follow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.15 }}
              >
                <button
                  className="u27-ratio-back"
                  type="button"
                  onClick={() => setFollowing(false)}
                >
                  <ArrowLeft size={13} aria-hidden="true" /> Edit the size mix
                </button>
                <div className="u27-ratio-stage-copy" aria-live="polite">
                  <span className="u27-ratio-eyebrow">
                    {String(stage + 1).padStart(2, "0")} /{" "}
                    {stages[stage].title.toUpperCase()}
                  </span>
                  <h4>{stages[stage].caption}</h4>
                  <p>{stages[stage].detail}</p>
                  <div className="u27-ratio-receipt">
                    <span>PACK 001 · {total} PIECES</span>
                    <strong>{composition}</strong>
                  </div>
                </div>
                <button
                  className="u27-ratio-primary"
                  type="button"
                  onClick={() => setStage((stage + 1) % stages.length)}
                >
                  {stage === 3
                    ? "Explore again"
                    : `Next: ${stages[stage + 1].title}`}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div
        className="u27-ratio-route"
        role="group"
        aria-label="Explore the ratio pack journey"
      >
        {stages.map((item, index) => (
          <button
            type="button"
            key={item.title}
            aria-pressed={following && stage === index}
            onClick={() => {
              setFollowing(true);
              setStage(index);
            }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.title}
          </button>
        ))}
      </div>
      <p className="u27-ratio-scope">
        Initial scope: Performax, factory to DC. Creation in SAP and Impetus are
        separate workflows.
      </p>
    </div>
  );
}
