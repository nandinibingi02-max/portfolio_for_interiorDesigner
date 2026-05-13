/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090806",
        obsidian: "#11100d",
        night: "#17130f",
        ivory: "#f8f3e8",
        pearl: "#fffaf0",
        champagne: "#d6b06a",
        antique: "#a77748",
        smoke: "#bcb4a6",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxe: "0 30px 90px rgba(0, 0, 0, 0.35)",
        glow: "0 0 60px rgba(214, 176, 106, 0.18)",
      },
      backgroundImage: {
        "gold-line": "linear-gradient(90deg, transparent, rgba(214, 176, 106, 0.95), transparent)",
      },
    },
  },
  plugins: [],
};
