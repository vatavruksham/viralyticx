/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f59e0b',
          light: '#fbbf24',
          dark: '#b45309',
        },
        secondary: {
          DEFAULT: '#fb7185',
          light: '#fda4af',
          dark: '#e11d48',
        },
        surface: {
          DEFAULT: '#130d0a',
          50: '#130d0a',
          100: '#1e1510',
          200: '#2c2018',
          300: '#40301f',
        },
        ink: {
          DEFAULT: '#fdf5ea',
          soft: '#d9c3a8',
          muted: '#a1907a',
        },
      },
      fontFamily: {
        display: ['Oxanium', 'system-ui', 'sans-serif'],
        sans: ['Red Hat Text', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.4), 0 12px 32px rgba(245,158,11,0.10)',
        'card-hover': '0 10px 40px rgba(245,158,11,0.22)',
        glow: '0 0 28px rgba(245,158,11,0.45)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'slide-deck': 'slideDeck 0.6s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 18px rgba(245,158,11,0.35)' },
          '50%': { boxShadow: '0 0 32px rgba(245,158,11,0.65)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideDeck: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
