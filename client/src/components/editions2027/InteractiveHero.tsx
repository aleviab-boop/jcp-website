import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  MoveHorizontal,
  Pause,
  Play,
} from "lucide-react";
import "./interactive-hero.css";

const SCENES = [
  {
    label: "Plan",
    number: "01",
    title: "Trade planning",
    detail:
      "Plan events, quantities and vendor funding. Bring every approval into the same workflow with Granary.",
    product: "GRANARY",
    x: 0.18,
    y: 0.54,
  },
  {
    label: "Buy & make",
    number: "02",
    title: "Product development & sourcing",
    detail:
      "Develop products in Impetus PLM. Onboard vendors and coordinate sourcing, compliance and quality in IntelliHQ.",
    product: "IMPETUS · INTELLIHQ",
    x: 0.37,
    y: 0.59,
  },
  {
    label: "Move",
    number: "03",
    title: "Ratio Pack workflows",
    detail:
      "Follow a pack from approval through production, quality checks and scanning to distribution-centre receipt.",
    product: "RATIO PACK · PERFORMAX",
    x: 0.6,
    y: 0.45,
  },
  {
    label: "Sell & serve",
    number: "04",
    title: "JioMart & store operations",
    detail:
      "Explore store-level prices, cohort-based offers and dynamic delivery promises on JioMart.",
    product: "JIOMART ON JCP",
    x: 0.81,
    y: 0.57,
  },
];
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** A tactile panorama: dragging, scene navigation and an optional guided camera tour. */
export default function InteractiveHero({
  onExplore,
}: {
  onExplore: (index: number) => void;
}) {
  const reduceMotion = useReducedMotion();
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    pointer: number;
    x: number;
    y: number;
    start: number;
    moved: boolean;
  } | null>(null);
  const [size, setSize] = useState({ viewport: 1440, world: 2160 });
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [tourStarted, setTourStarted] = useState(false);
  const [tourComplete, setTourComplete] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [stageVisible, setStageVisible] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(true);
  const ambientEnabled =
    !reduceMotion && !motionPaused && stageVisible && documentVisible;
  const cameraTarget = useMotionValue(80);
  const camera = useSpring(cameraTarget, {
    stiffness: 75,
    damping: 23,
    mass: 1.3,
  });
  const tiltTarget = useMotionValue(0);
  const tilt = useSpring(tiltTarget, { stiffness: 80, damping: 20 });
  const pitchTarget = useMotionValue(0);
  const pitch = useSpring(pitchTarget, { stiffness: 65, damping: 22 });
  const worldWidth = size.world;
  const minCamera = size.viewport - worldWidth;
  const sceneCamera = (index: number | null) =>
    clamp(
      size.viewport / 2 - worldWidth * (index === null ? 0.5 : SCENES[index].x),
      minCamera,
      0
    );

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setSize({ viewport: width, world: Math.max(1080, width * 1.5) });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setStageVisible(entry.isIntersecting);
        if (!entry.isIntersecting) setPlaying(false);
      },
      { threshold: 0.05 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!ambientEnabled) {
      tiltTarget.set(0);
      pitchTarget.set(0);
    }
  }, [ambientEnabled, tiltTarget, pitchTarget]);

  useEffect(() => {
    cameraTarget.set(sceneCamera(active));
    // Reframe after layout or chapter changes; dragging writes directly to the motion value.
  }, [active, size.viewport, size.world, cameraTarget]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (active === 3) {
        setPlaying(false);
        setTourComplete(true);
      } else setActive(current => (current === null ? 0 : current + 1));
    }, 4800);
    return () => window.clearTimeout(timer);
  }, [playing, active]);

  useEffect(() => {
    const pauseWhenHidden = () => {
      setDocumentVisible(!document.hidden);
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () =>
      document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, []);

  function selectScene(index: number | null) {
    setPlaying(false);
    setActive(index);
    setTourComplete(false);
    tiltTarget.set(0);
  }

  function toggleTour() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (!tourStarted || tourComplete || active === null) setActive(0);
    setMotionPaused(false);
    setTourStarted(true);
    setTourComplete(false);
    setPlaying(true);
  }

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    if (
      event.button !== 0 ||
      (event.target as HTMLElement).closest("button, a")
    )
      return;
    drag.current = {
      pointer: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      start: cameraTarget.get(),
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) {
      if (
        event.pointerType === "mouse" &&
        ambientEnabled &&
        event.buttons === 0
      ) {
        const rect = event.currentTarget.getBoundingClientRect();
        tiltTarget.set(((event.clientX - rect.left) / rect.width - 0.5) * 3);
        pitchTarget.set(-((event.clientY - rect.top) / rect.height - 0.5) * 2);
      }
      return;
    }
    if (drag.current.pointer !== event.pointerId) return;
    const delta = event.clientX - drag.current.x;
    if (!drag.current.moved && Math.abs(delta) < 7) return;
    if (
      !drag.current.moved &&
      Math.abs(event.clientY - drag.current.y) > Math.abs(delta)
    )
      return;
    drag.current.moved = true;
    setDragging(true);
    setPlaying(false);
    cameraTarget.set(clamp(drag.current.start + delta, minCamera, 0));
    if (ambientEnabled) tiltTarget.set(clamp(delta * 0.018, -3, 3));
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.pointer !== event.pointerId) return;
    if (gesture.moved) {
      const delta = event.clientX - gesture.x;
      const nearest =
        active === null
          ? Math.round(clamp(cameraTarget.get() / minCamera, 0, 1) * 3)
          : clamp(
              active + (Math.abs(delta) > 25 ? (delta < 0 ? 1 : -1) : 0),
              0,
              3
            );
      setActive(nearest);
      cameraTarget.set(sceneCamera(nearest));
      setTourComplete(false);
    }
    drag.current = null;
    setDragging(false);
    tiltTarget.set(0);
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  }

  const scene = active === null ? null : SCENES[active];
  const tourLabel = playing
    ? "Pause highlights"
    : tourComplete
      ? "Replay highlights"
      : tourStarted
        ? "Resume highlights"
        : "Play the highlights";

  return (
    <section
      className={`u27-interactive-hero ${ambientEnabled ? "" : "is-motion-paused"}`}
      aria-labelledby="unfolded-title"
    >
      <div className="u27-ih-heading">
        <div className="u27-ih-eyebrow">
          <span>JIOCOMMERCE EDITIONS / 2027</span>
          <span>26 DECEMBER · RELIANCE DAY</span>
        </div>
        <h1 id="unfolded-title">
          The 2027
          <br />
          <span>Edition.</span>
        </h1>
        <div className="u27-ih-invitation">
          <p>
            Explore the latest product releases.
            <br /> See what they make possible.
          </p>
          <div className="u27-ih-tour-wrap">
            <button
              className={`u27-ih-play ${playing ? "is-playing" : ""}`}
              onClick={toggleTour}
              aria-pressed={playing}
            >
              {playing ? (
                <Pause size={16} fill="currentColor" />
              ) : (
                <Play size={16} fill="currentColor" />
              )}
              <span>{tourLabel}</span>
            </button>
            <a className="u27-ih-browse" href="#capabilities">
              Browse the features <ArrowUpRight size={15} />
            </a>
            <span className="u27-ih-tour-caption">
              {playing
                ? "Explore four product collections"
                : tourComplete
                  ? "Highlights complete. Choose a feature to explore."
                  : "Four collections. One edition."}
            </span>
          </div>
        </div>
      </div>
      <div
        className={`u27-ih-viewport ${dragging ? "is-dragging" : ""}`}
        ref={viewport}
        role="region"
        aria-label="Interactive commerce landscape"
        aria-describedby="u27-panorama-instructions"
        tabIndex={0}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => {
          if (!drag.current) {
            tiltTarget.set(0);
            pitchTarget.set(0);
          }
        }}
        onKeyDown={event => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            selectScene(
              clamp(
                (active ?? (event.key === "ArrowRight" ? -1 : 4)) +
                  (event.key === "ArrowRight" ? 1 : -1),
                0,
                3
              )
            );
          }
          if (event.key === "Home") {
            event.preventDefault();
            selectScene(null);
          }
        }}
      >
        <motion.div
          className="u27-ih-world"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1 }}
          style={{
            width: worldWidth,
            x: reduceMotion ? cameraTarget : camera,
            rotateY: reduceMotion ? 0 : tilt,
            rotateX: reduceMotion ? 0 : pitch,
          }}
        >
          <img
            src="/images/editions/2027/commerce-unfolded.png"
            alt="An architectural world connecting a design studio, factory, warehouse, shop and home."
            width="1672"
            height="941"
            draggable={false}
            fetchPriority="high"
          />
          <svg
            className="u27-ih-route"
            viewBox="0 0 1000 563"
            aria-hidden="true"
          >
            <path d="M180 304 C250 400 325 400 370 332 S535 188 600 253 S710 430 810 321" />
            {ambientEnabled && (
              <circle r="5">
                <animateMotion
                  dur={playing ? "6s" : "18s"}
                  repeatCount="indefinite"
                  path="M180 304 C250 400 325 400 370 332 S535 188 600 253 S710 430 810 321"
                />
              </circle>
            )}
          </svg>
          {SCENES.map((item, index) => (
            <button
              key={item.label}
              className={`u27-ih-pin ${active === index ? "is-active" : ""}`}
              style={{ left: `${item.x * 100}%`, top: `${item.y * 100}%` }}
              aria-label={`Discover ${item.label}`}
              aria-pressed={active === index}
              onClick={() => selectScene(index)}
            >
              <span className="u27-ih-pin-dot">{item.number}</span>
              <span className="u27-ih-pin-name">
                {item.label}
                <ArrowUpRight size={13} />
              </span>
            </button>
          ))}
        </motion.div>
        <div className="u27-ih-vignette" aria-hidden="true" />
        <div className="u27-ih-stage-tools">
          <span id="u27-panorama-instructions">
            <MoveHorizontal size={17} /> Drag to explore{" "}
            <span className="u27-ih-key-hint">· or use ← →</span>
          </span>
          <div className="u27-ih-stage-actions">
            <button
              className="u27-ih-motion-toggle"
              disabled={!!reduceMotion}
              aria-label={
                reduceMotion
                  ? "Motion reduced by your device preference"
                  : motionPaused
                    ? "Resume motion"
                    : "Pause motion"
              }
              aria-pressed={motionPaused || !!reduceMotion}
              onClick={() => {
                setMotionPaused(value => !value);
                setPlaying(false);
              }}
            >
              {motionPaused || reduceMotion ? (
                <Play size={13} />
              ) : (
                <Pause size={13} />
              )}
              <span>
                {reduceMotion
                  ? "Motion reduced"
                  : motionPaused
                    ? "Resume motion"
                    : "Pause motion"}
              </span>
            </button>
            <button
              onClick={() => selectScene(null)}
              aria-label="Reset the landscape view"
              className={active === null ? "is-active" : ""}
            >
              <Maximize2 size={15} />
              <span>Reset view</span>
            </button>
          </div>
        </div>
        <AnimatePresence mode="wait">
          {scene && (
            <motion.div
              className="u27-ih-scene-card"
              key={scene.number}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="u27-ih-card-top">
                <span>
                  {scene.number} / {scene.label}
                </span>
                <span>{scene.product}</span>
              </div>
              <h2>{scene.title}</h2>
              <p>{scene.detail}</p>
              <button onClick={() => onExplore(active!)}>
                Explore the features <ArrowUpRight size={18} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        {active === null && (
          <div className="u27-ih-overview-note">
            <span>RELEASE HIGHLIGHTS</span>
            <p>
              Pick a place.
              <br />
              Discover what’s new.
            </p>
          </div>
        )}
        <div
          className="u27-ih-scene-status"
          aria-live="polite"
          aria-atomic="true"
        >
          {scene
            ? `${scene.product}. ${scene.title}`
            : "Select a highlight to explore the product features."}
        </div>
      </div>
      <div className="u27-ih-console">
        <div
          className="u27-ih-scene-nav"
          aria-label="Explore release highlights"
        >
          <button
            className="u27-ih-arrow"
            aria-label="Previous highlight"
            disabled={active === null || active === 0}
            onClick={() => selectScene((active ?? 1) - 1)}
          >
            <ArrowLeft size={18} />
          </button>
          {SCENES.map((item, index) => (
            <button
              key={item.label}
              className={`u27-ih-scene-tab ${active === index ? "is-active" : ""}`}
              aria-pressed={active === index}
              onClick={() => selectScene(index)}
            >
              <span>{item.number}</span>
              <strong>{item.label}</strong>
              <i>
                {playing && active === index && (
                  <span
                    className="u27-ih-tour-progress"
                    key={`${index}-${playing}`}
                  />
                )}
              </i>
            </button>
          ))}
          <button
            className="u27-ih-arrow"
            aria-label="Next highlight"
            disabled={active === 3}
            onClick={() => selectScene(active === null ? 0 : active + 1)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <button className="u27-ih-scroll" onClick={() => onExplore(active ?? 0)}>
        Explore the releases <ArrowDown size={15} />
      </button>
    </section>
  );
}
