import type { Config } from "tailwindcss";

/**
 * Tailwind handles layout and spacing only. The design tokens (colour, type,
 * the band system) live in app/globals.css as CSS custom properties because the
 * band colours depend on cascading variable overrides, which a static theme
 * cannot express.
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
