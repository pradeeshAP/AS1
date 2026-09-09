"use client";

import { motion } from "framer-motion";

const PALETTES: [string, string][] = [
  ["var(--brand-light)", "var(--brand-dark)"],
  ["var(--gold)", "var(--brand-darker)"],
  ["var(--brand)", "var(--brand-darker)"],
  ["var(--brand-dark)", "var(--gold)"],
];

export default function ProjectCover({ seed = 0, label }: { seed?: number; label: string }) {
  const [from, to] = PALETTES[seed % PALETTES.length];
  const initials = label
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden rounded-[inherit]"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-black/15 blur-2xl" />
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <motion.span
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 0.9, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display pointer-events-none absolute right-4 bottom-2 text-[46px] font-medium text-white/20 select-none"
      >
        {initials}
      </motion.span>
    </div>
  );
}
