import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import StatRow from "@/components/StatRow";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import AnimatedLine from "@/components/motion/AnimatedLine";
import TiltCard from "@/components/motion/TiltCard";
import { CheckCircle2 } from "lucide-react";
import { iconAnim } from "@/components/icons/iconMotion";

export const metadata: Metadata = {
  title: "About — Ascending Software",
  description:
    "Ascending Software is a software & digital solutions studio engineering event-driven, intelligent systems for businesses across industries.",
};

const VALUES = [
  {
    title: "Our Mission",
    body: "Engineer reliable, intelligent software that removes friction from how businesses operate — and helps them scale with confidence.",
  },
  {
    title: "Our Vision",
    body: "To be the long-term technology partner behind the systems that quietly keep ambitious businesses running.",
  },
  {
    title: "How We Work",
    body: "Agile, transparent delivery with direct access to the engineers building your system — no black boxes, no hand-offs.",
  },
  {
    title: "Who We Serve",
    body: "From healthcare and fintech to manufacturing and NGOs — teams that need software built around how they actually operate.",
  },
];

const CHECKLIST = [
  "Deep technical expertise",
  "End-to-end capabilities",
  "Scalable & future-ready solutions",
  "Customer-focused approach",
  "Agile & transparent delivery",
  "Long-term partnership",
];

const PROCESS = [
  { title: "Discover", body: "We map your current systems, constraints and goals before proposing anything." },
  { title: "Design", body: "Architecture and UX decisions are made together, so the system is usable and scalable." },
  { title: "Develop", body: "Agile sprints with visible progress — you see working software early and often." },
  { title: "Deploy", body: "CI/CD pipelines and cloud-native infrastructure make releases routine, not risky." },
  { title: "Support", body: "Ongoing monitoring, iteration and a long-term partnership — not a hand-off and goodbye." },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="About Ascending Software"
          title="Crafting tomorrow's intelligent software, today."
          description="We're a software & digital solutions studio that has spent over a decade helping businesses turn operational friction into systems that just work."
        />

        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="flex items-center gap-3">
                <AnimatedLine className="h-px w-6 bg-brand/60" />
                <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.18em] text-brand-dark uppercase">
                  Our Story
                </span>
              </div>
              <h2 className="font-display mt-4 text-[26px] leading-tight font-medium text-ink sm:text-[30px]">
                Started as a website studio. Grown into a full engineering
                partner.
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed text-ink-soft">
                Ascending Software has been providing complete brand and
                technology solutions across industries since day one. What
                began with responsive, brand-first websites has grown into a
                full-stack engineering practice — spanning cloud
                architecture, data platforms, and intelligent automation.
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">
                We&apos;re an innovative, enthusiastic team that treats every
                engagement as a long-term partnership, not a one-off project.
                Whether you&apos;re a startup shipping your first product or an
                enterprise modernizing a decade of legacy systems, we build
                for what your business becomes next — not just what it is
                today.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {VALUES.map((v, i) => (
                <TiltCard
                  key={v.title}
                  max={6}
                  innerClassName="rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset]"
                >
                  <span className="font-display text-2xl text-gradient-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-2 font-[family-name:var(--font-heading)] text-[15px] font-bold text-brand-dark">
                    {v.title}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{v.body}</p>
                </TiltCard>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="bg-bg-alt py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-4">
            <Reveal>
              <SectionHeading
                eyebrow="Why Choose Us"
                title="Excellence in every solution, backed by numbers"
                description="Deep technical expertise and end-to-end capability — measured in delivery, not slide decks."
                align="center"
                className="mx-auto"
              />
            </Reveal>

            <Reveal delay={0.1}>
              <StatRow className="mt-12" />
            </Reveal>

            <Reveal delay={0.15} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CHECKLIST.map((p) => (
                <div
                  key={p}
                  className="group flex items-center gap-3.5 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand/25"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-light to-brand-dark text-white">
                    <CheckCircle2 size={15} strokeWidth={2.2} className={iconAnim.pop} />
                  </span>
                  <span className="text-[14.5px] font-semibold text-ink">{p}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-28">
          <Reveal>
            <SectionHeading eyebrow="Our Process" title="How an engagement actually runs" align="center" className="mx-auto" />
          </Reveal>

          <div className="relative mt-16">
            <div className="absolute top-[26px] right-0 left-0 hidden lg:block">
              <AnimatedLine className="h-px w-full bg-line" />
            </div>
            <div className="grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-3 lg:grid-cols-5">
              {PROCESS.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.08}>
                  <div className="relative">
                    <span className="font-display relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-line bg-surface text-sm font-medium text-brand shadow-[0_10px_24px_-14px_rgba(32,27,21,0.4)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h4 className="mt-4 font-[family-name:var(--font-heading)] text-[15px] font-bold text-ink">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <div className="pb-24">
          <CtaBanner
            eyebrow="Let's Work Together"
            title="Ready to build the system your business actually needs?"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
