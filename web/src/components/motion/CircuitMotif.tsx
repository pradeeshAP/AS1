"use client";

import { motion } from "framer-motion";

const PATHS = [
  "M2 38 L26 38 L38 18 L62 18",
  "M2 18 L18 18 L30 38 L62 38",
  "M2 28 L44 28 L56 8 L62 8",
  "M2 10 L14 10 L14 38 L62 38",
];

export default function CircuitMotif({
  className = "",
  seed = 0,
  color = "var(--brand)",
}: {
  className?: string;
  seed?: number;
  color?: string;
}) {
  const d = PATHS[seed % PATHS.length];
  const nodeY = seed % 2 === 0 ? 18 : 28;

  return (
    <svg viewBox="0 0 64 46" className={className} fill="none" aria-hidden>
      <motion.path
        d={d}
        stroke={color}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.4 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.2, ease: "easeInOut", delay: 0.12 * seed }}
      />
      {[6, 22, 38, 54].map((cx, i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={nodeY}
          r={2}
          fill={color}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.55 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: 0.3 + i * 0.08 }}
        />
      ))}
    </svg>
  );
}
