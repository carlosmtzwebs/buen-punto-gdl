/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,ts}', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        ink: '#0B2D5B',
        navy: '#0B2D5B',
        orange: '#FF8C1A',
        paper: '#F2F4F7',
        steel: '#374151'
      },
      fontFamily: {
        sans: ['Calibri', 'Carlito', 'Arial', 'sans-serif'],
        display: ['Calibri', 'Carlito', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};
