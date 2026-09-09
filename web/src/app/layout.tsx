import type { Metadata } from "next";
import { Fraunces, Inter, Inter_Tight } from "next/font/google";
import CustomCursor from "@/components/motion/CustomCursor";
import ScrollProgress from "@/components/motion/ScrollProgress";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Ascending Software — Built for Real-World Impact",
  description:
    "Ascending Software engineers future-ready technology solutions using modern architectures, cloud-native platforms and intelligent automation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${interTight.variable} ${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg">
        <div className="grain-overlay" />
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
