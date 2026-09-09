"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function IconBadge({
  children,
  size = "md",
  variant = "tint",
  className = "",
}: {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "tint" | "solid";
  className?: string;
}) {
  const dims = { sm: "h-9 w-9", md: "h-11 w-11", lg: "h-14 w-14" }[size];

  return (
    <motion.span
      whileHover={{ scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 12 }}
      className={`group flex shrink-0 items-center justify-center rounded-xl sm:rounded-2xl ${dims} ${
        variant === "solid"
          ? "bg-gradient-to-br from-brand-light to-brand-dark text-white shadow-[0_10px_20px_-8px_rgba(32,27,21,0.5)]"
          : "bg-brand/10 text-brand-dark"
      } ${className}`}
    >
      {children}
    </motion.span>
  );
}
