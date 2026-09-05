/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sphere: {
          blue: '#2874f0',
          blueDark: '#1a5bc4',
          yellow: '#ffe500',
          orange: '#fb641b',
          orangeDark: '#e55610',
          green: '#388e3c',
          greenDark: '#2e7d32',
          surface: '#f1f3f6',
          border: '#e0e0e0',
          dark: '#212121',
          grayText: '#878787'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.12)',
        'nav': '0 2px 4px 0 rgba(0,0,0,.15)',
        'modal': '0 20px 25px -5px rgba(0, 0, 0, 0.25), 0 10px 10px -5px rgba(0, 0, 0, 0.1)'
      }
    },
  },
  plugins: [],
}
