/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e0f2ff',
          100: '#b3daff',
          200: '#80c2ff',
          300: '#4da9ff',
          400: '#1a91ff',
          500: '#0077e6',
          600: '#005bb4',
          700: '#004182',
          800: '#002650',
          900: '#000c20',
        },
      },
    },
  },
  plugins: [],
}
