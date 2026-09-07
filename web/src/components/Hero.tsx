"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import HeroVisual from "./HeroVisual";
import InfoBar from "./InfoBar";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-16">
      {/* background decor */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* warm window-light streak, top-left */}
        <div className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-white/80 via-white/30 to-transparent blur-3xl" />
        {/* large olive blobs, top-right / center-right */}
        <div className="absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-olive/20 blur-[100px]" />
        <div className="absolute top-1/3 right-[6%] h-[320px] w-[320px] rounded-full bg-olive-light/25 blur-[90px]" />
        {/* blurred plant silhouette, bottom-left */}
        <div className="absolute -bottom-20 -left-16 h-[380px] w-[300px] rounded-[40%] bg-olive-darker/30 blur-[70px]" />
        {/* blurred silhouette, far right edge */}
        <div className="absolute top-10 -right-24 h-[300px] w-[220px] rounded-[45%] bg-olive-dark/25 blur-[80px]" />
        {/* faint grid lines */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--olive) 1px, transparent 1px), linear-gradient(to bottom, var(--olive) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-4 pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pt-24">
        {/* left column */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="h-px w-6 bg-text-secondary/50" />
            <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.18em] text-text-secondary uppercase">
              Event-Driven · Microservices · Intelligent
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-[family-name:var(--font-heading)] text-[42px] leading-[1.08] font-bold tracking-tight text-text-primary sm:text-[52px] lg:text-[58px]"
          >
            Built for <span className="text-olive">real-world impact,</span>{" "}
            engineered to scale with you.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-[480px] text-[16.5px] leading-relaxed text-text-secondary"
          >
            At Ascending Software, we engineer future-ready technology
            solutions using modern architectures, cloud-native platforms and
            intelligent automation — helping businesses innovate, scale and
            stay ahead in a connected world.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 rounded-full bg-gradient-to-b from-olive-light to-olive-dark px-6 py-3.5 font-[family-name:var(--font-heading)] text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(59,68,31,0.65)]"
            >
              Start a Project
              <ArrowRight size={16} />
            </motion.a>
            <motion.a
              href="/services"
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-3 rounded-full border border-text-primary/15 px-5 py-3.5 font-[family-name:var(--font-heading)] text-[14.5px] font-semibold text-text-primary"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-text-primary/25">
                <Play size={10} strokeWidth={2.4} className="ml-0.5" />
              </span>
              See Our Solutions
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            <span className="h-px w-6 bg-text-secondary/50" />
            <span className="font-[family-name:var(--font-heading)] text-[11px] font-semibold tracking-[0.18em] text-text-secondary uppercase">
              Ideas → Technology → Real-World Impact
            </span>
          </motion.div>
        </motion.div>

        {/* right column */}
        <div className="lg:pl-6">
          <HeroVisual />
        </div>
      </div>

      <div className="mx-auto mt-20 w-full max-w-6xl px-4 lg:mt-28">
        <InfoBar />
      </div>
    </section>
  );
}
