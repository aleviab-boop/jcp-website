import React from "react";
import { motion } from "framer-motion";

/* ═══════════════════════════════════════════════════════════════════════════
   ISOMETRIC 3D CUBES — Commerce channels around a central JCP hub
   Inspired by Shopify's colourful cube constellation graphic
   ═══════════════════════════════════════════════════════════════════════════ */

interface ChannelCube {
  label: string;
  subtitle: string;
  color: string;       // main face colour
  colorDark: string;   // side face (darker shade)
  colorLight: string;  // top face (lighter shade)
  x: number;           // percentage position from left
  y: number;           // percentage position from top
  size: number;        // cube size in px
  delay: number;       // animation delay
}

const CHANNEL_CUBES: ChannelCube[] = [
  { label: "JCP", subtitle: "Core Platform", color: "#1ECAAE", colorDark: "#15a08a", colorLight: "#7AE9D7", x: 50, y: 50, size: 64, delay: 0 },
  { label: "B2C", subtitle: "Consumer Store", color: "#1ECAAE", colorDark: "#15a08a", colorLight: "#7AE9D7", x: 72, y: 38, size: 44, delay: 0.1 },
  { label: "B2B", subtitle: "Wholesale", color: "#F5A920", colorDark: "#d48f18", colorLight: "#FFD747", x: 78, y: 58, size: 44, delay: 0.2 },
  { label: "Marketplace", subtitle: "Multi-vendor", color: "#0057FF", colorDark: "#0044cc", colorLight: "#5599FF", x: 50, y: 72, size: 44, delay: 0.3 },
  { label: "POS", subtitle: "In-store", color: "#7AE9D7", colorDark: "#4dd4bd", colorLight: "#b8f5eb", x: 22, y: 58, size: 44, delay: 0.4 },
  { label: "D2C", subtitle: "Brand Direct", color: "#A78BFA", colorDark: "#8b6fe0", colorLight: "#c4b5fd", x: 28, y: 38, size: 44, delay: 0.5 },
  { label: "Social", subtitle: "Commerce", color: "#F472B6", colorDark: "#db5a9e", colorLight: "#f9a8d4", x: 38, y: 22, size: 40, delay: 0.6 },
  { label: "WMS", subtitle: "Fulfilment", color: "#34D399", colorDark: "#22b07e", colorLight: "#6ee7b7", x: 62, y: 22, size: 40, delay: 0.7 },
  { label: "Quick", subtitle: "Commerce", color: "#FF6B6B", colorDark: "#e05555", colorLight: "#ffa0a0", x: 38, y: 72, size: 40, delay: 0.8 },
];

