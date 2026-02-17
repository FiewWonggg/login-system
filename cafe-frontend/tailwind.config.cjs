/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#bb3a06", 
          DEFAULT: "#e7722e", 
          dark: "#020000",
        },
        background: "#ffffff", 
        text: "#1f2937",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 10px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [],
};