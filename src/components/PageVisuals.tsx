import React from "react";

const FONT_SANS = "Inter, system-ui, sans-serif";
const FONT_MONO = "JetBrains Mono, ui-monospace, monospace";
const FONT_SERIF = "Newsreader, Georgia, serif";

export function MandateVisual({ variant }: { variant: "owned" | "client" }) {
  if (variant === "owned") {
    return (
      <svg
        viewBox="0 0 420 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid-owned" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="#18181B" strokeOpacity="0.05" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="420" height="180" fill="#F8F7F4" />
        <rect width="420" height="180" fill="url(#grid-owned)" />

        {/* Core Platform Box */}
        <rect x="24" y="30" width="144" height="120" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <text x="38" y="54" fill="#18181B" fontSize="11.5" fontWeight="600" fontFamily={FONT_SANS}>
          Core Platform
        </text>
        <text x="38" y="72" fill="#52525B" fontSize="9.5" fontFamily={FONT_SANS}>
          Auth · Billing · Telemetry
        </text>
        <rect x="38" y="94" width="116" height="38" rx="4" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.12" />
        <circle cx="52" cy="113" r="4" fill="#B83A1E" />
        <text x="64" y="116" fill="#18181B" fontSize="9" fontWeight="500" fontFamily={FONT_MONO}>
          Production R&amp;D
        </text>

        {/* Connector */}
        <path d="M168 90H198" stroke="#18181B" strokeOpacity="0.35" strokeWidth="1.5" />
        <polygon points="198,90 191,86 191,94" fill="#18181B" fillOpacity="0.45" />

        {/* Release Gate */}
        <rect x="198" y="54" width="90" height="72" rx="6" fill="#141518" />
        <circle cx="214" cy="74" r="4" fill="#B83A1E" />
        <text x="243" y="96" textAnchor="middle" fill="#F8F7F4" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
          Release
        </text>
        <text x="243" y="111" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily={FONT_MONO}>
          CMS-Gated
        </text>

        {/* Connector */}
        <path d="M288 90H314" stroke="#B83A1E" strokeWidth="1.5" />
        <polygon points="314,90 307,86 307,94" fill="#B83A1E" />

        {/* Published Venture */}
        <rect x="314" y="42" width="82" height="96" rx="6" fill="#B83A1E" />
        <text x="355" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
          Owned
        </text>
        <text x="355" y="93" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
          Venture
        </text>
        <text x="355" y="116" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.85" fontSize="9" fontFamily={FONT_MONO}>
          100% IP
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <pattern id="grid-client" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="#18181B" strokeOpacity="0.05" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="420" height="180" fill="#F8F7F4" />
      <rect width="420" height="180" fill="url(#grid-client)" />

      {/* Client Domain */}
      <rect x="22" y="34" width="118" height="112" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
      <rect x="36" y="48" width="26" height="26" rx="4" fill="#B83A1E" fillOpacity="0.12" stroke="#B83A1E" />
      <path d="M44 61H54M49 56V66" stroke="#B83A1E" strokeWidth="1.75" strokeLinecap="round" />
      <text x="36" y="96" fill="#18181B" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        Client Domain
      </text>
      <text x="36" y="113" fill="#52525B" fontSize="9" fontFamily={FONT_SANS}>
        Goals &amp; Constraints
      </text>

      <path d="M140 90H164" stroke="#18181B" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="152" cy="90" r="3.5" fill="#B83A1E" />

      {/* Architecture & Build */}
      <rect x="164" y="34" width="128" height="112" rx="6" fill="#141518" />
      <text x="228" y="60" textAnchor="middle" fill="#F8F7F4" fontSize="11.5" fontWeight="600" fontFamily={FONT_SANS}>
        Architecture
      </text>
      <text x="228" y="76" textAnchor="middle" fill="#A1A1AA" fontSize="9.5" fontFamily={FONT_SANS}>
        &amp; Weekly Build
      </text>
      <rect x="176" y="96" width="104" height="30" rx="4" fill="#27272A" />
      <text x="228" y="114" textAnchor="middle" fill="#F8F7F4" fontSize="8.5" fontFamily={FONT_MONO}>
        CI · E2E · Staging
      </text>

      <path d="M292 90H316" stroke="#B83A1E" strokeWidth="1.5" />
      <polygon points="316,90 309,86 309,94" fill="#B83A1E" />

      {/* Clean Handover */}
      <rect x="316" y="34" width="82" height="112" rx="6" fill="#FFFFFF" stroke="#B83A1E" strokeWidth="1.25" />
      <text x="357" y="66" textAnchor="middle" fill="#18181B" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        Clean
      </text>
      <text x="357" y="81" textAnchor="middle" fill="#18181B" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        Handover
      </text>
      <rect x="327" y="102" width="60" height="24" rx="4" fill="#B83A1E" />
      <text x="357" y="117" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600" fontFamily={FONT_MONO}>
        Repo IP
      </text>
    </svg>
  );
}

export function ServiceVisual({ slug }: { slug: string }) {
  if (slug === "custom-software-engineering") {
    return (
      <svg
        viewBox="0 0 420 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="420" height="190" fill="#F8F7F4" />
        {/* Tier 1: Web / App UI */}
        <rect x="20" y="32" width="108" height="126" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <text x="74" y="54" textAnchor="middle" fill="#18181B" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
          Web / App UI
        </text>
        <rect x="32" y="68" width="84" height="24" rx="3" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.1" />
        <text x="74" y="83" textAnchor="middle" fill="#52525B" fontSize="9" fontFamily={FONT_MONO}>
          Next.js SSR
        </text>
        <rect x="32" y="100" width="84" height="24" rx="3" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.1" />
        <text x="74" y="115" textAnchor="middle" fill="#52525B" fontSize="9" fontFamily={FONT_MONO}>
          TypeScript
        </text>
        <rect x="32" y="132" width="84" height="14" rx="3" fill="#B83A1E" />

        <path d="M128 95H150" stroke="#18181B" strokeOpacity="0.4" strokeWidth="1.5" />
        <polygon points="150,95 143,91 143,99" fill="#18181B" fillOpacity="0.5" />

        {/* Tier 2: Domain Core */}
        <rect x="150" y="40" width="136" height="110" rx="6" fill="#141518" />
        <circle cx="170" cy="61" r="4" fill="#B83A1E" />
        <text x="180" y="65" fill="#F8F7F4" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
          Domain Core
        </text>
        <text x="218" y="89" textAnchor="middle" fill="#A1A1AA" fontSize="8.5" fontFamily={FONT_MONO}>
          Typed API Contracts
        </text>
        <text x="218" y="105" textAnchor="middle" fill="#A1A1AA" fontSize="8.5" fontFamily={FONT_MONO}>
          RBAC &amp; Audit Logs
        </text>
        <rect x="166" y="118" width="104" height="20" rx="3" fill="#27272A" />
        <text x="218" y="131" textAnchor="middle" fill="#F8F7F4" fontSize="8.5" fontFamily={FONT_MONO}>
          CI/CD Verified
        </text>

        <path d="M286 95H310" stroke="#18181B" strokeOpacity="0.4" strokeWidth="1.5" />
        <polygon points="310,95 303,91 303,99" fill="#18181B" fillOpacity="0.5" />

        {/* Tier 3: PostgreSQL */}
        <rect x="310" y="50" width="90" height="90" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <ellipse cx="355" cy="75" rx="22" ry="7" fill="#B83A1E" fillOpacity="0.16" stroke="#B83A1E" />
        <path d="M333 75V106C333 109.866 342.85 113 355 113C367.15 113 377 109.866 377 106V75" stroke="#18181B" strokeOpacity="0.45" />
        <text x="355" y="129" textAnchor="middle" fill="#18181B" fontSize="9" fontWeight="600" fontFamily={FONT_MONO}>
          PostgreSQL
        </text>
      </svg>
    );
  }

  if (slug === "ai-systems-automation") {
    return (
      <svg
        viewBox="0 0 420 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="420" height="190" fill="#F8F7F4" />
        {/* Stage 1: Documents */}
        <rect x="18" y="48" width="92" height="94" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <text x="64" y="70" textAnchor="middle" fill="#18181B" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
          Source Data
        </text>
        <text x="64" y="88" textAnchor="middle" fill="#52525B" fontSize="9" fontFamily={FONT_MONO}>
          Docs · APIs
        </text>
        <text x="64" y="104" textAnchor="middle" fill="#52525B" fontSize="9" fontFamily={FONT_MONO}>
          Schemas
        </text>
        <rect x="30" y="116" width="68" height="14" rx="3" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.12" />

        <path d="M110 95H136" stroke="#B83A1E" strokeWidth="1.5" />
        <circle cx="123" cy="95" r="3.5" fill="#B83A1E" />

        {/* Stage 2: RAG & Guardrails */}
        <rect x="136" y="28" width="146" height="134" rx="6" fill="#141518" />
        <rect x="148" y="42" width="122" height="28" rx="4" fill="#27272A" />
        <circle cx="160" cy="56" r="3" fill="#B83A1E" />
        <text x="214" y="59" textAnchor="middle" fill="#F8F7F4" fontSize="8.5" fontWeight="500" fontFamily={FONT_MONO}>
          Vector Retrieval
        </text>
        <rect x="148" y="78" width="122" height="28" rx="4" fill="#27272A" />
        <text x="209" y="95" textAnchor="middle" fill="#D4D4D8" fontSize="8.5" fontFamily={FONT_MONO}>
          Schema Guardrails
        </text>
        <rect x="148" y="114" width="122" height="28" rx="4" fill="#B83A1E" />
        <text x="209" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600" fontFamily={FONT_MONO}>
          Eval Harness
        </text>

        <path d="M282 95H308" stroke="#18181B" strokeOpacity="0.4" strokeWidth="1.5" />
        <polygon points="308,95 301,91 301,99" fill="#18181B" fillOpacity="0.5" />

        {/* Stage 3: Cited Output */}
        <rect x="308" y="48" width="94" height="94" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <path d="M342 75L350 83L368 65" stroke="#B83A1E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="355" y="106" textAnchor="middle" fill="#18181B" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
          Cited Output
        </text>
        <text x="355" y="122" textAnchor="middle" fill="#52525B" fontSize="8.5" fontFamily={FONT_MONO}>
          Human Review
        </text>
      </svg>
    );
  }

  if (slug === "product-design-ux") {
    return (
      <svg
        viewBox="0 0 420 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="420" height="190" fill="#F8F7F4" />
        {/* Wireframe + Editorial Typography */}
        <rect x="24" y="24" width="232" height="142" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <line x1="24" y1="50" x2="256" y2="50" stroke="#18181B" strokeOpacity="0.1" />
        <circle cx="40" cy="37" r="3.5" fill="#B83A1E" />
        <text x="52" y="40" fill="#18181B" fontSize="9.5" fontWeight="600" fontFamily={FONT_MONO}>
          DESIGN SYSTEM
        </text>

        <text x="40" y="88" fill="#18181B" fontSize="28" fontFamily={FONT_SERIF}>
          Aa
        </text>
        <text x="84" y="76" fill="#18181B" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
          Editorial Hierarchy
        </text>
        <text x="84" y="92" fill="#52525B" fontSize="9" fontFamily={FONT_SANS}>
          Clear flows, zero friction
        </text>

        <rect x="40" y="116" width="88" height="30" rx="4" fill="#B83A1E" />
        <text x="84" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily={FONT_SANS}>
          Primary CTA
        </text>
        <rect x="136" y="116" width="96" height="30" rx="4" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.18" />
        <text x="184" y="135" textAnchor="middle" fill="#18181B" fontSize="9.5" fontWeight="500" fontFamily={FONT_SANS}>
          Secondary
        </text>

        {/* Token Swatches */}
        <rect x="272" y="28" width="124" height="62" rx="6" fill="#141518" />
        <circle cx="294" cy="59" r="10" fill="#B83A1E" />
        <text x="314" y="55" fill="#F8F7F4" fontSize="10" fontWeight="600" fontFamily={FONT_MONO}>
          #B83A1E
        </text>
        <text x="314" y="70" fill="#A1A1AA" fontSize="9" fontFamily={FONT_SANS}>
          Brand Accent
        </text>

        <rect x="272" y="102" width="124" height="62" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <text x="334" y="128" textAnchor="middle" fill="#18181B" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
          WCAG 2.1 AA
        </text>
        <text x="334" y="145" textAnchor="middle" fill="#52525B" fontSize="9" fontFamily={FONT_MONO}>
          4.5:1+ Verified
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="420" height="190" fill="#F8F7F4" />
      {/* Edge Gateway */}
      <rect x="134" y="26" width="152" height="44" rx="6" fill="#141518" />
      <circle cx="154" cy="48" r="4.5" fill="#B83A1E" />
      <text x="218" y="52" textAnchor="middle" fill="#F8F7F4" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
        Edge CDN &amp; Auth
      </text>

      <path d="M210 70V94M210 94H86V114M210 94V114M210 94H334V114" stroke="#18181B" strokeOpacity="0.35" strokeWidth="1.5" />

      <rect x="28" y="114" width="116" height="48" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
      <text x="86" y="135" textAnchor="middle" fill="#18181B" fontSize="10" fontWeight="600" fontFamily={FONT_SANS}>
        Containers
      </text>
      <text x="86" y="150" textAnchor="middle" fill="#B83A1E" fontSize="8.5" fontFamily={FONT_MONO}>
        AWS / Docker
      </text>

      <rect x="152" y="114" width="116" height="48" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
      <text x="210" y="135" textAnchor="middle" fill="#18181B" fontSize="10" fontWeight="600" fontFamily={FONT_SANS}>
        Data &amp; Cache
      </text>
      <text x="210" y="150" textAnchor="middle" fill="#B83A1E" fontSize="8.5" fontFamily={FONT_MONO}>
        Postgres / Redis
      </text>

      <rect x="276" y="114" width="116" height="48" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
      <text x="334" y="135" textAnchor="middle" fill="#18181B" fontSize="10" fontWeight="600" fontFamily={FONT_SANS}>
        Observability
      </text>
      <text x="334" y="150" textAnchor="middle" fill="#B83A1E" fontSize="8.5" fontFamily={FONT_MONO}>
        Logs &amp; Alerts
      </text>
    </svg>
  );
}

export function AboutElasticTeamVisual() {
  return (
    <svg
      viewBox="0 0 480 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      aria-hidden="true"
    >
      <rect width="480" height="260" rx="12" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.12" />
      {/* Core Leadership Hub */}
      <rect x="28" y="56" width="176" height="148" rx="8" fill="#141518" />
      <circle cx="48" cy="82" r="4.5" fill="#B83A1E" />
      <text x="60" y="86" fill="#F8F7F4" fontSize="12" fontWeight="600" fontFamily={FONT_SANS}>
        Core Leadership
      </text>
      <text x="44" y="112" fill="#D4D4D8" fontSize="10" fontFamily={FONT_SANS}>
        System Architecture
      </text>
      <text x="44" y="129" fill="#D4D4D8" fontSize="10" fontFamily={FONT_SANS}>
        Product Strategy &amp; QA
      </text>
      <rect x="44" y="152" width="144" height="32" rx="4" fill="#B83A1E" />
      <text x="116" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily={FONT_MONO}>
        Permanent Ownership
      </text>

      {/* Elastic Connectors */}
      <path d="M204 130H264M234 130V58H264M234 130V202H264" stroke="#18181B" strokeOpacity="0.32" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="234" cy="130" r="5" fill="#B83A1E" />

      {/* Modular Specialist Nodes */}
      <rect x="264" y="32" width="188" height="52" rx="6" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.14" />
      <text x="280" y="54" fill="#18181B" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        Frontend &amp; Design
      </text>
      <text x="280" y="71" fill="#52525B" fontSize="9" fontFamily={FONT_MONO}>
        Added when UI scope scales
      </text>

      <rect x="264" y="104" width="188" height="52" rx="6" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.14" />
      <text x="280" y="126" fill="#18181B" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        AI &amp; Data Specialists
      </text>
      <text x="280" y="143" fill="#52525B" fontSize="9" fontFamily={FONT_MONO}>
        RAG &amp; evaluation pipelines
      </text>

      <rect x="264" y="176" width="188" height="52" rx="6" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.14" />
      <text x="280" y="198" fill="#18181B" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        Cloud &amp; Security
      </text>
      <text x="280" y="215" fill="#52525B" fontSize="9" fontFamily={FONT_MONO}>
        Infrastructure hardening
      </text>
    </svg>
  );
}

export function ApproachCadenceVisual() {
  return (
    <svg
      viewBox="0 0 460 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      aria-hidden="true"
    >
      <rect width="460" height="220" rx="10" fill="#1C1D22" stroke="#2A2B32" />
      <line x1="48" y1="110" x2="412" y2="110" stroke="#F8F7F4" strokeOpacity="0.2" strokeWidth="2" />

      {/* W1 Discover */}
      <rect x="20" y="34" width="104" height="54" rx="5" fill="#141518" stroke="#2A2B32" />
      <text x="72" y="56" textAnchor="middle" fill="#F8F7F4" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        Discover
      </text>
      <text x="72" y="73" textAnchor="middle" fill="#A1A1AA" fontSize="8.5" fontFamily={FONT_MONO}>
        Week 1 · Scope
      </text>
      <circle cx="72" cy="110" r="6" fill="#B83A1E" />

      {/* W2-3 Architect */}
      <rect x="124" y="132" width="108" height="54" rx="5" fill="#141518" stroke="#2A2B32" />
      <text x="178" y="154" textAnchor="middle" fill="#F8F7F4" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        Architect
      </text>
      <text x="178" y="171" textAnchor="middle" fill="#A1A1AA" fontSize="8.5" fontFamily={FONT_MONO}>
        Wks 2–3 · Spec
      </text>
      <circle cx="178" cy="110" r="6" fill="#F8F7F4" />

      {/* Weekly Build */}
      <rect x="230" y="34" width="104" height="54" rx="5" fill="#141518" stroke="#2A2B32" />
      <text x="282" y="56" textAnchor="middle" fill="#F8F7F4" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        Build
      </text>
      <text x="282" y="73" textAnchor="middle" fill="#A1A1AA" fontSize="8.5" fontFamily={FONT_MONO}>
        Weekly Sprints
      </text>
      <circle cx="282" cy="110" r="6" fill="#F8F7F4" />

      {/* Ship & Handover */}
      <rect x="332" y="132" width="108" height="54" rx="5" fill="#B83A1E" />
      <text x="386" y="154" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily={FONT_SANS}>
        Ship
      </text>
      <text x="386" y="171" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.9" fontSize="8.5" fontFamily={FONT_MONO}>
        Clean Handover
      </text>
      <circle cx="386" cy="110" r="7" fill="#B83A1E" stroke="#FFFFFF" strokeWidth="2" />
    </svg>
  );
}

export function BlueprintVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
        <rect width="360" height="150" fill="#F8F7F4" />
        <rect x="24" y="22" width="312" height="106" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
        <text x="42" y="48" fill="#18181B" fontSize="11.5" fontWeight="600" fontFamily={FONT_SANS}>
          Internal Product Lab
        </text>
        <text x="42" y="65" fill="#52525B" fontSize="9" fontFamily={FONT_MONO}>
          Database-driven · Pre-release
        </text>
        <rect x="42" y="82" width="102" height="30" rx="4" fill="#141518" />
        <text x="93" y="100" textAnchor="middle" fill="#F8F7F4" fontSize="9" fontFamily={FONT_MONO}>
          Next.js Core
        </text>
        <rect x="152" y="82" width="106" height="30" rx="4" fill="#B83A1E" />
        <text x="205" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600" fontFamily={FONT_MONO}>
          Release Gate
        </text>
        <circle cx="296" cy="75" r="18" fill="#F8F7F4" stroke="#B83A1E" strokeWidth="1.5" />
        <circle cx="296" cy="75" r="6" fill="#B83A1E" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
        <rect width="360" height="150" fill="#F8F7F4" />
        <rect x="24" y="26" width="96" height="98" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
        <text x="72" y="50" textAnchor="middle" fill="#18181B" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
          Tenant A
        </text>
        <text x="72" y="68" textAnchor="middle" fill="#52525B" fontSize="8.5" fontFamily={FONT_MONO}>
          Row-Isolated
        </text>
        <rect x="38" y="84" width="68" height="22" rx="3" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.12" />
        <text x="72" y="98" textAnchor="middle" fill="#18181B" fontSize="8.5" fontFamily={FONT_MONO}>
          RBAC
        </text>

        <rect x="132" y="26" width="96" height="98" rx="6" fill="#141518" />
        <text x="180" y="50" textAnchor="middle" fill="#B83A1E" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
          Shared Core
        </text>
        <text x="180" y="68" textAnchor="middle" fill="#A1A1AA" fontSize="8.5" fontFamily={FONT_MONO}>
          Typed APIs
        </text>
        <rect x="146" y="84" width="68" height="22" rx="3" fill="#27272A" />
        <text x="180" y="98" textAnchor="middle" fill="#F8F7F4" fontSize="8.5" fontFamily={FONT_MONO}>
          Billing
        </text>

        <rect x="240" y="26" width="96" height="98" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
        <text x="288" y="50" textAnchor="middle" fill="#18181B" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
          Tenant B
        </text>
        <text x="288" y="68" textAnchor="middle" fill="#52525B" fontSize="8.5" fontFamily={FONT_MONO}>
          Audit Logs
        </text>
        <rect x="254" y="84" width="68" height="22" rx="3" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.12" />
        <text x="288" y="98" textAnchor="middle" fill="#18181B" fontSize="8.5" fontFamily={FONT_MONO}>
          SSO
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <rect width="360" height="150" fill="#F8F7F4" />
      <rect x="24" y="34" width="88" height="82" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
      <text x="68" y="66" textAnchor="middle" fill="#18181B" fontSize="10.5" fontWeight="600" fontFamily={FONT_SANS}>
        Ingest
      </text>
      <text x="68" y="84" textAnchor="middle" fill="#52525B" fontSize="8.5" fontFamily={FONT_MONO}>
        PDF / JSON
      </text>

      <path d="M112 75H136" stroke="#B83A1E" strokeWidth="1.5" />

      <rect x="136" y="34" width="88" height="82" rx="6" fill="#141518" />
      <circle cx="180" cy="60" r="10" fill="#B83A1E" />
      <text x="180" y="92" textAnchor="middle" fill="#F8F7F4" fontSize="10" fontWeight="600" fontFamily={FONT_SANS}>
        Index + Eval
      </text>

      <path d="M224 75H248" stroke="#18181B" strokeOpacity="0.35" strokeWidth="1.5" />

      <rect x="248" y="34" width="88" height="82" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
      <path d="M281 64L288 71L303 56" stroke="#B83A1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="292" y="92" textAnchor="middle" fill="#18181B" fontSize="10" fontWeight="600" fontFamily={FONT_SANS}>
        Cite &amp; Ship
      </text>
    </svg>
  );
}

