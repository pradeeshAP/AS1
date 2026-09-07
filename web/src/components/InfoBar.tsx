"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers, Shield, Users, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type InfoItem = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
};

const ITEMS: InfoItem[] = [
  { icon: Users, title: "Trusted by", subtitle: "Innovative Businesses" },
  { icon: Layers, title: "Modern", subtitle: "Technology Stack" },
  { icon: Zap, title: "Faster", subtitle: "Time to Value" },
  { icon: Shield, title: "Secure & Scalable", subtitle: "by Design" },
];

export default function InfoBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      className="glass-panel mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-3xl px-6 py-6 shadow-[0_20px_60px_-20px_rgba(46,53,24,0.25)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8"
    >
      <div className="grid grid-cols-2 gap-y-5 sm:flex sm:flex-1 sm:items-center sm:gap-0">
        {ITEMS.map((item, i) => (
          <div
            key={item.title}
            className={`flex items-center gap-3 sm:flex-1 sm:justify-center sm:border-r sm:border-black/10 sm:px-4 ${
              i === ITEMS.length - 1 ? "sm:border-r-0" : ""
            }`}
          >
            <item.icon size={20} strokeWidth={1.8} className="shrink-0 text-olive-dark" />
            <span className="leading-tight">
              <span className="block text-[13.5px] font-semibold text-text-primary">
                {item.title}
              </span>
              <span className="block text-[12.5px] text-text-secondary">
                {item.subtitle}
              </span>
            </span>
          </div>
        ))}
      </div>

      <motion.a
        href="/contact"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center gap-3 border-t border-black/10 pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-olive-light to-olive-dark text-white shadow-[0_10px_24px_-8px_rgba(59,68,31,0.6)]">
          <ArrowRight size={18} />
        </span>
        <span className="leading-tight">
          <span className="block text-[13.5px] font-semibold text-text-primary">
            Let&apos;s Build
          </span>
          <span className="block text-[12.5px] text-text-secondary">
            What&apos;s Next Together
          </span>
        </span>
      </motion.a>
    </motion.div>
  );
}
