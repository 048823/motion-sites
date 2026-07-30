/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Helvetica Now Text"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        cream: '#ffffff',
        line: 'rgba(0, 0, 0, 0.1)',
        ink: '#171c18',
        moss: '#24401f',
      },
    },
  },
  plugins: [],
}
