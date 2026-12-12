import hero from "@/assets/hero.webp.asset.json";
import ai from "@/assets/ai.webp.asset.json";
import robotics from "@/assets/robotics.webp.asset.json";
import lab from "@/assets/lab.webp.asset.json";
import secure from "@/assets/secure.webp.asset.json";

export const images = {
  hero: hero.url,
  ai: ai.url,
  robotics: robotics.url,
  lab: lab.url,
  secure: secure.url,
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/technologies", label: "Technologies" },
  { to: "/labs", label: "Innovation Labs" },
  { to: "/projects", label: "Projects" },
  { to: "/team", label: "Team" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export type Tech = {
  slug: string;
  name: string;
  short: string;
  description: string;
  areas: string[];
  image: string;
  icon: "brain" | "code" | "bot" | "shield" | "flask" | "grad";
};

export const technologies: Tech[] = [
  {
    slug: "ai",
    name: "VABNEX AI",
    icon: "brain",
    image: ai.url,
    short: "Artificial intelligence, machine learning, intelligent applications.",
    description:
      "A planned focus on applied AI: models and tools that help people understand data, predict outcomes and automate repetitive decisions responsibly.",
    areas: ["Machine learning", "Computer vision", "Natural language", "Intelligent applications"],
  },
  {
    slug: "software",
    name: "VABNEX Software",
    icon: "code",
    image: lab.url,
    short: "Software engineering, web platforms, mobile applications, SaaS.",
    description:
      "A planned focus on dependable software: web platforms, mobile apps and SaaS products engineered for clarity, speed and scale.",
    areas: ["Web platforms", "Mobile apps", "SaaS products", "Cloud engineering"],
  },
  {
    slug: "robotics",
    name: "VABNEX Robotics",
    icon: "bot",
    image: robotics.url,
    short: "Robotics, IoT, embedded systems, intelligent automation.",
    description:
      "A planned focus on the physical world: sensors, embedded systems and robotics that connect software intelligence to real devices.",
    areas: ["Robotics", "Internet of Things", "Embedded systems", "Automation"],
  },
  {
    slug: "secure",
    name: "VABNEX Secure",
    icon: "shield",
    image: secure.url,
    short: "Cybersecurity, privacy, digital trust, security engineering.",
    description:
      "A planned focus on digital trust: security-first engineering, privacy by design and practical protection for people and data.",
    areas: ["Security engineering", "Privacy", "Digital trust", "Threat awareness"],
  },
  {
    slug: "labs",
    name: "VABNEX Labs",
    icon: "flask",
    image: lab.url,
    short: "Research, experimentation, prototypes, emerging technologies.",
    description:
      "Our experimentation space for research, rapid prototypes and emerging technologies before they become products.",
    areas: ["Research", "Prototyping", "Emerging tech", "Experiments"],
  },
  {
    slug: "learning",
    name: "VABNEX Learning",
    icon: "grad",
    image: ai.url,
    short: "Educational technology, digital learning, student innovation.",
    description:
      "A planned focus on education technology and student innovation — helping the next generation learn by building.",
    areas: ["EdTech", "Digital learning", "Student programs", "Mentorship"],
  },
];

export type ProjectStatus = "Concept" | "Research" | "Prototype" | "In Development" | "Completed";
export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  stack: string[];
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: "placetwin-ai",
    name: "PlaceTwin AI",
    status: "Concept",
    tagline: "Placement intelligence for students.",
    overview:
      "An educational placement-intelligence concept that helps students understand skill gaps and prepare for employment.",
    problem:
      "Students often don't know which skills employers expect, or how far they are from being placement-ready.",
    solution:
      "A digital 'twin' of a student's skills compared against role requirements, with a personalised preparation roadmap.",
    stack: ["Machine learning", "React", "Python", "Cloud database"],
    gallery: [ai.url, lab.url],
  },
  {
    slug: "sparsh-kavach",
    name: "SPARSH-KAVACH",
    status: "Concept",
    tagline: "Wearable safety for children and elders.",
    overview: "A child and elderly safety wearable concept using sensors and intelligent alerts.",
    problem:
      "Families can't always know when a child or elderly relative has fallen, wandered or needs help.",
    solution:
      "A lightweight wearable combining motion and location sensors with intelligent alerts sent to caregivers.",
    stack: ["IoT sensors", "Embedded C", "Mobile app", "Alerting service"],
    gallery: [robotics.url, secure.url],
  },
  {
    slug: "water-anomaly-detection",
    name: "Water Anomaly Detection",
    status: "Research",
    tagline: "AI-assisted water-quality monitoring.",
    overview:
      "An AI-assisted environmental monitoring concept for identifying potential water-quality anomalies.",
    problem:
      "Changes in water quality are often noticed late, after they have already affected people or ecosystems.",
    solution:
      "Sensor readings analysed by anomaly-detection models to flag unusual patterns early for review.",
    stack: ["Anomaly detection", "Time-series analysis", "IoT", "Dashboards"],
    gallery: [lab.url, ai.url],
  },
  {
    slug: "attendanceguard",
    name: "AttendanceGuard",
    status: "Prototype",
    tagline: "Smart attendance and academic planning.",
    overview: "A smart attendance and academic planning platform concept.",
    problem:
      "Students lose track of attendance thresholds and plan their semesters without clear visibility.",
    solution:
      "A platform that tracks attendance, forecasts thresholds and helps students plan ahead.",
    stack: ["Web app", "TypeScript", "Cloud database", "Notifications"],
    gallery: [secure.url, lab.url],
  },
];

export const processSteps = [
  ["01", "Discover", "Identify real-world challenges."],
  ["02", "Research", "Explore technology and possible solutions."],
  ["03", "Design", "Create practical and user-friendly experiences."],
  ["04", "Develop", "Engineer and build working prototypes."],
  ["05", "Test", "Validate performance, reliability, and usability."],
  ["06", "Scale", "Improve and expand successful solutions."],
] as const;

/** Placeholder roles until real members confirm their details. */
export const team = [
  { role: "Founder & CEO", interests: ["Strategy", "AI", "Product vision"] },
  { role: "Chief Technology Officer", interests: ["Architecture", "Cloud", "Security"] },
  { role: "AI/ML Lead", interests: ["Machine learning", "Data", "Research"] },
  { role: "Product Engineering Lead", interests: ["Web & mobile", "UX", "SaaS"] },
  { role: "Operations & Growth Lead", interests: ["Partnerships", "Growth", "Operations"] },
];

export const values = [
  "Innovation",
  "Excellence",
  "Integrity",
  "Intelligence",
  "Collaboration",
  "Global thinking",
  "Responsible technology",
];

export const interestAreas = [
  "Artificial Intelligence",
  "Software Development",
  "UI/UX Design",
  "Robotics and IoT",
  "Research and Innovation",
  "Business Development",
  "Marketing and Operations",
];
