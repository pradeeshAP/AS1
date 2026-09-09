"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers, Shield, Users, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import IconBadge from "./IconBadge";
import Magnetic from "./motion/Magnetic";
import Spotlight from "./motion/Spotlight";
import AnimatedLine from "./motion/AnimatedLine";
import { iconAnim } from "./icons/iconMotion";

type InfoItem = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  anim: string;
};

const ITEMS: InfoItem[] = [
  { icon: Users, title: "Trusted by", subtitle: "Innovative Businesses", anim: iconAnim.bounce },
  { icon: Layers, title: "Modern", subtitle: "Technology Stack", anim: iconAnim.pop },
  { icon: Zap, title: "Faster", subtitle: "Time to Value", anim: iconAnim.flicker },
  { icon: Shield, title: "Secure & Scalable", subtitle: "by Design", anim: iconAnim.glow },
];

export default function InfoBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
    >
      <Spotlight
        size={340}
        color="74, 66, 53"
        className="glass-panel flex w-full flex-col gap-6 rounded-3xl px-6 py-6 shadow-[0_20px_60px_-20px_rgba(32,27,21,0.25)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8"
      >
        <div className="grid grid-cols-2 gap-y-2 sm:flex sm:flex-1 sm:items-stretch sm:gap-0">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
              whileHover={{ y: -3 }}
              className="group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 sm:flex-1 sm:justify-center sm:px-4"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 scale-95 rounded-2xl bg-brand/[0.05] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
              />
              {i !== 0 && (
                <span className="absolute top-1/2 -left-px hidden h-8 w-px -translate-y-1/2 bg-line sm:block" />
              )}
              <IconBadge size="sm">
                <item.icon size={16} strokeWidth={1.8} className={item.anim} />
              </IconBadge>
              <span className="relative leading-tight">
                <span className="block text-[13.5px] font-semibold text-ink">{item.title}</span>
                <span className="block text-[12.5px] text-ink-soft">{item.subtitle}</span>
              </span>
              <span
                aria-hidden
                className="absolute bottom-0 left-3 h-[1.5px] w-0 bg-gradient-to-r from-brand to-gold transition-all duration-300 group-hover:w-[calc(100%-1.5rem)]"
              />
            </motion.div>
          ))}
        </div>

        <div className="relative border-t border-line pt-5 sm:border-t-0 sm:pt-0 sm:pl-2">
          <AnimatedLine vertical className="absolute top-0 bottom-0 left-0 hidden w-px bg-line sm:block" />
          <Magnetic strength={0.2} className="sm:pl-6">
            <a href="/contact" className="group flex items-center gap-3">
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-brand-light to-brand-dark text-white shadow-[0_10px_24px_-8px_rgba(32,27,21,0.6)]">
                <span className="absolute inset-0 rounded-full bg-gold/40 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
                <ArrowRight
                  size={18}
                  className="relative transition-transform duration-300 group-hover:-rotate-45"
                />
              </span>
              <span className="leading-tight">
                <span className="block text-[13.5px] font-semibold text-ink">Let&apos;s Build</span>
                <span className="block text-[12.5px] text-ink-soft">What&apos;s Next Together</span>
              </span>
            </a>
          </Magnetic>
        </div>
      </Spotlight>
    </motion.div>
  );
}
