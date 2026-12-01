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
        canvas: "#080808",
        ink: "#080808",
        panel: "#101010",
        card: "#151515",
        cream: "#F5F3EF",
        muted: "#A6A6A6",
        accent: {
          DEFAULT: "#FF7548",
          soft: "#FF9A72",
          deep: "#E85C30"
        }
      },
      fontFamily: {
        display: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ["Sora", "system-ui", "sans-serif"]
      },
      borderColor: {
        hairline: "rgba(255,255,255,0.10)"
      },
      boxShadow: {
        glow: "0 0 90px rgba(255,117,72,0.16)",
        lift: "0 40px 90px rgba(0,0,0,0.55)",
        portrait: "0 50px 120px rgba(0,0,0,0.6), 0 0 80px rgba(255,117,72,0.12)"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(26px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.06)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" }
        }
      },
      animation: {
        "fade-up": "fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "float-slow": "float 8s ease-in-out infinite",
        "pulse-glow": "pulseGlow 5s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        "spin-slow": "spinSlow 42s linear infinite",
        blink: "blink 2.4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
