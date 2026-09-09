import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import GradientField from "./motion/GradientField";
import Marquee from "./motion/Marquee";
import Spotlight from "./motion/Spotlight";

const ROW_1 = ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Kafka", "RabbitMQ"];
const ROW_2 = [
  "Python",
  "Java",
  ".NET",
  "Node.js",
  "React",
  "Angular",
  "PostgreSQL",
  "MongoDB",
  "Redis",
];

function Chip({ label }: { label: string }) {
  return (
    <span className="mr-3 flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[13.5px] font-medium text-white/90">
      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
      {label}
    </span>
  );
}

export default function TechStack() {
  return (
    <section className="bg-bg-alt py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4">
        <Reveal>
          <SectionHeading
            eyebrow="Technology Stack"
            title="Modern tooling, chosen for the job — not the hype"
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <Spotlight className="mt-12 overflow-hidden rounded-[32px] bg-brand-darker py-12">
            <GradientField tone="dark" />
            <div className="relative flex flex-col gap-5">
              <Marquee>
                {ROW_1.map((item) => (
                  <Chip key={item} label={item} />
                ))}
              </Marquee>
              <Marquee reverse speed="slow">
                {ROW_2.map((item) => (
                  <Chip key={item} label={item} />
                ))}
              </Marquee>
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-brand-darker to-transparent sm:w-28" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-brand-darker to-transparent sm:w-28" />
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}
