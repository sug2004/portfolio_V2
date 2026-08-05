import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        term: {
          bg: "#0a0d0b",        // page background
          panel: "#0e1310",     // card / panel background
          panel2: "#0c110e",    // sidebar background
          border: "#1c2620",    // hairline borders
          border2: "#233229",   // slightly brighter border (hover/active)
          green: "#3ef07f",     // primary accent
          greenBright: "#5bff96",
          greenDim: "#2a5c3f",  // muted green (unfilled bars)
          text: "#e6f2ea",      // primary text
          muted: "#8fa39a",     // secondary text
          faint: "#57685f",     // tertiary / placeholder text
        },
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "Fira Code",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(62,240,127,0.15), 0 0 24px rgba(62,240,127,0.08)",
      },
      animation: {
        blink: "blink 1.1s steps(1) infinite",
        "fade-up": "fadeUp 0.5s ease forwards",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
