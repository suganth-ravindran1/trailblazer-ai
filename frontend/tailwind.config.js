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
          dark: '#030712',      // Deep slate/black
          darker: '#090514',    // Glowing violet/black
          glass: 'rgba(15, 23, 42, 0.45)', // Premium Glassmorphism base
          primary: '#14b8a6',   // Vibrant Teal
          secondary: '#10b981', // Emerald Green
          accent: '#6366f1',    // Indigo Neon Glow
          muted: '#94a3b8',     // Muted Blue-grey
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-glow': '0 0 20px rgba(20, 184, 166, 0.15)',
        'neon-glow': '0 0 15px rgba(99, 102, 241, 0.4)',
      },
      backdropBlur: {
        'xs': '2px',
        'glass': '16px',
      }
    },
  },
  plugins: [],
}
