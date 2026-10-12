"use client";

import { motion, useReducedMotion } from "motion/react";

// Simplified outline (lon, lat), hand-traced and intentionally doodly, not survey-accurate.
const outline: [number, number][] = [
  [61.6, 25.1], [61.8, 26.2], [62.8, 26.6], [63.2, 27.2], [62.8, 27.4], [62.6, 28.3], [61.6, 29.0], [60.9, 29.8],
  [62.4, 29.4], [64.0, 29.5], [65.0, 29.6], [66.3, 29.9], [66.5, 30.9], [67.4, 31.2], [67.8, 31.6], [69.0, 31.6],
  [69.3, 31.9], [69.5, 33.0], [70.0, 33.8], [71.1, 34.1], [71.1, 34.5], [71.6, 35.0], [71.5, 35.6], [71.2, 36.0],
  [71.8, 36.5], [72.6, 36.8], [73.8, 36.9], [74.6, 37.0], [75.4, 36.9], [75.9, 36.7], [76.4, 36.2], [76.9, 35.9],
  [77.8, 35.5], [77.3, 35.0], [75.9, 34.7], [74.7, 34.6], [74.0, 34.0], [73.9, 33.4], [74.3, 33.0], [74.6, 32.8],
  [74.7, 32.5], [74.6, 32.0], [74.5, 31.6], [74.6, 31.1], [74.0, 30.6], [73.4, 29.95], [73.1, 29.4], [72.4, 28.6],
  [71.9, 27.9], [70.7, 27.8], [70.1, 27.2], [69.6, 26.6], [70.2, 26.4], [70.1, 25.7], [70.7, 25.5], [71.1, 24.4],
  [70.0, 24.2], [68.8, 24.3], [68.2, 23.7], [67.4, 23.9], [67.0, 24.8], [66.7, 25.4], [66.1, 25.4], [65.3, 25.4],
  [64.6, 25.2], [63.5, 25.3], [62.3, 25.1], [61.6, 25.1],
];

const project = ([lon, lat]: [number, number]) => [(lon - 60.2) * 38, (37.6 - lat) * 44] as const;

const d =
  outline
    .map((p, i) => {
      const [x, y] = project(p);
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ") + " Z";

const cities = [
  { name: "Islamabad / Rawalpindi", lonlat: [73.05, 33.65] as [number, number], dx: -20, dy: -6, anchor: "end" as const },
  { name: "Lahore", lonlat: [74.34, 31.52] as [number, number], dx: 18, dy: 6, anchor: "start" as const },
  { name: "Karachi", lonlat: [67.0, 24.86] as [number, number], dx: -16, dy: 28, anchor: "middle" as const },
];

export function PakistanMap({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="-20 -30 720 640"
      className={className}
      role="img"
      aria-label="Map of Pakistan with EventroneX offices in Islamabad/Rawalpindi, Lahore and Karachi"
    >
      <motion.path
        d={d}
        fill="var(--highlight)"
        fillOpacity={0.18}
        stroke="var(--ink)"
        strokeWidth={3}
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0, fillOpacity: 0 }}
        whileInView={{ pathLength: 1, fillOpacity: 0.18 }}
        viewport={{ once: true }}
        transition={{ pathLength: { duration: 2.2, ease: "easeInOut" }, fillOpacity: { delay: 1.8, duration: 0.8 } }}
      />
      {cities.map((c, i) => {
        const [x, y] = project(c.lonlat);
        return (
          <motion.g
            key={c.name}
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 14, delay: reduce ? 0 : 2 + i * 0.25 }}
            style={{ transformOrigin: `${x}px ${y}px` }}
          >
            <g stroke="var(--logo-coral)" strokeWidth={3} strokeLinecap="round">
              <path d={`M${x} ${y - 16} L${x} ${y - 26}`} />
              <path d={`M${x - 14} ${y - 10} L${x - 21} ${y - 17}`} />
              <path d={`M${x + 14} ${y - 10} L${x + 21} ${y - 17}`} />
            </g>
            <circle cx={x} cy={y} r={10} fill="var(--logo-coral)" stroke="var(--ink)" strokeWidth={2.5} />
            <circle cx={x} cy={y} r={3.5} fill="#fff" />
            <text
              x={x + c.dx}
              y={y + c.dy}
              textAnchor={c.anchor}
              className="font-punch"
              fontWeight={800}
              fontSize={22}
              fill="var(--ink)"
              paintOrder="stroke"
              stroke="var(--paper)"
              strokeWidth={6}
            >
              {c.name}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
