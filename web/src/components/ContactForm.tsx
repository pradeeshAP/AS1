"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const SERVICE_OPTIONS = [
  "Website / Digital Experience",
  "Web or Mobile Application",
  "Cloud Enablement & DevOps",
  "AI & Intelligent Automation",
  "Data & Analytics",
  "Legacy Modernization",
  "Something else",
];

const inputClass =
  "w-full rounded-xl border border-black/10 bg-bg/60 px-4 py-3 text-[14.5px] text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-olive focus:ring-2 focus:ring-olive/15";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-5 rounded-[28px] border border-black/6 bg-white p-8 shadow-[0_30px_70px_-30px_rgba(46,53,24,0.25)] sm:grid-cols-2"
    >
      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-semibold text-text-secondary" htmlFor="name">
          Full Name
        </label>
        <input id="name" name="name" required placeholder="Your name" className={inputClass} />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-semibold text-text-secondary" htmlFor="email">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-semibold text-text-secondary" htmlFor="phone">
          Phone Number
        </label>
        <input id="phone" name="phone" type="tel" placeholder="+91 00000 00000" className={inputClass} />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-semibold text-text-secondary" htmlFor="service">
          What do you need?
        </label>
        <select id="service" name="service" className={inputClass}>
          {SERVICE_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label className="text-[13px] font-semibold text-text-secondary" htmlFor="message">
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us a bit about what you're trying to build…"
          className={`${inputClass} resize-y`}
        />
      </div>

      <p className="text-[12.5px] text-text-secondary/70 sm:col-span-2">
        We&apos;ll only use these details to respond to your enquiry.
      </p>

      {submitted && (
        <div className="flex items-center gap-2 rounded-xl border border-olive/25 bg-olive/8 px-4 py-3 text-[13.5px] font-semibold text-olive-dark sm:col-span-2">
          <CheckCircle2 size={18} />
          Thanks — your message has been received. We&apos;ll be in touch shortly.
        </div>
      )}

      <div className="sm:col-span-2">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 rounded-full bg-gradient-to-b from-olive-light to-olive-dark px-6 py-3.5 font-[family-name:var(--font-heading)] text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(59,68,31,0.65)]"
        >
          Submit Enquiry
          <ArrowRight size={16} />
        </motion.button>
      </div>
    </form>
  );
}
