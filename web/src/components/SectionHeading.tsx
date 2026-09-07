import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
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
        <span className="h-px w-6 bg-olive/60" />
        <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.18em] text-olive-dark uppercase">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-4 font-[family-name:var(--font-heading)] text-[30px] leading-[1.15] font-bold tracking-tight text-text-primary sm:text-[36px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[16px] leading-relaxed text-text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
