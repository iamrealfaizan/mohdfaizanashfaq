import {
  Blocks,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Gauge,
  GitBranch,
  MessagesSquare,
  Network,
  Rocket,
  ShieldCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface PitchDeckMetric {
  value: string;
  label: string;
  context: string;
}

export interface PitchDeckStoryChapter {
  title: string;
  period: string;
  description: string;
}

export interface PitchDeckCapability {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PitchDeckCaseStudy {
  title: string;
  type: string;
  summary: string;
  proof: string[];
  stack: string[];
  icon: LucideIcon;
  href?: string;
  linkLabel?: string;
  confidential?: boolean;
}

export interface OperatingPrinciple {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PitchDeckLink {
  label: string;
  href: string;
  external?: boolean;
}

export const pitchDeckNavLinks = [
  { label: "Story", href: "#story" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Proof", href: "#proof" },
  { label: "Activity", href: "#activity" },
  { label: "How I Work", href: "#operating-style" },
];

export const pitchDeckMetrics: PitchDeckMetric[] = [
  {
    value: "2",
    label: "Live AI SaaS products",
    context: "Knacktor and ResumePros AI, solo-built and launched end to end.",
  },
  {
    value: "~95%",
    label: "Less processing time",
    context: "LLM-powered document workflows reduced work from hours to minutes.",
  },
  {
    value: "1,000+",
    label: "Records digitized",
    context: "AI, OCR, retrieval, and validation applied to real business documents.",
  },
  {
    value: "5",
    label: "AI engineers led",
    context: "Architecture guidance, design reviews, mentoring, and delivery unblocking.",
  },
];

export const pitchDeckStory: PitchDeckStoryChapter[] = [
  {
    period: "FOUNDATION",
    title: "Web developer",
    description:
      "I started by learning how complete web products fit together, from interfaces and APIs to databases and deployment.",
  },
  {
    period: "ADAPTATION",
    title: "AI engineer",
    description:
      "When RAG and production LLM workflows became relevant, I learned them around real requirements and shipped systems that improved daily operations.",
  },
  {
    period: "OWNERSHIP",
    title: "Technical lead",
    description:
      "Consistent delivery expanded my scope into architecture, client communication, team leadership, and responsibility for moving difficult work forward.",
  },
  {
    period: "TODAY",
    title: "Product-minded operator",
    description:
      "I can move between product discovery, full-stack delivery, AI systems, and leadership based on what the company needs most.",
  },
];

export const pitchDeckCapabilities: PitchDeckCapability[] = [
  {
    title: "Clarify the real problem",
    description:
      "Work directly with clients and stakeholders to turn unclear needs into testable requirements and practical scope.",
    icon: MessagesSquare,
  },
  {
    title: "Shape the product",
    description:
      "Connect user needs, business constraints, and engineering tradeoffs before expensive implementation begins.",
    icon: BrainCircuit,
  },
  {
    title: "Design the system",
    description:
      "Architect full-stack and AI workflows with multi-tenancy, idempotency, concurrency, evaluation, and observability in mind.",
    icon: Network,
  },
  {
    title: "Build end to end",
    description:
      "Implement interfaces, APIs, databases, LLM pipelines, billing, deployment, and the operational tools around them.",
    icon: Code2,
  },
  {
    title: "Harden for production",
    description:
      "Improve reliability through validation gates, safe model boundaries, monitoring, cost controls, and failure-aware workflows.",
    icon: ShieldCheck,
  },
  {
    title: "Lead delivery",
    description:
      "Break down work, review designs, mentor engineers, remove blockers, and keep execution aligned with the outcome.",
    icon: Users,
  },
];

export const pitchDeckCaseStudies: PitchDeckCaseStudy[] = [
  {
    title: "Knacktor",
    type: "PERSONAL ZERO-TO-ONE PRODUCT",
    summary:
      "A visual DSA learning platform where executed Python drives synchronized, line-by-line algorithm visualizations.",
    proof: [
      "Built a real-code simulation engine with live variables and complexity counters",
      "Created a data-driven content pipeline that avoids building new UI for every problem",
      "Added trace validation, DSL linting, dry-runs, and coverage checks",
      "Validated the product with 20 pilot users and approximately 100 problems",
    ],
    stack: ["Next.js", "Python", "MongoDB", "Execution tracing"],
    icon: GitBranch,
    href: "https://knacktor.vercel.app/",
    linkLabel: "Explore Knacktor",
  },
  {
    title: "ResumePros AI",
    type: "PERSONAL ZERO-TO-ONE PRODUCT",
    summary:
      "A solo-built, live AI SaaS that turns a generic resume into a job-specific, ATS-ready one through analysis and truth-preserving optimization.",
    proof: [
      "Designed a multi-stage workflow for extraction, deterministic scoring, gap analysis, and optimization",
      "Paired LLM extraction with deterministic scoring and evidence coverage checks",
      "Added prompt-injection boundaries, an eval harness, observability, and cost controls",
      "Shipped the full SaaS solo: authentication, Stripe billing, admin workflows, and PDF export",
    ],
    stack: ["Next.js", "MongoDB", "NextAuth", "Stripe", "Playwright"],
    icon: BriefcaseBusiness,
    linkLabel: "Private demo on request",
    confidential: true,
  },
  {
    title: "Document intelligence",
    type: "PRODUCTION AI SYSTEM",
    summary:
      "An end-to-end document workflow combining OCR, retrieval, LLM processing, and output validation for operational use.",
    proof: [
      "Digitized more than 1,000 paper-based records",
      "Reduced manual processing time by approximately 95%",
      "Connected ingestion, retrieval, processing, and validation into one pipeline",
      "Balanced accuracy, latency, reliability, and deployment requirements",
    ],
    stack: ["Python", "OCR", "RAG", "LLMs", "Docker", "Cloud"],
    icon: Workflow,
  },
];

export const operatingPrinciples: OperatingPrinciple[] = [
  {
    title: "I create momentum",
    description:
      "When work becomes unclear or blocked, I identify the next useful decision and help the team move again.",
    icon: Rocket,
  },
  {
    title: "I look beyond the ticket",
    description:
      "Finishing assigned work is the baseline. I look for risks, missing work, and improvements that help the company succeed.",
    icon: Blocks,
  },
  {
    title: "I stay useful under pressure",
    description:
      "My team calls me the fire extinguisher because difficult deadlines, client calls, and delivery problems are when they rely on me most.",
    icon: Gauge,
  },
  {
    title: "I own the outcome",
    description:
      "I communicate early, make tradeoffs visible, and stay responsible until the problem is resolved, not only until code is merged.",
    icon: Bot,
  },
];

export const pitchDeckLinks: PitchDeckLink[] = [
  {
    label: "Email",
    href: "mailto:mohdfaizanashfaq@gmail.com?subject=Opportunity%20for%20Mohammed%20Faizan",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/mohdfaizanashfaq",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/iamrealfaizan",
    external: true,
  },
  {
    label: "Knacktor",
    href: "https://knacktor.vercel.app/",
    external: true,
  },
  { label: "Portfolio", href: "/" },
  {
    label: "Resume",
    href: "/resume/MOHD_FAIZAN_7498478741.pdf",
    external: true,
  },
];
