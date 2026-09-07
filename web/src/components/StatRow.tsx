import Counter from "./Counter";

const STATS = [
  { value: 12, suffix: "+", label: "Years of Engineering Craft" },
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 9, suffix: "", label: "Industries Served" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export default function StatRow({ className = "" }: { className?: string }) {
  return (
    <div
      className={`glass-panel grid grid-cols-2 rounded-3xl shadow-[0_20px_60px_-24px_rgba(46,53,24,0.22)] sm:grid-cols-4 ${className}`}
    >
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className={`border-black/8 px-6 py-7 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b sm:border-b-0" : ""} ${i !== STATS.length - 1 ? "sm:border-r" : "sm:border-r-0"}`}
        >
          <b className="font-[family-name:var(--font-heading)] text-[28px] font-bold text-text-primary sm:text-[32px]">
            <Counter target={s.value} suffix={s.suffix} />
          </b>
          <span className="mt-1.5 block text-[13px] text-text-secondary">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
