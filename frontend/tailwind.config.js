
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
          DEFAULT: '#C75146',
          light: '#D67D75',
          dark: '#A13C33',
        },
        secondary: {
          DEFAULT: '#345DA7',
          light: '#5C7EBC',
          dark: '#264780',
        },
        accent: {
          DEFAULT: '#E4B04A',
          light: '#EBC678',
          dark: '#BF9130',
        },
        neutral: {
          light: '#F9F7F4',
          DEFAULT: '#E5E2DF',
          dark: '#78746E',
        }
      },
    },
  },
  plugins: [],
}