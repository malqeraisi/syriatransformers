import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: "#007A3D",
          dark: "#005A2B",
        },
        "red-accent": "#CE1126",
        night: "#1A1A1A",
        sand: "#F7F4EF",
        gold: "#D4AF37",
        silver: "#C0C0C0",
      },
      fontFamily: {
        sans: ["var(--font-tajawal)", "system-ui", "sans-serif"],
        latin: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 122, 61, 0.1)",
        subtle: "0 10px 30px rgba(0, 0, 0, 0.12)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        drift: "drift 7s ease-in-out infinite",
        "spin-slow": "spin-slow 18s linear infinite",
        "scroll-cue": "floaty 2s ease-in-out infinite",
      },
      maxWidth: {
        measure: "42rem",
      },
    },
  },
  plugins: [],
};

export default config;
