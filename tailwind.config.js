/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        rose: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
        },
        romantic: {
          pink: '#fce7f3',
          rose: '#fbcfe8',
          purple: '#e9d5ff',
          lavender: '#ddd6fe',
          white: '#fefefe',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'heart-pulse': 'heart-pulse 1.2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { opacity: '0.6', filter: 'blur(8px)' },
          '100%': { opacity: '1', filter: 'blur(12px)' },
        },
        'heart-pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
      backgroundImage: {
        'gradient-romantic': 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 25%, #e9d5ff 50%, #ddd6fe 75%, #fefefe 100%)',
        'gradient-hero': 'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(251, 207, 232, 0.4), transparent 50%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(233, 213, 255, 0.3), transparent), radial-gradient(ellipse 40% 30% at 20% 70%, rgba(253, 230, 241, 0.3), transparent)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
