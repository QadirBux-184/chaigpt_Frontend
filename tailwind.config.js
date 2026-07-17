/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: 'class',
  theme: {
    screens: {
      xs: '320px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        cafe: {
          primary: '#C67C4E',
          secondary: '#2D1B0E',
          accent: '#F5E6D3',
          text: '#1A1A1A',
          bg: '#FFF8F3',
        },
        dark: {
          primary: '#FF6B35',
          secondary: '#1A1A2E',
          accent: '#E94560',
          text: '#FFFFFF',
          bg: '#16213E',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['"Dancing Script"', 'cursive'],
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #C67C4E, #2D1B0E)',
        'vibrant-gradient': 'linear-gradient(135deg, #FF6B35, #E94560)',
        'sunset-gradient': 'linear-gradient(135deg, #F12711, #F5AF19)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
        pulseSlow: 'pulseSlow 2s infinite ease-in-out',
      },
    },
  },
  plugins: [],
}
