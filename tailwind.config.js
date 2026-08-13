/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Sunset Goa Theme
        sunset: {
          orange: '#FF6B35',
          sand: '#F7C59F',
          teal: '#2EC4B6',
          navy: '#1A1A2E',
          cream: '#FFF5F0',
        },
        // Neon Night Theme
        neon: {
          pink: '#FF006E',
          purple: '#8338EC',
          blue: '#3A86FF',
          dark: '#0D0221',
          ice: '#F0F0FF',
        },
        // Beach Vibes Theme
        beach: {
          green: '#06D6A0',
          yellow: '#FFD166',
          ocean: '#118AB2',
          shadow: '#073B4C',
          seafoam: '#F8FFE5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'Space Grotesk', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
