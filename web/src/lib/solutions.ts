import {
  BrainCircuit,
  CloudCog,
  LineChart,
  Monitor,
  Plug,
  RefreshCw,
  ShieldCheck,
  Share2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { iconAnim } from "@/components/icons/iconMotion";

export type Solution = {
  icon: LucideIcon;
  anim: string;
  title: string;
  description: string;
  bullets: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    icon: Share2,
    anim: iconAnim.pop,
    title: "Microservices & Event-Driven Systems",
    description:
      "Architecture that decouples your systems so teams can ship independently, and your platform keeps running under real load.",
    bullets: [
      "Scalable architecture",
      "Real-time data processing",
      "Message brokers (Kafka, RabbitMQ)",
      "Distributed systems",
    ],
  },
  {
    icon: CloudCog,
    anim: iconAnim.spin,
    title: "Cloud Enablement & DevOps",
    description:
      "We move you to the cloud deliberately — with the pipelines and infrastructure code that make deployment routine, not risky.",
    bullets: [
      "Cloud strategy & migration",
      "Containerization (Docker, K8s)",
      "Infrastructure as Code (IaC)",
      "CI/CD pipelines",
    ],
  },
  {
    icon: BrainCircuit,
    anim: iconAnim.glow,
    title: "AI & Intelligent Automation",
    description:
      "Generative AI and automation applied where it actually removes manual work — not bolted on for the sake of it.",
    bullets: [
      "Generative AI solutions",
      "Process automation",
      "Predictive analytics",
      "Intelligent document processing",
    ],
  },
  {
    icon: LineChart,
    anim: iconAnim.grow,
    title: "Data & Analytics",
    description:
      "From pipelines to dashboards — we turn scattered data into decisions your team can actually act on in real time.",
    bullets: [
      "Data engineering",
      "Real-time analytics",
      "Data lake & warehouse",
      "Business intelligence & visualization",
    ],
  },
  {
    icon: Plug,
    anim: iconAnim.bounce,
    title: "API Management & Integration",
    description:
      "Clean, documented APIs that connect your systems to each other and to the third parties your business depends on.",
    bullets: [
      "REST & GraphQL APIs",
      "System integration",
      "Third-party connectors",
      "Event-based integration",
    ],
  },
  {
    icon: Monitor,
    anim: iconAnim.glow,
    title: "Digital Experience & Platforms",
    description:
      "Web and mobile products designed around your users first, built on platforms that can grow into full enterprise systems.",
    bullets: [
      "Web & mobile applications",
      "SaaS product development",
      "User-centric design",
      "Custom enterprise platforms",
    ],
  },
  {
    icon: ShieldCheck,
    anim: iconAnim.pop,
    title: "Security & Compliance",
    description:
      "Security designed in from the architecture up — identity, data protection and the compliance posture regulated industries need.",
    bullets: [
      "Secure architecture",
      "Identity & access management",
      "Data protection",
      "Compliance (GDPR, HIPAA, etc.)",
    ],
  },
  {
    icon: RefreshCw,
    anim: iconAnim.spin,
    title: "Legacy Modernization",
    description:
      "We untangle aging systems and move them onto cloud-native foundations — without breaking what already works.",
    bullets: [
      "Modernize existing systems",
      "Migrate to cloud-native",
      "Improve performance",
      "Extend system lifecycle",
    ],
  },
];
