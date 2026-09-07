"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const POINTS = [
  "Deep technical expertise",
  "End-to-end capabilities",
  "Scalable & future-ready solutions",
  "Customer-focused approach",
  "Agile & transparent delivery",
  "Long-term partnership",
];

export default function WhyChooseUs() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Excellence in every solution we ship"
            description="We deliver innovative, reliable software solutions tailored to your business needs — ensuring efficiency, growth and seamless user experiences. Our expert team combines cutting-edge technology with dedicated support, guaranteeing timely delivery, quality and long-term client satisfaction."
          />
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-olive-light to-olive-dark px-6 py-3.5 font-[family-name:var(--font-heading)] text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(59,68,31,0.65)]"
          >
            Let&apos;s Talk Today
            <ArrowRight size={16} />
          </motion.a>
        </Reveal>

        <Reveal delay={0.1} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -3 }}
              className="flex items-start gap-3.5 rounded-2xl border border-black/6 bg-white p-5 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-olive-light to-olive-dark text-white">
                <CheckCircle2 size={15} strokeWidth={2.2} />
              </span>
              <span className="pt-1 text-[14.5px] font-semibold text-text-primary">{p}</span>
            </motion.div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
