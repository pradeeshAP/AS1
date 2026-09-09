import Marquee from "./motion/Marquee";

const VALUES = [
  "Event-Driven Architecture",
  "Cloud-Native Platforms",
  "AI-Powered Automation",
  "Secure by Design",
  "Built to Scale",
  "Enterprise-Grade Reliability",
];

export default function ValueRibbon() {
  return (
    <div className="border-y border-line bg-surface/60 py-4">
      <Marquee>
        {VALUES.map((v) => (
          <span key={v} className="mx-5 flex shrink-0 items-center gap-5">
            <span className="font-[family-name:var(--font-heading)] text-[12.5px] font-semibold tracking-[0.14em] text-ink-soft uppercase">
              {v}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
