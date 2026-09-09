import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/motion/TiltCard";
import IconBadge from "@/components/IconBadge";
import { iconAnim } from "@/components/icons/iconMotion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact — Ascending Software",
  description:
    "Get in touch with Ascending Software to discuss your next project — website, platform, cloud migration or AI automation.",
};

const INFO_CARDS = [
  {
    icon: Mail,
    anim: iconAnim.squish,
    title: "Email Us",
    body: <a href="mailto:info@ascendingsoftware.com" className="hover:text-brand-dark">info@ascendingsoftware.com</a>,
  },
  {
    icon: Phone,
    anim: iconAnim.ring,
    title: "Call Us",
    body: <a href="tel:+918883804379" className="hover:text-brand-dark">+91 88838 04379</a>,
  },
  {
    icon: MapPin,
    anim: iconAnim.pin,
    title: "Visit Us",
    body: (
      <>
        D20 A, &apos;C&apos; Colony, Perumalpuram,
        <br />
        Tirunelveli — 627007, Tamil Nadu, India
      </>
    ),
  },
  {
    icon: Clock,
    anim: iconAnim.tick,
    title: "Business Hours",
    body: "Mon – Sat · 9:00 AM – 6:30 PM IST",
  },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Get In Touch"
          title="Let's build what's next, together."
          description="Tell us about your project and one of our engineers will get back to you within one business day."
        />

        <section className="mx-auto w-full max-w-6xl px-4 pb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr]">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col gap-4">
              {INFO_CARDS.map((c) => (
                <TiltCard
                  key={c.title}
                  max={6}
                  innerClassName="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5"
                >
                  <IconBadge>
                    <c.icon size={19} strokeWidth={1.7} className={c.anim} />
                  </IconBadge>
                  <div>
                    <h4 className="text-[14.5px] font-bold text-ink">{c.title}</h4>
                    <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{c.body}</p>
                  </div>
                </TiltCard>
              ))}

              <div className="overflow-hidden rounded-2xl border border-line">
                <iframe
                  title="Ascending Software location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[220px] w-full grayscale-[35%] contrast-[1.05]"
                  src="https://maps.google.com/maps?q=Perumalpuram%2C%20Tirunelveli%2C%20Tamil%20Nadu%20627007&t=&z=13&ie=UTF8&iwloc=&output=embed"
                />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
