export interface ServiceApproachStep {
  title: string;
  detail: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  ctaLabel: string;
  headerTheme: "light" | "obsidian";
  imageSrc: string;
  imageAlt: string;
  summary: string;
  outcome: string;
  problemHeadline: string;
  problemBody: string;
  approachSteps: ServiceApproachStep[];
  typicalEngagement: string;
  deliverables: string[];
  idealFor: string[];
  stack: string[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "custom-software-engineering",
    title: "Custom Software Engineering",
    shortTitle: "Software Engineering",
    ctaLabel: "Scope a Software Engineering project",
    headerTheme: "light",
    imageSrc: "/images/cover-services.jpg",
    imageAlt: "Four modular architectural blocks in basalt charcoal, travertine, and oxidized terracotta",
    summary:
      "Production-grade web applications, internal platforms, and customer-facing SaaS products architected for maintainability and speed.",
    outcome:
      "Resilient software with clear domain boundaries, automated testing, and clean handoff documentation.",
    problemHeadline:
      "Off-the-shelf tools break down when your workflow is your competitive advantage.",
    problemBody:
      "Growing teams often end up stitching together spreadsheets, no-code glue, and fragile scripts. Every workaround slows onboarding, introduces manual errors, and makes core data impossible to audit. Custom software only pays off when the underlying domain model and codebase stay clean enough for your team to evolve after launch.",
    approachSteps: [
      {
        title: "Domain modeling first",
        detail:
          "We define core entities, permissions, and state transitions before writing UI code so business logic never leaks across components.",
      },
      {
        title: "Vertical slice delivery",
        detail:
          "Database schema, typed APIs, and accessible UI ship together in weekly staging releases you can test in a live browser.",
      },
      {
        title: "Clean repository handover",
        detail:
          "Automated Playwright and TypeScript checks, migration scripts, and architecture notes ensure your team owns every line.",
      },
    ],
    typicalEngagement:
      "Architecture brief in Week 1, followed by weekly vertical-slice releases through v1 production cutover.",
    deliverables: [
      "Technical architecture and domain modeling",
      "Full-stack TypeScript, Next.js, and Node.js applications",
      "API design, database schema, and migration strategy",
      "Automated CI/CD, observability, and handoff documentation",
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
    ctaLabel: "Scope an AI & Automation project",
    headerTheme: "obsidian",
    imageSrc: "/images/service-ai.jpg",
    imageAlt: "Smoked-glass prism and matte basalt cylinder on travertine casting geometric shadows toward an oxidized terracotta marker",
    summary:
      "Practical AI workflows, retrieval-augmented generation (RAG), and operational automation integrated directly into your business systems.",
    outcome:
      "Eliminate manual bottlenecks with deterministic guardrails, evaluation suites, and measurable accuracy.",
    problemHeadline:
      "Chat demos are easy to build; reliable production AI is an engineering discipline.",
    problemBody:
      "Unconstrained language models hallucinate, drift across prompt edits, and silently break downstream workflows. Without strict schema validation, source citations, and automated evaluation datasets, teams spend more time verifying AI output than doing the work manually.",
    approachSteps: [
      {
        title: "Workflow feasibility audit",
        detail:
          "We measure document volume, latency budgets, and failure modes to decide where AI helps versus where deterministic code belongs.",
      },
      {
        title: "Grounded retrieval and schemas",
        detail:
          "Every model call is constrained by typed JSON schemas, source-chunk citations, and role-based data boundaries.",
      },
      {
        title: "Evaluation harnesses",
        detail:
          "Golden test sets run on every prompt or model change, paired with human-in-the-loop review queues for edge cases.",
      },
    ],
    typicalEngagement:
      "Feasibility prototype and evaluation baseline first, then integration into your live operational stack.",
    deliverables: [
      "Workflow audit and AI feasibility scoping",
      "RAG pipelines, structured extraction, and agentic workflows",
      "Evaluation harnesses and latency/cost optimization",
      "Human-in-the-loop review interfaces",
    ],
    idealFor: [
      "Operations-heavy teams processing high volumes of unstructured documents",
      "SaaS products adding reliable AI-assisted workflows",
      "Companies seeking measurable operational ROI over AI demos",
    ],
    stack: ["Python", "OpenAI / Gemini APIs", "Vector Search", "FastAPI", "Next.js"],
  },
  {
    slug: "product-design-ux",
    title: "Product Design & UX",
    shortTitle: "Product Design",
    ctaLabel: "Scope a Product Design project",
    headerTheme: "light",
    imageSrc: "/images/service-design.jpg",
    imageAlt: "Warm cotton paper sheets with blind-debossed grid lines, anodized aluminum scale ruler, and terracotta form",
    summary:
      "Information architecture, design systems, and high-clarity user interfaces that turn complex technical workflows into intuitive products.",
    outcome:
      "Reduce onboarding friction and build a cohesive visual language that scales across every feature.",
    problemHeadline:
      "Complex software fails when users cannot understand what to do next.",
    problemBody:
      "Feature-rich platforms frequently accumulate inconsistent navigation, crowded forms, and disconnected visual patterns. When design and frontend engineering work in separate silos, usability degrades with every release and new users churn before seeing value.",
    approachSteps: [
      {
        title: "Information architecture",
        detail:
          "We map primary user journeys, eliminate redundant steps, and establish clear navigation hierarchies before visual styling.",
      },
      {
        title: "Tokenized design system",
        detail:
          "Typography, color contrast, spacing scales, and interactive states are codified once in Figma and Tailwind CSS.",
      },
      {
        title: "Design-to-code parity",
        detail:
          "Our designers work directly alongside frontend engineers to verify keyboard navigation, responsive rails, and WCAG 2.1 AA contrast.",
      },
    ],
    typicalEngagement:
      "UX audit and flow architecture, followed by a production component system and interactive prototypes.",
    deliverables: [
      "User flows, wireframes, and interactive prototypes",
      "WCAG-verified design systems and component libraries",
      "High-clarity marketing and product landing pages",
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
    ctaLabel: "Scope a Cloud Architecture project",
    headerTheme: "obsidian",
    imageSrc: "/images/hero-editorial.jpg",
    imageAlt: "Interlocking basalt charcoal and oxidized terracotta monoliths on warm travertine",
    summary:
      "Secure, cost-aware cloud infrastructure, deployment pipelines, and performance engineering built for reliability under real load.",
    outcome:
      "Predictable uptime, fast global response times, and infrastructure your team can actually operate.",
    problemHeadline:
      "Over-engineered infrastructure drains budgets; under-engineered infrastructure breaks under load.",
    problemBody:
      "Early prototypes often reach production with manual deployments, unindexed queries, weak tenant isolation, and opaque cloud bills. Fixing reliability after customer traffic arrives is costly unless observability, security boundaries, and CI/CD are built into the foundation.",
    approachSteps: [
      {
        title: "Architecture and cost review",
        detail:
          "We audit database queries, compute sizing, network boundaries, and single points of failure against your actual traffic.",
      },
      {
        title: "Reproducible pipelines",
        detail:
          "Containerized builds, automated previews, and rollback-safe migrations replace brittle manual server changes.",
      },
      {
        title: "Hardening and observability",
        detail:
          "RBAC, rate limiting, structured logging, and Core Web Vitals telemetry give your team clear operational visibility.",
      },
    ],
    typicalEngagement:
      "Targeted infrastructure audit and hardening sprint, or full platform setup alongside a product build.",
    deliverables: [
      "Cloud architecture review and cost optimization",
      "Containerized deployments and edge-first hosting",
      "Authentication, RBAC, and security hardening",
      "Core Web Vitals and database query optimization",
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
