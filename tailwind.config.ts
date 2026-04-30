import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: "#0b0d12",
          panel: "#11141b",
          elevated: "#161a23",
        },
        border: {
          subtle: "#1f2430",
        },
        accent: {
          DEFAULT: "#7c5cff",
          soft: "#a895ff",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
