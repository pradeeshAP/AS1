"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Magnetic from "./motion/Magnetic";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (!open) {
        setHidden(y > lastY.current && y > 140);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <motion.header
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4"
    >
      <motion.div
        animate={{
          paddingTop: scrolled ? 8 : 10,
          paddingBottom: scrolled ? 8 : 10,
          boxShadow: scrolled
            ? "0 14px 40px -16px rgba(32,27,21,0.32)"
            : "0 10px 40px -14px rgba(32,27,21,0.25)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="glass-panel flex items-center justify-between gap-4 rounded-full px-4 sm:px-6"
      >
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-inner">
            <Image src="/logo-mark.svg" alt="" width={24} height={19} />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-[family-name:var(--font-heading)] text-[15px] font-bold text-ink">
              Ascending Software
            </span>
            <span className="block text-[9.5px] font-medium tracking-[0.18em] text-ink-soft uppercase">
              Software &amp; Digital Solutions
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className="relative py-1 font-[family-name:var(--font-heading)] text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                <span className={isActive ? "text-brand" : ""}>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-1/2 h-[2.5px] w-full -translate-x-1/2 rounded-full bg-gradient-to-r from-brand to-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Magnetic strength={0.3} className="hidden sm:block">
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-light to-brand-dark px-5 py-2.5 font-[family-name:var(--font-heading)] text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(32,27,21,0.6)]"
            >
              Start a Project
              <ArrowRight size={15} />
            </Link>
          </Magnetic>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-glass-border text-ink md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="glass-panel mt-2 overflow-hidden rounded-3xl px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`font-[family-name:var(--font-heading)] text-base font-medium ${
                      pathname === link.href ? "text-brand" : "text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-brand-light to-brand-dark px-5 py-2.5 font-[family-name:var(--font-heading)] text-sm font-semibold text-white"
              >
                Start a Project
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
