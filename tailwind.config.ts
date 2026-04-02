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
        background: "#0a0a0a",
        surface: "#141414",
        "surface-hover": "#1a1a1a",
        border: "#262626",
        "text-primary": "#ededed",
        "text-secondary": "#a1a1a1",
        accent: "#3b82f6",
        "accent-hover": "#2563eb",
        "code-bg": "#1e1e1e",
      },
    },
  },
  plugins: [typography],
};

export default config;
