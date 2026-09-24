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
          DEFAULT: '#1CB0F6',
          dark: '#0A69C4',
          light: '#84D8FF',
        },
        gold: {
          DEFAULT: '#FFC800',
          dark: '#E5B200',
        },
        success: {
          DEFAULT: '#58CC02',
          dark: '#46A302',
        },
        surface: '#FFFFFF',
        background: '#F7F9FC',
        muted: '#777777',
        darkText: '#3C3C3C',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'duo': '0 4px 0 0 #0A69C4',
        'duo-success': '0 4px 0 0 #46A302',
        'duo-gold': '0 4px 0 0 #E5B200',
        'duo-card': '0 4px 0 0 #E5E5E5',
      }
    },
  },
  plugins: [],
}
