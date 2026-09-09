"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  Landmark,
  ShoppingBag,
  Truck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactElement } from "react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import IconBadge from "../IconBadge";
import HandshakeIcon from "../icons/HandshakeIcon";
import HeartPulseIcon from "../icons/HeartPulseIcon";
import AnimatedLine from "../motion/AnimatedLine";
import { iconAnim } from "../icons/iconMotion";

type CustomIcon = (props: { size?: number; strokeWidth?: number; className?: string }) => ReactElement;

const INDUSTRIES: { icon: LucideIcon | CustomIcon; label: string; anim: string }[] = [
  { icon: HeartPulseIcon, label: "Healthcare", anim: "" },
  { icon: Landmark, label: "Finance & FinTech", anim: iconAnim.glow },
  { icon: GraduationCap, label: "Education & EdTech", anim: iconAnim.ring },
  { icon: ShoppingBag, label: "Retail & E-commerce", anim: iconAnim.swing },
  { icon: Factory, label: "Manufacturing", anim: iconAnim.bounce },
  { icon: Truck, label: "Logistics & Supply Chain", anim: iconAnim.drive },
  { icon: Building2, label: "Real Estate", anim: iconAnim.glow },
  { icon: HandshakeIcon, label: "Non-profit / NGO", anim: "" },
  { icon: Briefcase, label: "Enterprise Solutions", anim: iconAnim.squish },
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
          <div className="relative flex flex-col">
            <div className="pointer-events-none absolute top-2 bottom-2 left-[34px] w-px sm:left-[38px]">
              <AnimatedLine vertical className="h-full w-px bg-line" />
            </div>

            {INDUSTRIES.map(({ icon: Icon, label, anim }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ x: 8 }}
                className={`group relative flex items-center gap-5 overflow-hidden border-line py-5 ${
                  i === 0 ? "border-t border-b" : "border-b"
                }`}
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 -left-4 w-1 origin-top scale-y-0 bg-gradient-to-b from-brand to-gold transition-transform duration-300 group-hover:scale-y-100"
                />
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-0 bg-gradient-to-r from-brand/[0.06] to-transparent transition-[width] duration-500 ease-out group-hover:w-full"
                />

                <motion.span
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 320, damping: 14 }}
                  className="relative z-10 w-6 shrink-0 font-[family-name:var(--font-heading)] text-xs font-bold text-ink-soft/50 transition-colors duration-300 group-hover:text-brand"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>

                <span className="relative z-10">
                  <IconBadge variant="tint">
                    <Icon size={19} strokeWidth={1.7} className={anim} />
                  </IconBadge>
                </span>

                <span className="relative z-10 flex-1 font-[family-name:var(--font-heading)] text-[16px] font-semibold text-ink transition-colors group-hover:text-brand-dark">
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
