import React from "react";

export function MandateVisual({ variant }: { variant: "owned" | "client" }) {
  if (variant === "owned") {
    return (
      <svg
        viewBox="0 0 400 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid-owned" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="#18181B" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="180" fill="#F8F7F4" />
        <rect width="400" height="180" fill="url(#grid-owned)" />
        {/* Concentric product core architecture */}
        <rect x="36" y="28" width="196" height="124" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <rect x="52" y="46" width="84" height="10" rx="2" fill="#18181B" />
        <rect x="52" y="66" width="144" height="6" rx="2" fill="#18181B" fillOpacity="0.18" />
        <rect x="52" y="80" width="116" height="6" rx="2" fill="#18181B" fillOpacity="0.12" />
        {/* Release gate bar */}
        <rect x="52" y="108" width="164" height="28" rx="4" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.12" />
        <circle cx="68" cy="122" r="5" fill="#B83A1E" />
        <rect x="82" y="119" width="76" height="6" rx="2" fill="#18181B" fillOpacity="0.7" />
        {/* Floating monolith blocks representing independent ventures */}
        <rect x="260" y="34" width="104" height="50" rx="4" fill="#141518" />
        <rect x="274" y="50" width="44" height="6" rx="2" fill="#F8F7F4" />
        <rect x="274" y="62" width="68" height="4" rx="2" fill="#F8F7F4" fillOpacity="0.4" />
        <rect x="260" y="96" width="104" height="50" rx="4" fill="#B83A1E" />
        <rect x="274" y="112" width="56" height="6" rx="2" fill="#FFFFFF" />
        <rect x="274" y="124" width="38" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.55" />
        <path d="M232 90H260" stroke="#18181B" strokeOpacity="0.3" strokeDasharray="3 3" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <pattern id="grid-client" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="#18181B" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="180" fill="#F8F7F4" />
      <rect width="400" height="180" fill="url(#grid-client)" />
      {/* Interlocking client delivery blueprint */}
      <rect x="44" y="34" width="144" height="112" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
      <rect x="60" y="50" width="40" height="40" rx="4" fill="#B83A1E" fillOpacity="0.12" stroke="#B83A1E" />
      <path d="M72 70H88M80 62V78" stroke="#B83A1E" strokeWidth="2" strokeLinecap="round" />
      <rect x="60" y="106" width="108" height="7" rx="2" fill="#18181B" />
      <rect x="60" y="121" width="84" height="6" rx="2" fill="#18181B" fillOpacity="0.2" />

      <path d="M188 90H224" stroke="#18181B" strokeWidth="1.5" />
      <circle cx="206" cy="90" r="4" fill="#B83A1E" />

      <rect x="224" y="34" width="132" height="112" rx="6" fill="#141518" />
      <rect x="242" y="52" width="96" height="8" rx="2" fill="#F8F7F4" fillOpacity="0.85" />
      <rect x="242" y="70" width="76" height="6" rx="2" fill="#F8F7F4" fillOpacity="0.35" />
      <rect x="242" y="84" width="88" height="6" rx="2" fill="#F8F7F4" fillOpacity="0.35" />
      <rect x="242" y="108" width="96" height="22" rx="4" fill="#B83A1E" />
      <rect x="256" y="117" width="68" height="4" rx="2" fill="#FFFFFF" />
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
        {/* Multi-tier system architecture */}
        <rect x="34" y="28" width="104" height="134" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <rect x="48" y="44" width="46" height="8" rx="2" fill="#18181B" />
        <rect x="48" y="64" width="76" height="26" rx="3" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.12" />
        <rect x="48" y="98" width="76" height="26" rx="3" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.12" />
        <rect x="48" y="132" width="76" height="16" rx="3" fill="#B83A1E" />

        <path d="M138 77H174M138 111H174" stroke="#18181B" strokeOpacity="0.35" strokeWidth="1.5" />

        <rect x="174" y="42" width="104" height="106" rx="6" fill="#141518" />
        <circle cx="194" cy="64" r="5" fill="#B83A1E" />
        <rect x="206" y="60" width="54" height="7" rx="2" fill="#F8F7F4" />
        <rect x="190" y="84" width="72" height="6" rx="2" fill="#F8F7F4" fillOpacity="0.35" />
        <rect x="190" y="98" width="58" height="6" rx="2" fill="#F8F7F4" fillOpacity="0.35" />
        <rect x="190" y="118" width="72" height="14" rx="3" fill="#F8F7F4" fillOpacity="0.12" />

        <path d="M278 95H312" stroke="#18181B" strokeOpacity="0.35" strokeWidth="1.5" />

        <rect x="312" y="54" width="74" height="82" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <ellipse cx="349" cy="76" rx="20" ry="7" fill="#B83A1E" fillOpacity="0.18" stroke="#B83A1E" />
        <path d="M329 76V110C329 113.866 337.954 117 349 117C360.046 117 369 113.866 369 110V76" stroke="#18181B" strokeOpacity="0.5" />
      </svg>
    );
  }

  if (slug === "ai-systems-and-automation") {
    return (
      <svg
        viewBox="0 0 420 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="420" height="190" fill="#F8F7F4" />
        {/* Deterministic RAG + Evaluation Harness */}
        <rect x="32" y="54" width="84" height="82" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <rect x="46" y="70" width="56" height="6" rx="2" fill="#18181B" />
        <rect x="46" y="84" width="44" height="5" rx="2" fill="#18181B" fillOpacity="0.22" />
        <rect x="46" y="96" width="52" height="5" rx="2" fill="#18181B" fillOpacity="0.22" />
        <rect x="46" y="108" width="38" height="5" rx="2" fill="#18181B" fillOpacity="0.22" />

        <path d="M116 95H150" stroke="#B83A1E" strokeWidth="1.75" />
        <circle cx="133" cy="95" r="4" fill="#B83A1E" />

        <rect x="150" y="34" width="120" height="122" rx="6" fill="#141518" />
        <rect x="166" y="50" width="88" height="24" rx="4" fill="#2A2B32" />
        <circle cx="180" cy="62" r="4" fill="#B83A1E" />
        <rect x="192" y="59" width="48" height="5" rx="2" fill="#F8F7F4" />
        <rect x="166" y="84" width="88" height="24" rx="4" fill="#2A2B32" />
        <rect x="178" y="93" width="64" height="5" rx="2" fill="#F8F7F4" fillOpacity="0.7" />
        <rect x="166" y="118" width="88" height="22" rx="4" fill="#B83A1E" />
        <rect x="182" y="127" width="56" height="4" rx="2" fill="#FFFFFF" />

        <path d="M270 95H304" stroke="#18181B" strokeOpacity="0.35" strokeWidth="1.5" />

        <rect x="304" y="48" width="84" height="94" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <path d="M322 78L334 90L358 66" stroke="#B83A1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="320" y="108" width="52" height="6" rx="2" fill="#18181B" />
        <rect x="320" y="120" width="40" height="5" rx="2" fill="#18181B" fillOpacity="0.25" />
      </svg>
    );
  }

  if (slug === "product-design-and-ux") {
    return (
      <svg
        viewBox="0 0 420 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="420" height="190" fill="#F8F7F4" />
        {/* Editorial wireframe & token system */}
        <rect x="44" y="24" width="212" height="142" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <line x1="44" y1="50" x2="256" y2="50" stroke="#18181B" strokeOpacity="0.1" />
        <circle cx="62" cy="37" r="4" fill="#B83A1E" />
        <rect x="74" y="34" width="48" height="6" rx="2" fill="#18181B" />
        <rect x="62" y="68" width="94" height="12" rx="2" fill="#18181B" />
        <rect x="62" y="88" width="128" height="6" rx="2" fill="#18181B" fillOpacity="0.2" />
        <rect x="62" y="100" width="110" height="6" rx="2" fill="#18181B" fillOpacity="0.14" />
        <rect x="62" y="122" width="68" height="24" rx="4" fill="#B83A1E" />
        <rect x="138" y="122" width="68" height="24" rx="4" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.2" />

        {/* Token palette cards */}
        <rect x="276" y="34" width="100" height="56" rx="6" fill="#141518" />
        <circle cx="298" cy="62" r="11" fill="#B83A1E" />
        <rect x="318" y="54" width="42" height="6" rx="2" fill="#F8F7F4" />
        <rect x="318" y="66" width="32" height="4" rx="2" fill="#F8F7F4" fillOpacity="0.45" />

        <rect x="276" y="102" width="100" height="56" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
        <rect x="292" y="118" width="68" height="8" rx="2" fill="#18181B" />
        <rect x="292" y="134" width="48" height="6" rx="2" fill="#18181B" fillOpacity="0.25" />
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
      {/* Cloud topology & edge nodes */}
      <rect x="150" y="30" width="120" height="42" rx="6" fill="#141518" />
      <circle cx="170" cy="51" r="5" fill="#B83A1E" />
      <rect x="184" y="48" width="68" height="6" rx="2" fill="#F8F7F4" />

      <path d="M210 72V96M210 96H92V116M210 96V116M210 96H328V116" stroke="#18181B" strokeOpacity="0.3" strokeWidth="1.5" />

      <rect x="42" y="116" width="100" height="46" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
      <rect x="58" y="131" width="68" height="6" rx="2" fill="#18181B" />
      <rect x="58" y="143" width="44" height="5" rx="2" fill="#B83A1E" />

      <rect x="160" y="116" width="100" height="46" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
      <rect x="176" y="131" width="68" height="6" rx="2" fill="#18181B" />
      <rect x="176" y="143" width="44" height="5" rx="2" fill="#B83A1E" />

      <rect x="278" y="116" width="100" height="46" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.16" />
      <rect x="294" y="131" width="68" height="6" rx="2" fill="#18181B" />
      <rect x="294" y="143" width="44" height="5" rx="2" fill="#B83A1E" />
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
      <rect x="40" y="64" width="156" height="132" rx="8" fill="#141518" />
      <circle cx="64" cy="90" r="6" fill="#B83A1E" />
      <rect x="78" y="86" width="88" height="8" rx="2" fill="#F8F7F4" />
      <rect x="56" y="114" width="124" height="6" rx="2" fill="#F8F7F4" fillOpacity="0.4" />
      <rect x="56" y="128" width="104" height="6" rx="2" fill="#F8F7F4" fillOpacity="0.4" />
      <rect x="56" y="152" width="124" height="24" rx="4" fill="#B83A1E" />
      <rect x="74" y="162" width="88" height="4" rx="2" fill="#FFFFFF" />

      {/* Elastic Connectors */}
      <path d="M196 130H268M236 130V58H268M236 130V202H268" stroke="#18181B" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="236" cy="130" r="5" fill="#B83A1E" />

      {/* Modular Specialist Nodes */}
      <rect x="268" y="34" width="172" height="48" rx="6" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.14" />
      <rect x="286" y="50" width="84" height="7" rx="2" fill="#18181B" />
      <rect x="286" y="64" width="122" height="5" rx="2" fill="#18181B" fillOpacity="0.28" />

      <rect x="268" y="106" width="172" height="48" rx="6" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.14" />
      <rect x="286" y="122" width="96" height="7" rx="2" fill="#18181B" />
      <rect x="286" y="136" width="112" height="5" rx="2" fill="#18181B" fillOpacity="0.28" />

      <rect x="268" y="178" width="172" height="48" rx="6" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.14" />
      <rect x="286" y="194" width="76" height="7" rx="2" fill="#18181B" />
      <rect x="286" y="208" width="126" height="5" rx="2" fill="#18181B" fillOpacity="0.28" />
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
      {/* Timeline axis */}
      <line x1="48" y1="110" x2="412" y2="110" stroke="#F8F7F4" strokeOpacity="0.18" strokeWidth="2" />
      {/* 4 Stage Milestones */}
      <rect x="44" y="42" width="80" height="44" rx="4" fill="#141518" stroke="#2A2B32" />
      <rect x="56" y="56" width="44" height="6" rx="2" fill="#F8F7F4" />
      <rect x="56" y="68" width="54" height="4" rx="2" fill="#F8F7F4" fillOpacity="0.35" />
      <circle cx="84" cy="110" r="6" fill="#B83A1E" />

      <rect x="144" y="134" width="80" height="44" rx="4" fill="#141518" stroke="#2A2B32" />
      <rect x="156" y="148" width="48" height="6" rx="2" fill="#F8F7F4" />
      <rect x="156" y="160" width="54" height="4" rx="2" fill="#F8F7F4" fillOpacity="0.35" />
      <circle cx="184" cy="110" r="6" fill="#F8F7F4" />

      <rect x="244" y="42" width="80" height="44" rx="4" fill="#141518" stroke="#2A2B32" />
      <rect x="256" y="56" width="38" height="6" rx="2" fill="#F8F7F4" />
      <rect x="256" y="68" width="54" height="4" rx="2" fill="#F8F7F4" fillOpacity="0.35" />
      <circle cx="284" cy="110" r="6" fill="#F8F7F4" />

      <rect x="344" y="134" width="80" height="44" rx="4" fill="#B83A1E" />
      <rect x="356" y="148" width="42" height="6" rx="2" fill="#FFFFFF" />
      <rect x="356" y="160" width="54" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.6" />
      <circle cx="384" cy="110" r="7" fill="#B83A1E" stroke="#FFFFFF" strokeWidth="2" />
    </svg>
  );
}

export function BlueprintVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
        <rect width="360" height="150" fill="#F8F7F4" />
        <rect x="32" y="24" width="296" height="102" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
        <rect x="52" y="42" width="110" height="8" rx="2" fill="#18181B" />
        <rect x="52" y="60" width="170" height="6" rx="2" fill="#18181B" fillOpacity="0.18" />
        <rect x="52" y="76" width="90" height="28" rx="4" fill="#141518" />
        <rect x="152" y="76" width="90" height="28" rx="4" fill="#B83A1E" />
        <circle cx="288" cy="74" r="18" fill="#F8F7F4" stroke="#B83A1E" strokeWidth="1.5" />
        <circle cx="288" cy="74" r="6" fill="#B83A1E" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
        <rect width="360" height="150" fill="#F8F7F4" />
        <rect x="30" y="26" width="92" height="98" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
        <rect x="134" y="26" width="92" height="98" rx="6" fill="#141518" />
        <rect x="238" y="26" width="92" height="98" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
        <rect x="46" y="44" width="60" height="6" rx="2" fill="#18181B" />
        <rect x="150" y="44" width="60" height="6" rx="2" fill="#B83A1E" />
        <rect x="254" y="44" width="60" height="6" rx="2" fill="#18181B" />
        <rect x="46" y="64" width="48" height="4" rx="2" fill="#18181B" fillOpacity="0.2" />
        <rect x="150" y="64" width="48" height="4" rx="2" fill="#F8F7F4" fillOpacity="0.4" />
        <rect x="254" y="64" width="48" height="4" rx="2" fill="#18181B" fillOpacity="0.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <rect width="360" height="150" fill="#F8F7F4" />
      <rect x="34" y="34" width="76" height="82" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
      <path d="M110 75H142" stroke="#B83A1E" strokeWidth="1.5" />
      <rect x="142" y="34" width="76" height="82" rx="6" fill="#141518" />
      <path d="M218 75H250" stroke="#18181B" strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="250" y="34" width="76" height="82" rx="6" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.14" />
      <circle cx="180" cy="75" r="14" fill="#B83A1E" />
      <path d="M276 75L284 83L300 67" stroke="#B83A1E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TechnologyVisual({ index }: { index: number }) {
  const accentPositions = [
    { x: 24, y: 24 },
    { x: 64, y: 24 },
    { x: 24, y: 56 },
    { x: 64, y: 56 },
  ];
  const active = accentPositions[index % 4];
  return (
    <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-24 h-20 shrink-0" aria-hidden="true">
      <rect width="120" height="96" rx="8" fill="#F8F7F4" stroke="#18181B" strokeOpacity="0.1" />
      <rect x="24" y="24" width="32" height="22" rx="3" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.18" />
      <rect x="64" y="24" width="32" height="22" rx="3" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.18" />
      <rect x="24" y="56" width="32" height="22" rx="3" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.18" />
      <rect x="64" y="56" width="32" height="22" rx="3" fill="#FFFFFF" stroke="#18181B" strokeOpacity="0.18" />
      <rect x={active.x} y={active.y} width="32" height="22" rx="3" fill="#B83A1E" />
    </svg>
  );
}
