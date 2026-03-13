import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        accent: {
          400: '#fb923c',
          500: '#f97316',
        },
        earth: {
          100: '#fef3c7',
          500: '#d97706',
        },
      },
      backgroundColor: {
        warm: '#fafaf8',
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        tamil: ['var(--font-tamil)'],
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in .3s ease-out',
      },
    },
  },
  plugins: [],
}

export default config
