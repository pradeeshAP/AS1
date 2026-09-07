import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import TechStack from "@/components/TechStack";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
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
                  className={`grid grid-cols-1 gap-8 border-black/8 py-12 lg:grid-cols-[80px_1fr_1fr] lg:gap-10 ${
                    i === 0 ? "border-t border-b" : "border-b"
                  }`}
                >
                  <span className="font-[family-name:var(--font-heading)] text-sm font-bold text-olive">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-olive-light to-olive-dark text-white shadow-[0_12px_24px_-8px_rgba(59,68,31,0.6)]">
                      <s.icon size={26} strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 font-[family-name:var(--font-heading)] text-[22px] font-bold text-text-primary">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-text-secondary">
                      {s.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap content-start gap-2.5 lg:justify-end">
                    {s.bullets.map((b) => (
                      <span
                        key={b}
                        className="h-fit rounded-full border border-black/8 bg-olive/8 px-4 py-2 text-[13px] font-semibold text-olive-dark"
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
