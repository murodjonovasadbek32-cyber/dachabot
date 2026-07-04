/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: {
          950: '#07090c',
          900: '#0d1117',
          850: '#121721',
          800: '#171d2b',
          700: '#232b3d',
          600: '#374057',
        },
        moss: {
          400: '#8fb996',
          500: '#6f9e77',
          600: '#557d5d',
        },
        clay: {
          400: '#d99a6c',
          500: '#c97f4c',
        },
        sky: {
          400: '#7ab8d9',
          500: '#4f9bc4',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'toast-in': {
          '0%': { opacity: 0, transform: 'translateX(20px) scale(0.95)' },
          '100%': { opacity: 1, transform: 'translateX(0) scale(1)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
        'fade-up': 'fade-up 0.4s ease-out both',
        'toast-in': 'toast-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
}
