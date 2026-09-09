"use client";

import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import GradientField from "./motion/GradientField";
import TextReveal from "./motion/TextReveal";
import AnimatedLine from "./motion/AnimatedLine";
import Magnetic from "./motion/Magnetic";
import Spotlight from "./motion/Spotlight";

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
      <Spotlight className="overflow-hidden rounded-[32px] bg-gradient-to-br from-brand-dark to-brand-darker px-8 py-16 text-center sm:py-20">
        <GradientField tone="dark" />
        <div className="relative">
          <div className="flex items-center justify-center gap-3">
            <AnimatedLine className="h-px w-6 bg-gold-light/60" />
            <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.18em] text-gold-light uppercase">
              {eyebrow}
            </span>
          </div>
          <TextReveal
            as="h2"
            text={title}
            className="font-display mx-auto mt-4 max-w-2xl text-[28px] leading-tight font-medium text-white sm:text-[36px]"
            stagger={0.035}
          />
          {description && (
            <p className="mx-auto mt-4 max-w-lg text-[15.5px] text-white/65">{description}</p>
          )}
          <Magnetic className="mt-8">
            <a
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-gold-light to-gold px-7 py-3.5 font-[family-name:var(--font-heading)] text-[14.5px] font-semibold text-brand-darker shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)]"
            >
              {ctaLabel}
              <ArrowRight size={16} />
            </a>
          </Magnetic>
        </div>
      </Spotlight>
    </Reveal>
  );
}
