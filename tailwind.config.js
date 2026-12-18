/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: { DEFAULT: '#EEE6D8', light: '#F6F1E8', line: '#DCCFBA' },
        ink: { DEFAULT: '#3B2A22', soft: '#5E4A3F', muted: '#8A776B' },
        copper: { DEFAULT: '#B4532A', light: '#D9835A' },
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: { soft: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
