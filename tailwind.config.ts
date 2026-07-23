import type { Config } from "tailwindcss";

/**
 * Tailwind handles layout and spacing only. The design tokens — colour, type
 * scale, the border and hard-shadow system — live in app/globals.css as CSS
 * custom properties, so that components can compose them with currentColor
 * and so the print stylesheet can override them wholesale.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
