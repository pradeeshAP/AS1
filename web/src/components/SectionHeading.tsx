import type { ReactNode } from "react";
import TextReveal from "./motion/TextReveal";
import AnimatedLine from "./motion/AnimatedLine";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      <div
        className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}
      >
        <AnimatedLine className="h-px w-6 bg-brand/60" />
        <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.18em] text-brand-dark uppercase">
          {eyebrow}
        </span>
      </div>
      <TextReveal
        as="h2"
        text={title}
        className="font-display mt-4 text-[30px] leading-[1.15] font-medium tracking-tight text-ink sm:text-[36px]"
        stagger={0.035}
      />
      {description && (
        <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">{description}</p>
      )}
    </div>
  );
}
