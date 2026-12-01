/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: 'var(--accent)',
          light: '#d97979',
          dark: '#963b3b',
          text: 'var(--accent-text)',
          wash: 'var(--accent-wash)',
          ink: 'var(--accent-ink)',
          50: '#fff1f1',
          100: '#ffe0e0',
          200: '#ffc5c5',
          300: '#f99e9e',
          400: '#e87575',
          500: '#b74b4b',
          600: '#a33f3f',
          700: '#883434',
          800: '#702d2d',
          900: '#5d2828',
        },
        ink: {
          DEFAULT: 'var(--text-1)',
          soft: 'var(--text-2)',
          mute: 'var(--text-3)',
        },
        canvas: 'var(--background)',
        card: 'var(--surface-1)',
        card2: 'var(--surface-2)',
        line: {
          DEFAULT: 'var(--line)',
          strong: 'var(--line-strong)',
        },
        success: 'var(--success)',
        scrim: 'var(--scrim)',
        wash: 'var(--state-wash)',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(0, 0, 0, 0.28)',
        red: '0 16px 38px rgba(183, 75, 75, 0.16)',
      },
    },
  },
  plugins: [],
}