import type { ReactNode } from "react";

export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-olive/20 blur-[100px]" />
        <div className="absolute top-10 -left-24 h-[280px] w-[280px] rounded-full bg-olive-light/20 blur-[90px]" />
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 pt-20">
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-olive/60" />
          <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.18em] text-olive-dark uppercase">
            {eyebrow}
          </span>
        </div>
        <h1 className="mt-5 max-w-2xl font-[family-name:var(--font-heading)] text-[36px] leading-[1.1] font-bold tracking-tight text-text-primary sm:text-[46px]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-text-secondary">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
