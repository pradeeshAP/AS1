"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import TiltCard from "../motion/TiltCard";
import ProjectCover from "../motion/ProjectCover";

const PROJECTS = [
  { tag: "Website", title: "Throne Recliners" },
  { tag: "Website", title: "Vidharth Infra" },
  { tag: "Platform", title: "E-Network" },
  { tag: "Website", title: "Elshadai Exports" },
];

function ProjectCard({ project, index }: { project: (typeof PROJECTS)[number]; index: number }) {
  return (
    <TiltCard
      max={9}
      glare={false}
      className="h-full"
      innerClassName="group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-3xl p-6"
    >
      <ProjectCover seed={index} label={project.title} />
      <span className="relative font-[family-name:var(--font-heading)] text-[11px] font-bold tracking-[0.12em] text-white/80 uppercase">
        {project.tag}
      </span>
      <div className="relative">
        <h4 className="font-display text-[19px] font-medium text-white">{project.title}</h4>
        <span className="mt-3 flex items-center gap-2 text-[13px] font-semibold text-white/75 transition-colors group-hover:text-white">
          Explore
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </TiltCard>
  );
}

export default function WorkSection() {
  const [pinned, setPinned] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      const track = trackRef.current;
      const viewport = track?.parentElement;
      if (!track || !viewport) return;
      setOverflow(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pinned]);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -overflow]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-28">
      <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="Selected Work" title="A glimpse of what we've shipped" />
        <p className="max-w-sm text-[15px] text-ink-soft">
          A small sample of client engagements across industries — from
          brand-first websites to operational platforms.
        </p>
      </Reveal>

      {/* scrollRef always wraps real DOM so useScroll's target is attached
          from the first render, whichever branch below is active */}
      <div ref={scrollRef} className={pinned ? "relative mt-12 h-[220vh]" : ""}>
        {pinned ? (
          <div className="sticky top-28 overflow-hidden">
            <motion.div ref={trackRef} style={{ x }} className="flex gap-6">
              {PROJECTS.map((p, i) => (
                <div key={p.title} className="w-[360px] shrink-0">
                  <ProjectCard project={p} index={i} />
                </div>
              ))}
            </motion.div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <ProjectCard project={p} index={i} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
