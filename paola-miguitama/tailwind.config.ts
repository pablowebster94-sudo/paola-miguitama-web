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
        primary: {
          DEFAULT: "#21483F",
          light: "#2E6154",
          dark: "#152F29",
        },
        secondary: {
          DEFAULT: "#C7A86D",
          light: "#DBC08F",
          dark: "#A9884F",
        },
        cream: "#FAF8F4",
        ink: "#2F2F2F",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      maxWidth: {
        content: "1320px",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(33, 72, 63, 0.25)",
        card: "0 10px 40px -15px rgba(47, 47, 47, 0.18)",
        gold: "0 8px 30px -10px rgba(199, 168, 109, 0.45)",
      },
      borderRadius: {
        xl2: "1.75rem",
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        threadGrow: {
          "0%": { height: "0%" },
          "100%": { height: "100%" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.9s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
