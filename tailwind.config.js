/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'karate-green': '#0F4D0F',
        'karate-dark': '#0A3A0A',
        'karate-light': '#1A5C1A',
      },
    },
  },
  plugins: [],
}