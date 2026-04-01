import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          950: "#083344"
        },
        sand: {
          50: "#faf7f2",
          100: "#f4ede1",
          200: "#e8d8bf",
          300: "#d8bf97",
          400: "#caa371",
          500: "#b88a57",
          600: "#9b6d43",
          700: "#7d5436",
          800: "#674631",
          900: "#573c2b",
          950: "#311f16"
        }
      },
      boxShadow: {
        soft: "0 14px 45px rgba(2, 6, 23, 0.12)",
        glow: "0 0 0 1px rgba(255,255,255,0.10), 0 18px 60px rgba(2, 6, 23, 0.30)"
      }
    }
  },
  plugins: []
} satisfies Config;

