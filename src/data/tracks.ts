import nexusLogo from "@/assets/nexus-logo.png";
import dicLogo from "@/assets/dic-logo.png";
import juetLogo from "@/assets/juet-logo.png";
import { Brain, Bot, Wifi, Shield, Leaf, Building, Banknote, Code, type LucideIcon } from "lucide-react";

export type TrackItem = {
  id: string;
  name: string;
  icon: LucideIcon;
  desc: string;
  longDesc: string;
  image: string;
};

export const tracks: TrackItem[] = [
  {
    id: "ai-ml",
    name: "Artificial Intelligence & Machine Learning",
    icon: Brain,
    image: nexusLogo,
    desc: "Build AI-first products like copilots, recommendation systems, and intelligent workflows.",
    longDesc:
      "Design practical AI solutions for Bharat-focused use cases such as language access, education support, productivity assistants, and data-driven decision making.",
  },
  {
    id: "robotics-automation",
    name: "Robotics & Automation",
    icon: Bot,
    image: dicLogo,
    desc: "Design autonomous workflows and robotic systems that improve speed, safety, and precision.",
    longDesc:
      "Create systems that automate repetitive or risky work across manufacturing, logistics, and service operations using modern control, sensing, and orchestration.",
  },
  {
    id: "iot",
    name: "Internet of Things (IoT)",
    icon: Wifi,
    image: juetLogo,
    desc: "Create connected products with sensor data, remote monitoring, and smart alerts.",
    longDesc:
      "Build edge-to-cloud systems for real-time data collection, telemetry, anomaly detection, and actionable dashboards in homes, farms, and cities.",
  },
  {
    id: "cybersecurity-blockchain",
    name: "Cyber Security & Blockchain",
    icon: Shield,
    image: nexusLogo,
    desc: "Develop secure, trustworthy platforms focused on privacy, identity, and data integrity.",
    longDesc:
      "Prototype secure authentication flows, fraud prevention tools, on-chain verification models, and resilience mechanisms for digital systems.",
  },
  {
    id: "agri-health",
    name: "Smart Agriculture & Healthcare",
    icon: Leaf,
    image: dicLogo,
    desc: "Ship impactful solutions for crop intelligence, diagnostics, and better healthcare accessibility.",
    longDesc:
      "Use AI and digital tools to improve early diagnosis, optimize farm outcomes, support health workers, and bring accessible care to underserved regions.",
  },
  {
    id: "smart-cities",
    name: "Smart Cities & Sustainability",
    icon: Building,
    image: juetLogo,
    desc: "Prototype city-scale systems for mobility, energy efficiency, waste management, and green infrastructure.",
    longDesc:
      "Build sustainable urban solutions that combine technology, policy awareness, and user-centered design to improve quality of life.",
  },
  {
    id: "fintech-edtech",
    name: "FinTech & EdTech",
    icon: Banknote,
    image: nexusLogo,
    desc: "Craft inclusive products for digital payments, financial literacy, and smarter learning experiences.",
    longDesc:
      "Create platforms that improve access to money and knowledge through adaptive learning, skill assessment, responsible finance, and secure transactions.",
  },
  {
    id: "open-tech",
    name: "Open Tech Domain",
    icon: Code,
    image: dicLogo,
    desc: "Bring your boldest idea and solve any problem statement with modern technology.",
    longDesc:
      "Choose your own direction and build a complete solution around any meaningful challenge using rapid prototyping, product thinking, and clear execution.",
  },
];
