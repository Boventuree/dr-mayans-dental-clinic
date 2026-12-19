/** One green family plus white. The logo gold is used only for the logo. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        display: ['"Source Serif 4 Variable"', 'Georgia', 'serif'],
      },
      colors: {
        primary: {
          50: '#F4F9F7',
          100: '#E6F1EC',
          200: '#CCE1D8',
          300: '#9DC6B5',
          500: '#1F7A5C',
          600: '#19664D',
          700: '#14503D',
          800: '#103F31',
          900: '#0C3026',
          950: '#08211A',
        },
        ink: '#3C5249', // body text
        logo: '#D08A2C',
      },
      boxShadow: {
        card: '0 4px 18px -6px rgb(16 63 49 / 0.12)',
        lift: '0 18px 44px -14px rgb(16 63 49 / 0.22)',
      },
    },
  },
  plugins: [],
};
