import Image from "next/image";
import Link from "next/link";
import AnimatedLine from "./motion/AnimatedLine";
import Magnetic from "./motion/Magnetic";
import Spotlight from "./motion/Spotlight";

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 10.5V16M8 7.6h.01M12 16v-3.2c0-1.3 1-2.3 2.2-2.3S16.4 11.5 16.4 12.8V16M12 16v-5" />
    </svg>
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 8.5h2.5V5H14c-2 0-3.4 1.5-3.4 3.6v1.9H8.5V14H10.6v6h3V14H16l.5-3.5h-3V9c0-.6.3-1 1-1Z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="16.3" cy="7.7" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Web & App Development", href: "/services" },
  { label: "Cloud & DevOps", href: "/services" },
  { label: "AI & Automation", href: "/services" },
  { label: "Data & Analytics", href: "/services" },
];

const SOCIALS = [
  { icon: LinkedinIcon, label: "LinkedIn" },
  { icon: TwitterIcon, label: "Twitter" },
  { icon: FacebookIcon, label: "Facebook" },
  { icon: InstagramIcon, label: "Instagram" },
];

export default function Footer() {
  return (
    <Spotlight as="footer" size={520} className="mt-24 overflow-hidden bg-brand-darker text-white/90">
      <AnimatedLine className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-4 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-8">
        <div>
          <Image src="/logo-full.svg" alt="Ascending Software" width={180} height={180} className="h-14 w-auto" />
          <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-white/60">
            Ascending Software provides complete digital engineering
            solutions across industries — an innovative, enthusiastic team
            delivering quality at every layer of the stack.
          </p>
          <div className="mt-6 flex gap-2.5">
            {SOCIALS.map(({ icon: Icon, label }) => (
              <Magnetic key={label} strength={0.4}>
                <a
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold-light"
                >
                  <Icon width={15} height={15} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        <div>
          <h5 className="font-[family-name:var(--font-heading)] text-[13px] font-bold tracking-[0.1em] text-white uppercase">
            Quick Links
          </h5>
          <ul className="mt-5 flex flex-col gap-3">
            {QUICK_LINKS.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-[14.5px] text-white/60 transition-colors hover:text-gold-light"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="font-[family-name:var(--font-heading)] text-[13px] font-bold tracking-[0.1em] text-white uppercase">
            Services
          </h5>
          <ul className="mt-5 flex flex-col gap-3">
            {SERVICE_LINKS.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-[14.5px] text-white/60 transition-colors hover:text-gold-light"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="font-[family-name:var(--font-heading)] text-[13px] font-bold tracking-[0.1em] text-white uppercase">
            Get in Touch
          </h5>
          <ul className="mt-5 flex flex-col gap-3 text-[14.5px] text-white/60">
            <li>
              <a href="mailto:info@ascendingsoftware.com" className="hover:text-gold-light">
                info@ascendingsoftware.com
              </a>
            </li>
            <li>
              <a href="tel:+918883804379" className="hover:text-gold-light">
                +91 88838 04379
              </a>
            </li>
            <li>
              D20 A, &apos;C&apos; Colony, Perumalpuram,
              <br />
              Tirunelveli — 627007, Tamil Nadu, India
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-[13px] text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Ascending Software. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold-light">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gold-light">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </Spotlight>
  );
}
