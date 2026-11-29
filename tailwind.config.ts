import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        elevated: "#0C0C0C",
        surface: "#141414",
        "surface-soft": "#1C1C1C",
        fg: "#FFFFFF",
        muted: "#FFFFFFB8",
        subtle: "#FFFFFF8F",
        line: "#FFFFFF29",
        green: {
          DEFAULT: "#007A3D",
          hover: "#00964B",
        },
        red: {
          DEFAULT: "#CE1126",
          hover: "#A80E1F",
        },
      },
      fontFamily: {
        sans: ["var(--font-tajawal)", "Arial", "sans-serif"],
        latin: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-rajdhani)", "var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
      },
      boxShadow: {
        card: "0 12px 32px rgba(0, 0, 0, 0.24)",
      },
      transitionDuration: {
        fast: "180ms",
        normal: "260ms",
        slow: "600ms",
      },
      transitionTimingFunction: {
        standard: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      },
      maxWidth: {
        content: "1200px",
        measure: "680px",
      },
    },
  },
  plugins: [],
};

export default config;
