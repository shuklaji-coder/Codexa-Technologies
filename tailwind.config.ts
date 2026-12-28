import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "475px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        background: "#030307",
        surface: {
          50: "#151525",
          100: "#10101D",
          200: "#090912",
          300: "#07070E",
        },
        violet: {
          primary: "#7C5CFF",
          light: "#A28BFF",
          glow: "#9E82FF",
          dark: "#6C4CF5",
        },
        cyan: {
          accent: "#00F0FF",
        },
        champagne: {
          DEFAULT: "#E2C792",
          muted: "#C5A267",
        },
        silver: {
          light: "#F5F3EE",
          DEFAULT: "#D1D1DE",
          muted: "#A4A6BA",
        },
        text: {
          primary: "#F5F3EE",
          secondary: "#A4A6BA",
          muted: "#6B6B82",
        },
      },
      fontFamily: {
        display: ["Syne", "Space Grotesk", "sans-serif"],
        heading: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "radial-glow": "radial-gradient(circle at center, var(--tw-gradient-stops))",
        "chrome-gradient": "linear-gradient(135deg, #FFFFFF 0%, #E8E6F0 45%, #9094AD 100%)",
        "violet-gradient": "linear-gradient(135deg, #6C4CF5 0%, #7C5CFF 50%, #A28BFF 100%)",
        "champagne-gradient": "linear-gradient(135deg, #FFF7E6 0%, #E2C792 55%, #B89352 100%)",
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-reverse": "marquee-reverse 38s linear infinite",
        float: "float 7s ease-in-out infinite",
        "pulse-glow": "pulse-glow 5s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "0.65", transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
