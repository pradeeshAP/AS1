"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Cloud, Database, ScanEye, ShieldCheck } from "lucide-react";
import type { MouseEvent } from "react";
import SpecCard from "./SpecCard";
import { iconAnim } from "./icons/iconMotion";

export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spx = useSpring(px, { stiffness: 60, damping: 18 });
  const spy = useSpring(py, { stiffness: 60, damping: 18 });
  const rotateX = useTransform(spy, [0, 1], [16, -16]);
  const rotateY = useTransform(spx, [0, 1], [-16, 16]);

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative aspect-square"
        style={{ perspective: 1400 }}
      >
        {/* orbit rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[6%] rounded-full border border-brand/25"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 95, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[15%] rounded-full border border-gold/30"
        />

        {/* soft radial glow */}
        <div className="absolute inset-[12%] rounded-full bg-brand/20 blur-3xl" />

        {/* mouse-parallax 3D layer stack — the flagship "hero object" */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
            transition={{
              opacity: { duration: 0.7 },
              scale: { duration: 0.7 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative h-[58%] w-[58%]"
          >
            {/* back glass pane */}
            <div
              className="absolute inset-0 rounded-[26%] border border-white/60 bg-gradient-to-br from-white/70 to-brand/10 shadow-[0_40px_80px_-30px_rgba(32,27,21,0.4)] backdrop-blur-sm"
              style={{ transform: "translateZ(-46px) scale(0.92)" }}
            />
            {/* mid glass pane */}
            <div
              className="absolute inset-0 rounded-[26%] border border-white/70 bg-gradient-to-br from-white/85 to-gold/15 shadow-[0_30px_60px_-24px_rgba(32,27,21,0.35)] backdrop-blur-sm"
              style={{ transform: "translateZ(-4px) scale(0.98)" }}
            />
            {/* core brand block */}
            <div
              className="absolute inset-[9%] flex flex-col items-center justify-center gap-3 rounded-[22%] border border-white/10 bg-gradient-to-br from-brand-light to-brand-darker text-white shadow-[0_24px_50px_-16px_rgba(32,27,21,0.6)]"
              style={{ transform: "translateZ(44px)" }}
            >
              <motion.span
                animate={{ rotate: [0, 6, 0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ScanEye size={30} strokeWidth={1.4} className="text-gold-light" />
              </motion.span>
              <span className="font-[family-name:var(--font-heading)] text-[10px] font-semibold tracking-[0.24em] text-white/70 uppercase">
                Build · Deploy · Scale
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* spec cards: 2x2 grid on mobile, absolute-positioned floating cards on lg+ */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:contents">
        <SpecCard
          icon={Cloud}
          title="Cloud"
          subtitle="Scalable Infrastructure"
          delay={0.1}
          anim={iconAnim.float}
          className="lg:absolute lg:top-[6%] lg:-left-[16%] lg:w-56"
        />
        <SpecCard
          icon={Database}
          title="Data & Analytics"
          subtitle="Actionable Intelligence"
          delay={0.2}
          anim={iconAnim.bounce}
          className="lg:absolute lg:top-[18%] lg:-right-[18%] lg:w-56"
        />
        <SpecCard
          icon={ScanEye}
          title="AI Automation"
          subtitle="Smarter Operations"
          delay={0.3}
          anim={iconAnim.spin}
          className="lg:absolute lg:bottom-[20%] lg:-left-[12%] lg:w-56"
        />
        <SpecCard
          icon={ShieldCheck}
          title="Security"
          subtitle="Built for What's Next"
          delay={0.4}
          anim={iconAnim.glow}
          className="lg:absolute lg:bottom-[8%] lg:-right-[10%] lg:w-56"
        />
      </div>
    </div>
  );
}
