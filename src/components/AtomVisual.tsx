"use client";

import { motion } from "framer-motion";

export function AtomVisual({ className = "" }: { className?: string }) {
  const orbits = [
    { rx: 150, ry: 56, rot: 0, dur: 6 },
    { rx: 150, ry: 56, rot: 60, dur: 8 },
    { rx: 150, ry: 56, rot: 120, dur: 10 },
  ];
  return (
    <div className={`relative ${className}`} aria-hidden>
      <svg viewBox="-180 -180 360 360" className="w-full h-full">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9d5cff" />
            <stop offset="60%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#00d4ff" />
          </radialGradient>
          <filter id="blur">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <circle r="46" fill="url(#core)" opacity="0.35" filter="url(#blur)" />
        <circle r="22" fill="url(#core)" />
        <circle r="22" fill="none" stroke="#00d4ff" strokeOpacity="0.6" />

        {orbits.map((o, i) => (
          <g key={i} transform={`rotate(${o.rot})`}>
            <ellipse
              rx={o.rx}
              ry={o.ry}
              fill="none"
              stroke="#2d3c5e"
              strokeWidth="1"
            />
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: o.dur, repeat: Infinity, ease: "linear" }}
            >
              <circle cx={o.rx} cy="0" r="6" fill="#00d4ff">
                <animate
                  attributeName="opacity"
                  values="1;0.5;1"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            </motion.g>
          </g>
        ))}
      </svg>
    </div>
  );
}
