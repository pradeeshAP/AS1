import type { ReactNode } from "react";
import GradientField from "./motion/GradientField";
import TextReveal from "./motion/TextReveal";
import AnimatedLine from "./motion/AnimatedLine";

export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-10">
      <GradientField />
      <div className="mx-auto w-full max-w-6xl px-4 pt-20">
        <div className="flex items-center gap-3">
          <AnimatedLine className="h-px w-6 bg-brand/60" />
          <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.18em] text-brand-dark uppercase">
            {eyebrow}
          </span>
        </div>
        <TextReveal
          as="h1"
          text={title}
          className="font-display mt-5 max-w-2xl text-[36px] leading-[1.1] font-medium tracking-tight text-ink sm:text-[46px]"
          stagger={0.04}
        />
        {description && (
          <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink-soft">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
