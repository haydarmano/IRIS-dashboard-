/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        iris: {
          50: '#f0f4ff',
          100: '#dde6ff',
          200: '#c3d1ff',
          300: '#9eb2ff',
          400: '#7388fd',
          500: '#4e5ff8',
          600: '#3a42ed',
          700: '#2f33d3',
          800: '#282dab',
          900: '#272c87',
          950: '#191b54',
        },
      },
    },
  },
  plugins: [],
};

