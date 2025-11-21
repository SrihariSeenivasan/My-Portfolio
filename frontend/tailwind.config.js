/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        naruto: {
          orange: '#f97316', // Orange-500
          darkOrange: '#c2410c', // Orange-700
          black: '#050505',
          green: '#22c55e', // Green-500
          darkGreen: '#15803d', // Green-700
        }
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      }
    },
  },
  plugins: [],
}
