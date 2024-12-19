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
      sans: ["var(--font-utmSpring)", "sans-serif"],
      thuPhap: ["var(--font-thuPhap)", "serif"],
      garamond: ["EB Garamond", "serif"],
    },
    extend: {},
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
