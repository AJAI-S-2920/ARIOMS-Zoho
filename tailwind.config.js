/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#1d4ed8',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#0f172a',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(37,99,235,0.12), 0 20px 60px rgba(37,99,235,0.2)',
      },
    },
  },
  plugins: [],
};
