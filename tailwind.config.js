/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        creme: {
          50: '#FFFDF9',
          100: '#FDF8EE',
          200: '#F9EECD',
          300: '#F2DF9F',
        },
        queijo: {
          light: '#FEF3C7',
          DEFAULT: '#F59E0B',
          dark: '#D97706',
          deep: '#B45309',
        },
        fazenda: {
          light: '#92400E',
          DEFAULT: '#78350F',
          dark: '#451A03',
        },
        pasto: {
          light: '#22C55E',
          DEFAULT: '#16A34A',
          dark: '#15803D',
        }
      },
      fontFamily: {
        serif: ['"Montserrat"', 'sans-serif'],
        sans: ['"Montserrat"', 'sans-serif'],
        editorial: ['"Montserrat"', 'sans-serif'],
      },
      boxShadow: {
        'artesanal': '0 8px 30px rgba(120, 53, 15, 0.08)',
        'artesanal-lg': '0 12px 40px rgba(120, 53, 15, 0.14)',
      }
    },
  },
  plugins: [],
}
