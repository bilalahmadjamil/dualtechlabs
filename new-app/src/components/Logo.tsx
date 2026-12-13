import React from "react";

interface LogoProps {
  variant?: "color" | "white" | "dark";
  showWordmark?: boolean;
  size?: number;
  className?: string;
}

/**
 * DualTech Labs Master Logo: Candidate A — Paired Offset Signal Planes
 * 48x48 integer coordinate grid with true 5-unit L-shaped separation channel:
 * - Base Slab: M6 17H28V42H6V17Z
 * - Offset Signal Plane: M20 6H42V28H33V12H20V6Z
 * Official Wordmark: DUALTECH LABS (uppercase architectural treatment)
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
      ? "#D4D4D8"
      : variant === "dark"
      ? "#52525B"
      : "#B83A1E";
  const textColor = variant === "white" ? "text-paper" : "text-ink";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M6 17H28V42H6V17Z" fill={basePlane} />
        <path d="M20 6H42V28H33V12H20V6Z" fill={topPlane} />
      </svg>
      {showWordmark && (
        <span
          className={`font-sans font-semibold tracking-[0.12em] text-xs sm:text-sm uppercase leading-none ${textColor}`}
        >
          DUALTECH LABS
        </span>
      )}
    </span>
  );
}
