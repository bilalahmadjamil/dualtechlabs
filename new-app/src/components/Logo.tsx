import React from "react";

interface LogoProps {
  variant?: "color" | "white" | "dark";
  showWordmark?: boolean;
  size?: number;
  className?: string;
}

export function Logo({
  variant = "color",
  showWordmark = true,
  size = 32,
  className = "",
}: LogoProps) {
  const basePlane =
    variant === "white" ? "#FFFFFF" : variant === "dark" ? "#0F172A" : "#0F172A";
  const topPlane =
    variant === "white"
      ? "#E2E8F0"
      : variant === "dark"
      ? "#334155"
      : "#1D4ED8";
  const signalStroke =
    variant === "white"
      ? "#0F172A"
      : variant === "dark"
      ? "#F8FAFC"
      : "#38BDF8";
  const nodeFill = variant === "white" ? "#0F172A" : "#FFFFFF";
  const textColor = variant === "white" ? "text-white" : "text-ink";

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
