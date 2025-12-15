import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      utmSpring: ["utmSpring", "sans-serif"],
      calligraphy: ["calligraphy", "sans-serif"],
      garamond: ["EB Garamond", "sans-serif"],
      oswald: "var(--font-oswald)",
    },
    extend: {
      fontSize: {
        responsive: "calc(10px + 1vw)",
      },
      lineHeight: {
        responsive: "calc(1rem + 2vw)",
      },
      backgroundImage: () => ({
        "gradient-radial-to-tr":
          "radial-gradient(115% 90% at 0% 100%, var(--tw-gradient-stops))",
        "gradient-radial-to-tl":
          "radial-gradient(115% 90% at 100% 100%, var(--tw-gradient-stops))",
        "gradient-radial-to-br":
          "radial-gradient(90% 115% at 0% 0%, var(--tw-gradient-stops))",
        "gradient-radial-to-bl":
          "radial-gradient(90% 115% at 100% 0%, var(--tw-gradient-stops))",
        "gradient-radial-to-middle":
          "radial-gradient(104.22% 102.82% at 50% 0%, var(--tw-gradient-stops))",
        "selected-gradient":
          "linear-gradient(to bottom, #6B0E01 0%, #9E2502 33%, #C71D02 66%, #D11B02 100%)", // Gradient cho nút được chọn
      }),
      colors: {
        blackBase: "#2B3334",
        whiteBase: "#F4F4ED",
        grayBase: "#A2AFB1",
        yellowBase: "#FDCB5A",
        greenBase: "#1DC167",
        redBase: "#FF5B42",
        blueBase: "#4ccaf4",

        red500: "#BF0D0D",
        red700: "#6B0E01",

        neutral200: "#BEC7C8",
        neutral100: "#D9DFE0",
        neutral500: "#6B7F82",
        neutral700: "#404C4E",

        primary: "#6B0E01",
        "primary-100": "#E16857",
        "primary-300": "#A63B2C",

        warning50: "#FFFBE8",
        warning100: "#F6DFA9",
        warning500: "#D39400",
        warning600: "#A97600",

        danger300: "#DB6C73",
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
