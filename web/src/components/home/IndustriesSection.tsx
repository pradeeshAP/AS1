"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Truck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const INDUSTRIES: { icon: LucideIcon; label: string }[] = [
  { icon: HeartPulse, label: "Healthcare" },
  { icon: Landmark, label: "Finance & FinTech" },
  { icon: GraduationCap, label: "Education & EdTech" },
  { icon: ShoppingBag, label: "Retail & E-commerce" },
  { icon: Factory, label: "Manufacturing" },
  { icon: Truck, label: "Logistics & Supply Chain" },
  { icon: Building2, label: "Real Estate" },
  { icon: HeartHandshake, label: "Non-profit / NGO" },
  { icon: Briefcase, label: "Enterprise Solutions" },
];

export default function IndustriesSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Domain expertise across sectors that move the economy"
            description="We partner with organizations across industries to design software that fits how they actually operate — not the other way around."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col">
            {INDUSTRIES.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                whileHover={{ x: 6 }}
                className={`group flex items-center gap-5 border-black/8 py-5 ${
                  i === 0 ? "border-t border-b" : "border-b"
                }`}
              >
                <span className="w-6 shrink-0 font-[family-name:var(--font-heading)] text-xs font-bold text-text-secondary/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-olive/10 text-olive-dark transition-colors group-hover:bg-olive group-hover:text-white">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <span className="flex-1 font-[family-name:var(--font-heading)] text-[16px] font-semibold text-text-primary">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
