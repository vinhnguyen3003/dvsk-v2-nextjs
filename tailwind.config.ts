import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      utmSpring: ["utmSpring", "sans-serif"],
      calligraphy: ["calligraphy", "sans-serif"],
      garamond: ["EB Garamond", "sans-serif"],
      oswald: "var(--font-oswald)",
    },
    extend: {
      colors: {
        blackBase: "#2B3334",
        whiteBase: "#F4F4ED",
        grayBase: "#A2AFB1",
        yellowBase: "#FDCB5A",
        greenBase: "#1DC167",
        redBase: "#FF5B42",
        blueBase: "#4ccaf4",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        slideX: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
          "100%": { transform: "scale(1)" },
        },
        zoomIn: {
          "0%": { transform: "scale(0)" },
          "50%": { transform: "scale(1.1)" },
          "100%": { transform: "scale(1)" },
        },
        float: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(10px)" },
          "100%": { transform: "translateY(0px)" },
        },
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        slideX: "slideX 100s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "slow-zoom": "slowZoom 30s linear infinite",
        "zoom-in": "zoomIn 0.8s ease-out",
        fade: "fade 1.8s ease-out",
      },
    },
    container: {
      center: true,
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
