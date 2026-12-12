import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0D12",
        slateSurface: "#131822",
        slateBorder: "#242D3D",
        cobalt: "#1D4ED8",
        cobaltHover: "#1E40AF",
        cobaltLight: "#3B82F6",
        cyanSignal: "#06B6D4",
        paper: "#F8FAFC",
        paperAlt: "#F1F5F9",
        ink: "#0F172A",
        inkMuted: "#475569",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        grotesque: ["var(--font-grotesque)", "system-ui", "sans-serif"],
        serif: ["var(--font-newsreader)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
