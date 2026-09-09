"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import IconBadge from "./IconBadge";

type SpecCardProps = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  delay?: number;
  className?: string;
  anim?: string;
};

export default function SpecCard({
  icon: Icon,
  title,
  subtitle,
  delay = 0,
  className = "",
  anim = "",
}: SpecCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className={`glass-panel flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_8px_30px_-8px_rgba(32,27,21,0.18)] transition-shadow hover:shadow-[0_14px_36px_-10px_rgba(32,27,21,0.28)] ${className}`}
    >
      <IconBadge size="sm">
        <Icon size={16} strokeWidth={1.8} className={anim} />
      </IconBadge>
      <span className="min-w-0">
        <span className="block text-[13.5px] font-semibold text-ink">{title}</span>
        <span className="block text-[12.5px] leading-snug text-ink-soft">{subtitle}</span>
      </span>
    </motion.div>
  );
}
