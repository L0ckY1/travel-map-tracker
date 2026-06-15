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
        paper: "#f7f6f2",
        ink: "#1f2933",
        muted: "#6b7280",
        line: "#e6e1d8",
        accent: "#b5794b",
        accentSoft: "#ead8c8",
      },
      boxShadow: {
        soft: "0 20px 50px rgba(31, 41, 51, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
