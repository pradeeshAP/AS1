"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const PROJECTS = [
  { tag: "Website", title: "Throne Recliners" },
  { tag: "Website", title: "Vidharth Infra" },
  { tag: "Platform", title: "E-Network" },
  { tag: "Website", title: "Elshadai Exports" },
];

export default function WorkSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-28">
      <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="Selected Work" title="A glimpse of what we've shipped" />
        <p className="max-w-sm text-[15px] text-text-secondary">
          A small sample of client engagements across industries — from
          brand-first websites to operational platforms.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-3xl border border-black/6 bg-gradient-to-br from-olive/10 to-white p-6"
          >
            <div className="pointer-events-none absolute -right-8 -bottom-8 h-28 w-28 rounded-full bg-olive/15 blur-xl transition-transform group-hover:scale-125" />
            <span className="relative font-[family-name:var(--font-heading)] text-[11px] font-bold tracking-[0.12em] text-olive-dark uppercase">
              {p.tag}
            </span>
            <div className="relative">
              <h4 className="font-[family-name:var(--font-heading)] text-[18px] font-bold text-text-primary">
                {p.title}
              </h4>
              <span className="mt-3 flex items-center gap-2 text-[13px] font-semibold text-text-secondary transition-colors group-hover:text-olive-dark">
                Explore
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
