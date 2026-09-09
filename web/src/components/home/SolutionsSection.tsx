"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import TiltCard from "../motion/TiltCard";
import CircuitMotif from "../motion/CircuitMotif";
import IconBadge from "../IconBadge";
import { SOLUTIONS } from "@/lib/solutions";

export default function SolutionsSection() {
  return (
    <section className="bg-bg-alt py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-4">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our Solutions"
            title="One partner, eight ways to build your systems"
          />
          <p className="max-w-sm text-[15px] text-ink-soft">
            From event-driven architecture to intelligent automation — here&apos;s
            the full range of what Ascending Software designs, builds and
            maintains.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
            >
              <TiltCard
                max={7}
                className="h-full"
                innerClassName="rounded-3xl border border-line bg-surface p-6 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset] transition-shadow hover:shadow-[0_24px_55px_-22px_rgba(32,27,21,0.32)]"
              >
                <CircuitMotif
                  seed={i}
                  className="pointer-events-none absolute right-0 bottom-0 h-16 w-24 opacity-70"
                />
                <span className="absolute top-5 right-5 font-[family-name:var(--font-heading)] text-xs font-bold text-ink/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <IconBadge variant="solid" size="lg">
                  <s.icon size={25} strokeWidth={1.7} className={s.anim} />
                </IconBadge>
                <h4 className="font-display mt-5 text-[16.5px] leading-snug font-medium text-ink">
                  {s.title}
                </h4>
                <ul className="mt-3.5 flex flex-col gap-2">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="relative pl-3.5 text-[13.3px] text-ink-soft before:absolute before:top-[9px] before:left-0 before:h-[1.5px] before:w-2 before:bg-brand"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
