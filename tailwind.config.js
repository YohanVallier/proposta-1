/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F5F0',
        surface: '#FFFFFF',
        ink: '#0B0B0D',
        muted: '#5E5B55',
        bronze: {
          DEFAULT: '#664D3A',
          dark: '#4F3B2C',
          light: '#8B705B',
          soft: '#EFEBE4',
        },
        hairline: '#E6E2DA',
        offer: '#A61C1C',
      },
      fontFamily: {
        display: ['"Sofia Sans Extra Condensed"', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
