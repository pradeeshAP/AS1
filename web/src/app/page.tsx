import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ValueRibbon from "@/components/ValueRibbon";
import IndustriesSection from "@/components/home/IndustriesSection";
import SolutionsSection from "@/components/home/SolutionsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TechStack from "@/components/TechStack";
import WorkSection from "@/components/home/WorkSection";
import CtaBanner from "@/components/CtaBanner";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ValueRibbon />
        <IndustriesSection />
        <SolutionsSection />
        <WhyChooseUs />
        <TechStack />
        <WorkSection />
        <CtaBanner
          eyebrow="Any Query?"
          title="Have a project in mind? Let's build what's next, together."
          description="Tell us where it hurts operationally — we'll show you the system that fixes it."
        />
        <div className="h-20" />
      </main>
      <Footer />
    </div>
  );
}
