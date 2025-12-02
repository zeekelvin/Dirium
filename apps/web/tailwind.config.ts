import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7f1",
          100: "#d5ebdd",
          200: "#a9d7b9",
          300: "#7cc293",
          400: "#4ba96b",
          500: "#1f8a4b",
          600: "#166f3c",
          700: "#0f5930",
          800: "#0c4626",
          900: "#0a3820"
        },
        accent: {
          50: "#fff8e1",
          100: "#ffe9a8",
          200: "#ffd870",
          300: "#ffc43d",
          400: "#f9ae14",
          500: "#e49600",
          600: "#c07800",
          700: "#965a00",
          800: "#6f4200",
          900: "#4d2d00"
        }
      }
    }
  },
  plugins: []
};

export default config;
