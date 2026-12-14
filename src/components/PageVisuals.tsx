import React from "react";

const FONT_SANS = "Inter, system-ui, sans-serif";
const FONT_MONO = "JetBrains Mono, ui-monospace, monospace";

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
