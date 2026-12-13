export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  idealFor: string[];
  stack: string[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "custom-software-engineering",
    title: "Custom Software Engineering",
    shortTitle: "Software Engineering",
    eyebrow: "01 · FULL-STACK SYSTEMS",
    summary:
      "Production-grade web applications, internal platforms, and customer-facing SaaS products architected for maintainability and speed.",
    outcome:
      "Resilient software with clear domain boundaries, automated testing, and clean handoff documentation.",
    deliverables: [
      "Technical architecture & domain modeling",
      "Full-stack TypeScript / Next.js / Node.js applications",
      "API design, database schema & migration strategy",
      "Automated CI/CD, observability & handoff documentation",
    ],
    idealFor: [
      "Founders launching v1 of a core software product",
      "Businesses replacing brittle spreadsheets or legacy tools",
      "Product teams needing senior engineering velocity",
    ],
    stack: ["TypeScript", "Next.js", "React", "Node.js", "PostgreSQL", "Python"],
  },
  {
    slug: "ai-systems-automation",
    title: "AI Systems & Automation",
    shortTitle: "AI & Automation",
    eyebrow: "02 · APPLIED INTELLIGENCE",
    summary:
      "Practical AI workflows, retrieval-augmented generation (RAG), and operational automation integrated directly into your business systems.",
    outcome:
      "Eliminate manual bottlenecks with deterministic guardrails, evaluation suites, and measurable accuracy.",
    deliverables: [
      "Workflow audit & AI feasibility scoping",
      "RAG pipelines, structured extraction & agentic workflows",
      "Evaluation harnesses & latency/cost optimization",
      "Human-in-the-loop review interfaces",
    ],
    idealFor: [
      "Operations-heavy teams drowning in unstructured documents",
      "SaaS products adding reliable AI-assisted workflows",
      "Companies seeking measurable ROI over AI hype",
    ],
    stack: ["Python", "OpenAI / Gemini APIs", "Vector Search", "FastAPI", "Next.js"],
  },
  {
    slug: "product-design-ux",
    title: "Product Design & UX",
    shortTitle: "Product Design",
    eyebrow: "03 · INTERFACE & SYSTEMS",
    summary:
      "Information architecture, design systems, and high-clarity user interfaces that turn complex technical workflows into intuitive products.",
    outcome:
      "Reduce onboarding friction and build a cohesive visual language that scales across every feature.",
    deliverables: [
      "User flows, wireframes & interactive prototypes",
      "WCAG-verified design systems & component libraries",
      "High-conversion marketing & product landing pages",
      "Design-to-code handoff in Figma and Tailwind CSS",
    ],
    idealFor: [
      "Technical products that feel too complex for new users",
      "Teams unifying fragmented UI into one design system",
      "Companies repositioning for enterprise buyers",
    ],
    stack: ["Figma", "Tailwind CSS", "Design Tokens", "WCAG 2.1 AA", "React"],
  },
  {
    slug: "cloud-platform-architecture",
    title: "Cloud & Platform Architecture",
    shortTitle: "Cloud Architecture",
    eyebrow: "04 · INFRASTRUCTURE & SCALE",
    summary:
      "Secure, cost-aware cloud infrastructure, deployment pipelines, and performance engineering built for reliability under real load.",
    outcome:
      "Predictable uptime, fast global response times, and infrastructure your team can actually operate.",
    deliverables: [
      "Cloud architecture review & cost optimization",
      "Containerized deployments & edge-first hosting",
      "Authentication, RBAC & security hardening",
      "Core Web Vitals & database query optimization",
    ],
    idealFor: [
      "Growing platforms experiencing latency or scaling pain",
      "Teams preparing for enterprise security reviews",
      "Products migrating from prototypes to production",
    ],
    stack: ["AWS", "Vercel", "Docker", "PostgreSQL", "Redis", "GitHub Actions"],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData.find((s) => s.slug === slug);
}
