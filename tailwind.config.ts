import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080a0f",
        surface: "#0d1117",
        "surface-hover": "#141821",
        border: "#1e2633",
        "text-primary": "#e6edf3",
        "text-secondary": "#8b949e",
        accent: "#00ff88",
        "accent-hover": "#00cc6a",
      },
      boxShadow: {
        'accent': '0 0 20px rgba(0, 255, 136, 0.2)',
        'accent-sm': '0 0 10px rgba(0, 255, 136, 0.15)',
      }
    },
  },
  plugins: [typography],
};

export default config;