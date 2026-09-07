"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Cloud, Database, Settings, Shield } from "lucide-react";
import SpecCard from "./SpecCard";

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="relative aspect-square">
        {/* orbit rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[6%] rounded-full border border-olive/25"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 95, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[15%] rounded-full border border-olive/15"
        />

        {/* soft radial glow */}
        <div className="absolute inset-[12%] rounded-full bg-olive/25 blur-3xl" />

        {/* hero 3d object */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
          transition={{
            opacity: { duration: 0.7 },
            scale: { duration: 0.7 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Image
            src="/hero-3d-object.png"
            alt="Ascending Software platform — layered cloud, data and security stack"
            width={768}
            height={512}
            priority
            className="h-auto w-[80%] drop-shadow-[0_30px_60px_rgba(46,53,24,0.35)]"
          />
        </motion.div>
      </div>

      {/* spec cards: 2x2 grid on mobile, absolute-positioned floating cards on lg+ */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:contents">
        <SpecCard
          icon={Cloud}
          title="Cloud"
          subtitle="Scalable Infrastructure"
          delay={0.1}
          className="lg:absolute lg:top-[6%] lg:-left-[16%] lg:w-56"
        />
        <SpecCard
          icon={Database}
          title="Data & Analytics"
          subtitle="Actionable Intelligence"
          delay={0.2}
          className="lg:absolute lg:top-[18%] lg:-right-[18%] lg:w-56"
        />
        <SpecCard
          icon={Settings}
          title="AI Automation"
          subtitle="Smarter Operations"
          delay={0.3}
          className="lg:absolute lg:bottom-[20%] lg:-left-[12%] lg:w-56"
        />
        <SpecCard
          icon={Shield}
          title="Security"
          subtitle="Built for What's Next"
          delay={0.4}
          className="lg:absolute lg:bottom-[8%] lg:-right-[10%] lg:w-56"
        />
      </div>
    </div>
  );
}
