export default function GradientField({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  if (tone === "dark") {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
        <div className="animate-blob absolute -top-24 left-[-10%] h-[420px] w-[420px] rounded-full bg-brand-light/25 blur-[110px]" />
        <div
          className="animate-blob absolute right-[-10%] bottom-[-20%] h-[380px] w-[380px] rounded-full bg-gold/20 blur-[110px] [animation-delay:-6s]"
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--gold) 1px, transparent 1px), linear-gradient(to bottom, var(--gold) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>
    );
  }

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-white/80 via-white/30 to-transparent blur-3xl" />
      <div className="animate-blob absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand/15 blur-[100px]" />
      <div
        className="animate-blob absolute top-1/3 right-[6%] h-[320px] w-[320px] rounded-full bg-gold/15 blur-[90px] [animation-delay:-4s]"
      />
      <div
        className="animate-blob absolute -bottom-20 -left-16 h-[380px] w-[300px] rounded-[40%] bg-brand-dark/10 blur-[70px] [animation-delay:-9s]"
      />
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--brand) 1px, transparent 1px), linear-gradient(to bottom, var(--brand) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
