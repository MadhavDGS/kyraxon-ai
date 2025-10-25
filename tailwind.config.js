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
          50: '#fdf8f3',
          100: '#faeee0',
          200: '#f4d9bb',
          300: '#eec196',
          400: '#e8a871',
          500: '#d4914d', // Gold from logo
          600: '#b97a3e',
          700: '#9e632f',
          800: '#834c20',
          900: '#683511',
        },
        dark: {
          50: '#e8eaed',
          100: '#c1c6cd',
          200: '#9aa1ad',
          300: '#737c8d',
          400: '#4c576d',
          500: '#1a2332', // Navy from logo
          600: '#151c29',
          700: '#101520',
          800: '#0b0e17',
          900: '#06070e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 20px rgba(212, 145, 77, 0.5)' },
          'to': { boxShadow: '0 0 30px rgba(212, 145, 77, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}
