/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444', // Main Medical Red
          600: '#dc2626', // Urgent Crimson
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        heal: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0284c7', // Calming Medical Blue
          600: '#0369a1',
          700: '#075985',
          800: '#0c4a6e',
          900: '#0a354f',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Open Sans', 'Helvetica Neue', 'sans-serif'],
        arabic: ['Cairo', 'Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
