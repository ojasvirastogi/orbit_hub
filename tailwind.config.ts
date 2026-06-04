import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07080b",
          900: "#0d1016",
          800: "#151922",
          700: "#202633"
        }
      },
      boxShadow: {
        glow: "0 0 34px rgba(45, 212, 191, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
