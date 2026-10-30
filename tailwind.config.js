/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Alexandria', 'Cairo', 'Segoe UI', 'Tahoma', 'sans-serif'],
        body: ['Cairo', 'Alexandria', 'Segoe UI', 'Tahoma', 'sans-serif'],
      },
      colors: {
        harfana: {
          purple: '#5B2EFF',
          blue: '#2D9CFF',
          mint: '#1DD3B0',
          gold: '#FFC83D',
          coral: '#FF5E7E',
        },
      },
    },
  },
  plugins: [],
};
