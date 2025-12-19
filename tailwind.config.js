/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        brand: '#7c3aed', // purple-700
        card: '#0b1220',
        card2: '#111827',
      },
      borderRadius: { '2xl':'1rem' }
    },
  },
  plugins: [],
}
