"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import { SOLUTIONS } from "@/lib/solutions";

export default function SolutionsSection() {
  return (
    <section className="bg-white/50 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-4">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our Solutions"
            title="One partner, eight ways to build your systems"
          />
          <p className="max-w-sm text-[15px] text-text-secondary">
            From event-driven architecture to intelligent automation — here&apos;s
            the full range of what Ascending Software designs, builds and
            maintains.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="relative rounded-3xl border border-black/6 bg-white p-6 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset] transition-shadow hover:shadow-[0_20px_50px_-20px_rgba(46,53,24,0.3)]"
            >
              <span className="absolute top-5 right-5 font-[family-name:var(--font-heading)] text-xs font-bold text-black/10">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-olive-light to-olive-dark text-white shadow-[0_10px_20px_-8px_rgba(59,68,31,0.6)]">
                <s.icon size={22} strokeWidth={1.8} />
              </span>
              <h4 className="mt-5 font-[family-name:var(--font-heading)] text-[16.5px] font-bold leading-snug text-text-primary">
                {s.title}
              </h4>
              <ul className="mt-3.5 flex flex-col gap-2">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="relative pl-3.5 text-[13.3px] text-text-secondary before:absolute before:top-[9px] before:left-0 before:h-[1.5px] before:w-2 before:bg-olive"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
