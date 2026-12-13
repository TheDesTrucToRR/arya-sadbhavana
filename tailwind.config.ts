import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: "#FAF5EA", 50: "#FDFBF6", 100: "#FAF5EA", 200: "#F2E9D4", 300: "#E8DABC" },
        brand: { DEFAULT: "#0B4F4C", 700: "#083F3D", 800: "#063230", 900: "#042423", 500: "#12706C" },
        gold: { DEFAULT: "#B8923A", 300: "#D9BE7A", 400: "#C8A653", 600: "#9A7728", 700: "#7C5F1F" },
        ink: "#2A1A1D",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ["Jost", "system-ui", "sans-serif"],
      },
      letterSpacing: { luxe: "0.18em" },
    },
  },
  plugins: [],
};

export default config;
