import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#F5F4EF",
          100: "#E7EDE7",
          200: "#C9D7CC",
          300: "#A9C0AE",
          400: "#7FA087",
          500: "#52785E",
          600: "#3A654A",
          700: "#2D6044",
          800: "#244C38",
          900: "#173D2B",
          950: "#0E2A1D"
        },
        ivory: "#E7D9B9",
        cream: "#F5F4EF",
        sage: "#DDE2DB",
        gold: "#B38A42",
        charcoal: "#202520"
      },
      fontFamily: {
        sans: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        editorial: ["DM Serif Display", "Georgia", "Cambria", "serif"]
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
