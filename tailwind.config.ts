import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#070B14",
        ink: "#070B14",
        panel: "#0B1220",
        muted: "#94A3B8",
        accent: {
          violet: "#8B5CF6",
          cyan: "#22D3EE",
          pink: "#F472B6"
        }
      },
      fontFamily: {
        display: ['"Instrument Serif"', "cursive"],
        serif: ['"Playfair Display"', "serif"],
        sans: ["Quicksand", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 80px rgba(139, 92, 246, 0.18)",
        lift: "0 30px 80px rgba(2, 6, 23, 0.55)"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.08)" }
        },
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        }
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out both",
        "float-slow": "float 7s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        orbit: "orbit 18s linear infinite",
        shimmer: "shimmer 6s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
