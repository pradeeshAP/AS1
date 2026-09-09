"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";

type Segment = { text: string; className?: string };

export default function TextReveal({
  text,
  segments,
  as: Tag = "span",
  className = "",
  wordClassName = "",
  stagger = 0.045,
  delay = 0,
  once = true,
  blur = false,
}: {
  text?: string;
  segments?: Segment[];
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
  /** blur-to-sharp reveal instead of a plain mask wipe */
  blur?: boolean;
}) {
  const resolved = segments ?? (text ? [{ text }] : []);
  const words: { word: string; className?: string }[] = [];
  resolved.forEach((seg) => {
    seg.text.split(" ").forEach((word) => {
      if (word) words.push({ word, className: seg.className });
    });
  });

  return (
    <Tag className={className}>
      {words.map((item, i) => (
        <span
          key={i}
          className="mr-[0.28em] inline-block overflow-hidden pb-[0.14em] align-bottom last:mr-0"
        >
          <motion.span
            initial={{ y: "110%", filter: blur ? "blur(10px)" : "blur(0px)" }}
            whileInView={{ y: 0, filter: "blur(0px)" }}
            viewport={{ once, margin: "-80px" }}
            transition={{
              duration: 0.7,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`inline-block ${item.className ?? ""} ${wordClassName}`}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
