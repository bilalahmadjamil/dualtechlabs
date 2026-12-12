import React from "react";

interface LogoProps {
  variant?: "color" | "white" | "dark";
  showWordmark?: boolean;
  size?: number;
  className?: string;
}

/**
 * DualTech Labs Master Logo: Offset Signal Plane (v5.2.2 Unified Master)
 * Palette: #18181B (Ink), #B83A1E (Signature Accent), #F8F7F4 (Paper)
 */
export function Logo({
  variant = "color",
  showWordmark = true,
  size = 32,
  className = "",
}: LogoProps) {
  const basePlane =
    variant === "white" ? "#F8F7F4" : variant === "dark" ? "#18181B" : "#18181B";
  const topPlane =
    variant === "white"
      ? "#E4E2DC"
      : variant === "dark"
      ? "#3F3F46"
      : "#B83A1E";
  const signalStroke =
    variant === "white"
      ? "#18181B"
      : variant === "dark"
      ? "#F8F7F4"
      : "#F8F7F4";
  const nodeFill = variant === "white" ? "#18181B" : "#F8F7F4";
  const textColor = variant === "white" ? "text-paper" : "text-ink";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="8" y="20" width="36" height="36" rx="7" fill={basePlane} />
        <rect x="20" y="8" width="36" height="36" rx="7" fill={topPlane} />
        <path
          d="M27 20H44V37"
          stroke={signalStroke}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="20" r="3" fill={nodeFill} />
      </svg>
      {showWordmark && (
        <span
          className={`font-grotesque font-bold tracking-tight text-lg leading-none ${textColor}`}
        >
          DualTech Labs
        </span>
      )}
    </span>
  );
}
