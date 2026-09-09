"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import HeroVisual from "./HeroVisual";
import InfoBar from "./InfoBar";
import GradientField from "./motion/GradientField";
import TextReveal from "./motion/TextReveal";
import Magnetic from "./motion/Magnetic";
import { iconAnim } from "./icons/iconMotion";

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
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden pt-10 pb-16">
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <GradientField />
      </motion.div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-4 pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pt-24">
        {/* left column */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="h-px w-6 bg-ink-soft/50" />
            <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.18em] text-ink-soft uppercase">
              Event-Driven · Microservices · Intelligent
            </span>
          </motion.div>

          <motion.div variants={item} className="mt-6">
            <TextReveal
              as="h1"
              blur
              className="font-display text-[42px] leading-[1.08] font-medium tracking-tight text-ink sm:text-[52px] lg:text-[58px]"
              segments={[
                { text: "Built for" },
                { text: "real-world impact,", className: "text-gradient-live italic" },
                { text: "engineered to scale with you." },
              ]}
              stagger={0.05}
              delay={0.15}
            />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-[480px] text-[16.5px] leading-relaxed text-ink-soft"
          >
            At Ascending Software, we engineer future-ready technology
            solutions using modern architectures, cloud-native platforms and
            intelligent automation — helping businesses innovate, scale and
            stay ahead in a connected world.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="/contact"
                className="flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-light to-brand-dark px-6 py-3.5 font-[family-name:var(--font-heading)] text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(32,27,21,0.65)]"
              >
                Start a Project
                <ArrowRight size={16} />
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href="/services"
                className="group flex items-center gap-3 rounded-full border border-ink/15 px-5 py-3.5 font-[family-name:var(--font-heading)] text-[14.5px] font-semibold text-ink"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/25">
                  <Play size={10} strokeWidth={2.4} className={`ml-0.5 ${iconAnim.pop}`} />
                </span>
                See Our Solutions
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            <span className="h-px w-6 bg-ink-soft/50" />
            <span className="font-[family-name:var(--font-heading)] text-[11px] font-semibold tracking-[0.18em] text-ink-soft uppercase">
              Ideas → Technology → Real-World Impact
            </span>
          </motion.div>
        </motion.div>

        {/* right column */}
        <motion.div style={{ y: visualY }} className="lg:pl-6">
          <HeroVisual />
        </motion.div>
      </div>

      <div className="mx-auto mt-20 w-full max-w-6xl px-4 lg:mt-28">
        <InfoBar />
      </div>
    </section>
  );
}
