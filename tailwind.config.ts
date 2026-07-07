import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0F14",
          surface: "#121821",
          elevated: "#1A2230",
          border: "#223042",
        },
        paper: {
          DEFAULT: "#F7F8FA",
          surface: "#FFFFFF",
          elevated: "#F0F2F5",
          border: "#E2E6EB",
        },
        accent: {
          DEFAULT: "#2563EB",
          soft: "#5B8DEF",
        },
        accent2: {
          DEFAULT: "#0F766E",
          soft: "#5EEAD4",
        },
      },
      fontFamily: {
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
