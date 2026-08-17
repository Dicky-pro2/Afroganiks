import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#eef7ef",
          100: "#d8ead9",
          200: "#afd3b4",
          300: "#84b98d",
          400: "#5d9a68",
          500: "#347543",
          600: "#215d32",
          700: "#174726",
          800: "#10371e",
          900: "#092413"
        },
        ivory: "#fbf7ef",
        cream: "#f5ecdc",
        sage: "#dfe9d6",
        gold: "#b98b3f",
        charcoal: "#17201a"
      },
      fontFamily: {
        sans: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Fraunces", "Georgia", "Cambria", "serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(16, 55, 30, 0.10)",
        lift: "0 16px 40px rgba(16, 55, 30, 0.14)"
      }
    },
  },
  plugins: [],
};

export default config;
