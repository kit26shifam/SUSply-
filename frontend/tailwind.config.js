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
        susply: {
          bg: '#050805',
          bgSecondary: '#0B110B',
          card: '#111A12',
          cardHover: '#162318',
          neon: '#39FF14',
          neonSoft: '#A3FF6F',
          neonMuted: '#24a80e',
          textMain: '#FFFFFF',
          textMuted: '#A0A8A0',
          borderSubtle: 'rgba(57, 255, 20, 0.15)',
          borderGlow: 'rgba(57, 255, 20, 0.35)',
        }
      },
      boxShadow: {
        'neon': '0 0 20px -3px rgba(57, 255, 20, 0.35)',
        'neon-strong': '0 0 35px 2px rgba(57, 255, 20, 0.55)',
        'neon-sm': '0 0 10px -2px rgba(57, 255, 20, 0.3)',
        'neon-card': '0 4px 20px -2px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(57, 255, 20, 0.15)',
        'neon-card-hover': '0 10px 30px -5px rgba(0, 0, 0, 0.9), 0 0 20px 2px rgba(57, 255, 20, 0.25)',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 10px rgba(57, 255, 20, 0.2)' },
          '100%': { boxShadow: '0 0 25px rgba(57, 255, 20, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
