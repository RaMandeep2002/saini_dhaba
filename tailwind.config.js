/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#1B1A3A',
        charcoal: '#141414',
        turmeric: '#F2B705',
        tandoor: '#E8662A',
        maroon: '#7A1F2B',
        cream: '#F6EAD7',
        mustard: '#7C9A2E',
        veg: '#1E9E4A',
        nonveg: '#D23A2F',
      },
      fontFamily: {
        display: ['"Yatra One"', 'Georgia', 'serif'],
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
        gurmukhi: ['"Baloo Paaji 2"', '"Noto Sans Gurmukhi"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(242,183,5,.35), 0 0 2px rgba(242,183,5,.6)',
        ember: '0 10px 40px -10px rgba(232,102,42,.55)',
      },
    },
  },
  plugins: [],
}
