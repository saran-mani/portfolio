// Shared by the UI and Vite's static JSON API.
export const profile = {
  name: "Saran M",
  role: "Full-Stack AI Application Engineer",
  location: "Bengaluru, India",
  openToRelocate: true,
  timezone: "Asia/Kolkata",
  status: "open_to_opportunities",
  summary:
    "Full Stack Engineer with 2+ years of experience in React, Next.js, Node.js and TypeScript. Built a HIPAA-compliant healthtech platform on AWS with FHIR integration, event-driven data pipelines and CI/CD for 10+ services. Built an AI service with Python, FastAPI and Gemini using prompt engineering and structured outputs.",
  contact: {
    email: "saranmvdm@gmail.com",
    phone: "+91 6379710438",
  },
  links: {
    github: "https://github.com/saran-mani",
    linkedin: "https://linkedin.com/in/saranmj",
    linktree: "https://linktr.ee/saranmj",
    website: "https://saranmani.netlify.app",
  },
};

export type Highlight = { key: string; text: string };
export type Role = {
  company: string;
  title: string;
  period: { start: string; end: string | null };
  location?: string;
  context?: string;
  previously?: { title: string; period: { start: string; end: string } };
  highlights: Highlight[];
};

export const experience: Role[] = [
  {
    company: "Synapsis Medical Technologies",
    title: "Software Engineer (Full Stack)",
    period: { start: "2025-02", end: "2026-12" },
    location: "Edmonton, Canada (Remote)",
    context: "HIPAA-compliant healthtech platform",
    highlights: [
      { key: "ai", text: "Developed an AI-powered device-screen data extraction service using Python, FastAPI and Gemini, producing structured outputs from visual inputs." },
      { key: "ingestion", text: "Designed BullMQ pipelines for Oura, Garmin, Fitbit and Polar data, load-tested at 100K+ data points a day." },
      { key: "fhir", text: "Built the NestJS and PostgreSQL backend of a HIPAA-compliant platform with Medplum FHIR (SMART-on-FHIR)." },
      { key: "ci/cd", text: "Set up CI/CD for 10+ services and cut Electron app size from 750MB to 150MB, and build time from 45 to 8 minutes." },
      { key: "security", text: "Secured patient data with KMS encryption, MFA and audit logging; fixed SQL injection and access flaws." },
      { key: "admin", text: "Built a multi-tenant admin panel in React and Redux, with secure NestJS admin APIs behind it." },
    ],
  },
  {
    company: "MyCLNQ Health",
    title: "Software Engineer Intern (Full Stack)",
    period: { start: "2024-07", end: "2025-02" },
    location: "Bengaluru, India (Remote)",
    highlights: [
      { key: "emr", text: "Built Express and MongoDB APIs for an EMR used by FV Hospital, Vietnam; ran UAT with the hospital team." },
      { key: "payments", text: "Integrated the CrediMax payment gateway for the Bahrain market." },
    ],
  },
];

export const projects = [
  {
    slug: "vendpilot",
    name: "VendPilot",
    tagline: "Multi-channel inventory sync SaaS",
    kind: "side_project",
    stack: ["Next.js", "NestJS", "PostgreSQL", "BullMQ", "Redis"],
    channels: ["Shopify", "WooCommerce", "Etsy"],
    caseStudy: "/vendpilot",
    highlights: [
      "Built a SaaS independently that syncs stock across Shopify, WooCommerce and Etsy using a pluggable adapter design.",
      "Used BullMQ job flows for onboarding and Redis locks to prevent conflicting stock writes.",
    ],
  },
];

export type Usage = { at: string; for: string };
export type Skill = { name: string; usedIn?: Usage[] };
export type SkillGroup = { group: string; items: Skill[] };

const SYN = "Synapsis";
const MY = "MyCLNQ";
const VP = "VendPilot";

