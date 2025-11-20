import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#edf7ff",
          100: "#d8ecff",
          200: "#b7dcff",
          300: "#85c3ff",
          400: "#4aa1ff",
          500: "#207dff",
          600: "#0a5cf5",
          700: "#0644ce",
          800: "#0838a2",
          900: "#0d347f"
        }
      }
    }
  },
  plugins: []
};

export default config;
