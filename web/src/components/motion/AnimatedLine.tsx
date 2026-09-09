"use client";

import { motion } from "framer-motion";

export default function AnimatedLine({
  className = "",
  vertical = false,
  delay = 0,
  color = "var(--brand)",
}: {
  className?: string;
  vertical?: boolean;
  delay?: number;
  color?: string;
}) {
  return (
    <motion.div
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`${vertical ? "origin-top" : "origin-left"} ${className}`}
      style={{ background: color }}
    />
  );
}
