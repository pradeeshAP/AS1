import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import TechStack from "@/components/TechStack";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import IconBadge from "@/components/IconBadge";
import CircuitMotif from "@/components/motion/CircuitMotif";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Services — Ascending Software",
  description:
    "Explore Ascending Software's full range of solutions — microservices, cloud & DevOps, AI automation, data & analytics, API integration, digital platforms, security and legacy modernization.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Our Solutions"
          title="One partner, eight ways to build the systems your business runs on."
          description="From your first customer-facing website to the event-driven platforms that run your operations — here is the full range of what Ascending Software designs, builds and maintains."
        />

        <section className="mx-auto w-full max-w-6xl px-4 pb-8">
          <div className="flex flex-col">
            {SOLUTIONS.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 0.05}>
                <div
                  className={`relative grid grid-cols-1 gap-8 overflow-hidden border-line py-12 lg:grid-cols-[80px_1fr_1fr] lg:gap-10 ${
                    i === 0 ? "border-t border-b" : "border-b"
                  }`}
                >
                  <CircuitMotif
                    seed={i}
                    className="pointer-events-none absolute top-1/2 right-0 hidden h-20 w-32 -translate-y-1/2 opacity-60 lg:block"
                  />
                  <span className="font-display relative text-sm font-medium text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative">
                    <IconBadge variant="solid" size="lg">
                      <s.icon size={25} strokeWidth={1.7} className={s.anim} />
                    </IconBadge>
                    <h3 className="font-display mt-5 text-[22px] font-medium text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft">
                      {s.description}
                    </p>
                  </div>
                  <div className="relative flex flex-wrap content-start gap-2.5 lg:justify-end">
                    {s.bullets.map((b) => (
                      <span
                        key={b}
                        className="h-fit rounded-full border border-line bg-brand/8 px-4 py-2 text-[13px] font-semibold text-brand-dark"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <TechStack />

        <div className="py-10 sm:py-14">
          <CtaBanner
            eyebrow="Not Sure Where To Start?"
            title="Tell us about your systems — we'll tell you what to build first."
            ctaLabel="Talk To Our Team"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