export const stack: SkillGroup[] = [
  {
    group: "languages",
    items: [
      { name: "TypeScript", usedIn: [{ at: SYN, for: "full-stack development" }] },
      { name: "JavaScript" }, { name: "Python", usedIn: [{ at: SYN, for: "AI extraction service" }] },
      { name: "SQL" },
    ],
  },
  {
    group: "frontend",
    items: [
      { name: "React", usedIn: [{ at: SYN, for: "multi-tenant admin panel" }] },
      { name: "Next.js", usedIn: [{ at: VP, for: "seller dashboard" }] },
      { name: "Redux", usedIn: [{ at: SYN, for: "admin panel state" }] },
      { name: "HTML5" }, { name: "CSS3" },
    ],
  },
  {
    group: "backend & data",
    items: [
      { name: "Node.js", usedIn: [{ at: SYN, for: "NestJS backend" }, { at: MY, for: "Express APIs" }] },
      { name: "NestJS", usedIn: [{ at: SYN, for: "healthtech backend" }, { at: VP, for: "inventory sync" }] },
      { name: "Express", usedIn: [{ at: MY, for: "EMR APIs" }] },
      { name: "FastAPI", usedIn: [{ at: SYN, for: "AI extraction service" }] },
      { name: "REST APIs", usedIn: [{ at: MY, for: "EMR APIs" }] },
      { name: "Webhooks" },
      { name: "PostgreSQL", usedIn: [{ at: SYN, for: "healthtech backend" }, { at: VP, for: "inventory data" }] },
      { name: "MongoDB", usedIn: [{ at: MY, for: "EMR APIs" }] },
      { name: "Redis", usedIn: [{ at: VP, for: "stock locks" }] },
      { name: "BullMQ", usedIn: [{ at: SYN, for: "wearable data pipelines" }, { at: VP, for: "onboarding flows" }] },
    ],
  },
  {
    group: "AI engineering",
    items: [
      { name: "LLM Integration", usedIn: [{ at: SYN, for: "Gemini visual data extraction" }] },
      { name: "Prompt Engineering", usedIn: [{ at: SYN, for: "AI extraction service" }] },
      { name: "RAG" }, { name: "Embeddings" }, { name: "Vector Search" },
      { name: "Structured Outputs", usedIn: [{ at: SYN, for: "device-screen data extraction" }] },
      { name: "Vercel AI SDK" }, { name: "Ollama" },
      { name: "Gemini API", usedIn: [{ at: SYN, for: "visual data extraction" }] },
    ],
  },
  {
    group: "cloud, security & testing",
    items: [
      { name: "AWS", usedIn: [{ at: SYN, for: "healthtech platform" }] },
      { name: "GCP Cloud Run" }, { name: "Docker" }, { name: "GitHub Actions" },
      { name: "CI/CD", usedIn: [{ at: SYN, for: "10+ services" }] },
      { name: "OAuth2", usedIn: [{ at: SYN, for: "SMART-on-FHIR" }] },
      { name: "JWT" }, { name: "RBAC" },
      { name: "HIPAA", usedIn: [{ at: SYN, for: "healthtech platform" }] },
      { name: "Jest" },
    ],
  },
];

export const education = [
  {
    degree: "B.Tech, Information Technology",
    school: "CSI College of Engineering (Anna University)",
    period: { start: "2021", end: "2025" },
    cgpa: 7.7,
  },
];

export const achievements = [
  { kind: "award", title: "1st place — Inter-college web development competition", issuer: "PMC Tech, Hosur" },
  { kind: "certification", title: "The Web Developer Bootcamp", issuer: "Udemy" },
  { kind: "certification", title: "Node.js courses", issuer: "LinkedIn Learning" },
];

export const endpoints = {
  profile,
  experience,
  projects,
  stack,
  education,
  achievements,
  contact: { ...profile.contact, ...profile.links },
} as const;

export type EndpointName = keyof typeof endpoints;