function IsoCube({ cube, index }: { cube: ChannelCube; index: number }) {
  const s = cube.size;
  const isCenter = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: cube.delay, ease: [0.22, 1, 0.36, 1] }}
      className="absolute"
      style={{
        left: `${cube.x}%`,
        top: `${cube.y}%`,
        transform: "translate(-50%, -50%)",
        zIndex: isCenter ? 10 : 5,
      }}
    >
      {/* Cube container with isometric transform */}
      <div
        className="relative"
        style={{
          width: s,
          height: s * 1.2,
          animation: `cubeFloat ${3 + index * 0.3}s ease-in-out infinite alternate`,
          animationDelay: `${index * 0.2}s`,
        }}
      >
        {/* 3D Cube using CSS transforms */}
        <div
          style={{
            width: s,
            height: s,
            position: "relative",
            transformStyle: "preserve-3d",
            transform: "rotateX(55deg) rotateZ(-45deg)",
          }}
        >
          {/* Top face */}
          <div
            style={{
              position: "absolute",
              width: s,
              height: s,
              background: `linear-gradient(135deg, ${cube.colorLight}, ${cube.color})`,
              transform: `translateZ(${s * 0.5}px)`,
              borderRadius: 4,
              boxShadow: isCenter ? `0 0 30px ${cube.color}66` : `0 0 15px ${cube.color}33`,
            }}
          />
          {/* Front face */}
          <div
            style={{
              position: "absolute",
              width: s,
              height: s * 0.5,
              background: `linear-gradient(180deg, ${cube.color}, ${cube.colorDark})`,
              transform: `rotateX(-90deg) translateZ(${s * 0.5}px) translateY(-${s * 0.25}px)`,
              transformOrigin: "bottom",
              borderRadius: "0 0 4px 4px",
            }}
          />
          {/* Right face */}
          <div
            style={{
              position: "absolute",
              width: s * 0.5,
              height: s,
              background: `linear-gradient(90deg, ${cube.colorDark}, ${cube.colorDark}cc)`,
              transform: `rotateY(90deg) translateZ(${s * 0.5}px) translateX(-${s * 0.25}px)`,
              transformOrigin: "right",
              borderRadius: "0 4px 4px 0",
            }}
          />
          {/* Shadow on ground */}
          <div
            style={{
              position: "absolute",
              width: s * 1.2,
              height: s * 1.2,
              left: -s * 0.1,
              top: -s * 0.1,
              background: `radial-gradient(ellipse, ${cube.color}22 0%, transparent 70%)`,
              transform: `translateZ(-2px)`,
              filter: "blur(8px)",
            }}
          />
        </div>

        {/* Label below cube */}
        <div
          className="text-center"
          style={{
            marginTop: isCenter ? 8 : 4,
            position: "relative",
            zIndex: 20,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--jio-font,"JioType","Inter",sans-serif)',
              fontSize: isCenter ? "0.85rem" : "0.7rem",
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "0.02em",
              textShadow: "0 2px 8px rgba(0,0,0,0.5)",
            }}
          >
            {cube.label}
          </div>
          <div
            style={{
              fontFamily: 'var(--jio-font,"JioType","Inter",sans-serif)',
              fontSize: isCenter ? "0.65rem" : "0.55rem",
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "0.04em",
              textShadow: "0 1px 4px rgba(0,0,0,0.5)",
            }}
          >
            {cube.subtitle}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* Dashed connection line from centre to a channel cube */
function ConnectionLine({ fromX, fromY, toX, toY, color, delay }: {
  fromX: number; fromY: number; toX: number; toY: number; color: string; delay: number;
}) {
  return (
    <motion.line
      x1={`${fromX}%`} y1={`${fromY}%`}
      x2={`${toX}%`} y2={`${toY}%`}
      stroke={color}
      strokeWidth="1.5"
      strokeOpacity="0.25"
      strokeDasharray="6 4"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1, delay: delay + 0.3 }}
    >
      <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="3s" repeatCount="indefinite" />
    </motion.line>
  );
}

/* Small dot at connection endpoints */
function ConnectionDot({ cx, cy, color, delay }: { cx: number; cy: number; color: string; delay: number }) {
  return (
    <motion.circle
      cx={`${cx}%`} cy={`${cy}%`}
      r="3"
      fill={color}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 0.6, scale: 1 }}
      transition={{ duration: 0.5, delay: delay + 0.5 }}
    >
      <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
    </motion.circle>
  );
}

export default function IsometricCubesGraphic() {
  const centre = CHANNEL_CUBES[0];
  const channels = CHANNEL_CUBES.slice(1);

  return (
    <div className="relative w-full" style={{ maxWidth: 800, margin: "0 auto", aspectRatio: "4/3" }}>
      {/* Connection lines SVG layer */}
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
        {channels.map((ch) => (
          <React.Fragment key={ch.label}>
            <ConnectionLine
              fromX={centre.x} fromY={centre.y}
              toX={ch.x} toY={ch.y}
              color={ch.color} delay={ch.delay}
            />
            <ConnectionDot cx={ch.x} cy={ch.y} color={ch.color} delay={ch.delay} />
          </React.Fragment>
        ))}
        {/* Centre dot */}
        <circle cx={`${centre.x}%`} cy={`${centre.y}%`} r="5" fill={centre.color} opacity="0.4">
          <animate attributeName="r" values="4;7;4" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Cubes layer */}
      <div className="absolute inset-0" style={{ zIndex: 2, perspective: "800px" }}>
        {CHANNEL_CUBES.map((cube, i) => (
          <IsoCube key={cube.label} cube={cube} index={i} />
        ))}
      </div>

      {/* Ambient glow behind centre */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 200,
          height: 200,
          background: `radial-gradient(circle, ${centre.color}22 0%, transparent 70%)`,
          filter: "blur(40px)",
          zIndex: 0,
        }}
      />
    </div>
  );
}
