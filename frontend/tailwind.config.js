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
          50: '#effaf3',
          100: '#d9f2e3',
          200: '#b7e4ca',
          300: '#86ceaa',
          400: '#52b383',
          500: '#2e9666',
          600: '#217a54',
          700: '#1b6245',
          800: '#174e38',
          900: '#14402f',
          950: '#0b241b',
        },
        accent: {
          light: '#fde047', // Vibrant Yellow
          DEFAULT: '#eab308',
          dark: '#ca8a04',
        },
        earth: {
          light: '#d2b48c', // Tan
          DEFAULT: '#8b4513', // SaddleBrown
          dark: '#5d2e0d',
        },
        sky: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
          light: '#e0f2fe',
          DEFAULT: '#0ea5e9',
          dark: '#0369a1',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'eco-pattern': "url('https://www.transparenttextures.com/patterns/leaf.png')",
      },
      boxShadow: {
        'eco': '0 10px 25px -5px rgba(46, 150, 102, 0.1), 0 8px 10px -6px rgba(46, 150, 102, 0.1)',
        'eco-hover': '0 20px 25px -5px rgba(46, 150, 102, 0.2), 0 10px 10px -5px rgba(46, 150, 102, 0.1)',
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
