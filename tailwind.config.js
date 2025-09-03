/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",               // Vite sẽ luôn build qua đây
    "./src/**/*.{js,ts,jsx,tsx}"  // Toàn bộ file React/TSX
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
