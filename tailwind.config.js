/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        parlor: {
          blush: "#fdf2f8",
          gold: "#d4af37",
          burgundy: "#800020",
          offwhite: "#fafafa",
          dark: "#1a1a1a",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Playfair Display", "serif"],
        signature: ['"Great Vibes"', "cursive"],
      },
    },
  },
  plugins: [],
};
