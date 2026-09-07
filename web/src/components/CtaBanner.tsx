"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CtaBanner({
  eyebrow,
  title,
  description,
  ctaLabel = "Get In Touch",
  ctaHref = "/contact",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <Reveal className="mx-auto w-full max-w-6xl px-4">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-olive-dark to-olive-darker px-8 py-16 text-center sm:py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-olive-light/25 blur-[100px]" />
        </div>
        <div className="relative">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-6 bg-olive-light/60" />
            <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.18em] text-olive-light uppercase">
              {eyebrow}
            </span>
          </div>
          <h2 className="mx-auto mt-4 max-w-2xl font-[family-name:var(--font-heading)] text-[28px] leading-tight font-bold text-white sm:text-[36px]">
            {title}
          </h2>
          {description && (
            <p className="mx-auto mt-4 max-w-lg text-[15.5px] text-white/65">{description}</p>
          )}
          <motion.a
            href={ctaHref}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-olive-light to-olive px-7 py-3.5 font-[family-name:var(--font-heading)] text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)]"
          >
            {ctaLabel}
            <ArrowRight size={16} />
          </motion.a>
        </div>
      </div>
    </Reveal>
  );
}
