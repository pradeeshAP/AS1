"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import type { ReactNode, MouseEvent, ElementType } from "react";

export default function Spotlight({
  children,
  className = "",
  size = 420,
  color = "216, 181, 122",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  size?: number;
  color?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, rgba(${color}, 0.16), transparent 70%)`;

  function handleMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  }

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className={`relative ${className}`}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-500"
        style={{ background, opacity: active ? 1 : 0 }}
      />
      {children}
    </Tag>
  );
}
