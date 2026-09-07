import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const GROUPS = [
  {
    label: "Cloud & Infrastructure",
    items: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Kafka", "RabbitMQ"],
  },
  {
    label: "Application & Data",
    items: [
      "Python",
      "Java",
      ".NET",
      "Node.js",
      "React",
      "Angular",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "and more…",
    ],
  },
];

export default function TechStack() {
  return (
    <section className="bg-white/50 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4">
        <Reveal>
          <SectionHeading
            eyebrow="Technology Stack"
            title="Modern tooling, chosen for the job — not the hype"
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-12 grid grid-cols-1 gap-10 overflow-hidden rounded-[32px] bg-olive-darker px-8 py-12 sm:grid-cols-2 sm:px-12">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute right-[-10%] bottom-[-20%] h-[300px] w-[300px] rounded-full bg-olive-light/15 blur-[100px]" />
            </div>
            {GROUPS.map((group) => (
              <div key={group.label} className="relative">
                <h5 className="font-[family-name:var(--font-heading)] text-xs font-bold tracking-[0.14em] text-olive-light uppercase">
                  {group.label}
                </h5>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[13.5px] font-medium text-white/90"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-olive-light" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
