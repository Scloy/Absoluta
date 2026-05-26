/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          'bg': '#FAFAFA',
          'brown': '#4A3832',
          'gold': '#CDA26F',
          'pearl': '#EADAC2',
          'shadow': '#362925',
        }
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Montserrat', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        premium: '0.15em',
      }
    },
  },
  plugins: [],
}
