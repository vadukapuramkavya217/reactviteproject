/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        roadRed: '#d71920',
        roadRedDark: '#b51218',
        ink: '#101428',
        night: '#080b1d',
        muted: '#6b7280',
        line: '#eceef2',
      },
      fontFamily: {
        sans: ['Poppins', 'Arial', 'Helvetica', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 45px rgba(16, 20, 40, 0.08)',
        soft: '0 12px 30px rgba(16, 20, 40, 0.10)',
      },
      backgroundImage: {
        'hero-grid': 'linear-gradient(90deg, rgba(215,25,32,.08) 1px, transparent 1px), linear-gradient(rgba(16,20,40,.06) 1px, transparent 1px)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp .7s ease forwards',
      },
    },
  },
  plugins: [],
};
