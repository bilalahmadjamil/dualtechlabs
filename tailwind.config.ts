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
        obsidian: "#141518",
        slateSurface: "#1C1D22",
        slateBorder: "#2A2B32",
        cobalt: "#B83A1E",
        cobaltHover: "#9A2F17",
        cobaltLight: "#D94E2E",
        cyanSignal: "#B83A1E",
        paper: "#F8F7F4",
        paperAlt: "#F1EFEA",
        ink: "#18181B",
        inkMuted: "#52525B",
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
