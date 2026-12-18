import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF8",
        surface: "#FFFFFF",
        ink: "#10233F",
        muted: "#5B6472",
        border: "#E4E1D8",
        primary: {
          DEFAULT: "#0B3D62",
          dark: "#082A45",
          light: "#134D78",
        },
        accent: {
          DEFAULT: "#1F7A5C",
          dark: "#155C44",
        },
        gold: {
          DEFAULT: "#C98A2E",
          light: "#E3B368",
        },
        danger: "#B3432B",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        devanagari: ["var(--font-noto-dev)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