export function TechnologyVisual({ index }: { index: number }) {
  const labels = [
    ["App Router", "React 18", "WCAG AA"],
    ["Node / API", "PostgreSQL", "Redis"],
    ["LLM APIs", "RAG Index", "Evals"],
    ["AWS / Edge", "Docker", "Playwright"],
  ];
  const row = labels[index % 4];
  return (
    <svg viewBox="0 0 360 72" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto" aria-hidden="true">
      <rect width="360" height="72" rx="6" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.08" />
      <rect x="12" y="16" width="104" height="40" rx="4" fill="#141518" />
      <text x="64" y="40" textAnchor="middle" fill="#F8F7F4" fontSize="9.5" fontWeight="500" fontFamily={FONT_MONO}>
        {row[0]}
      </text>
      <path d="M116 36H128" stroke="#B83A1E" strokeWidth="1.5" />
      <rect x="128" y="16" width="104" height="40" rx="4" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
      <text x="180" y="40" textAnchor="middle" fill="#18181B" fontSize="9.5" fontWeight="500" fontFamily={FONT_MONO}>
        {row[1]}
      </text>
      <path d="M232 36H244" stroke="#18181B" strokeOpacity="0.3" strokeWidth="1.5" />
      <rect x="244" y="16" width="104" height="40" rx="4" fill="#B83A1E" />
      <text x="296" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily={FONT_MONO}>
        {row[2]}
      </text>
    </svg>
  );
}
