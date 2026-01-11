/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/renderer/**/*.{js,jsx,ts,tsx}",
    "./src/renderer/index.html",
  ],
  theme: {
    extend: {
      colors: {
        'grok-dark': {
          '900': '#0a0a0f',
          '800': '#1a1a2e',
          '700': '#16213e',
        },
        'grok-accent': {
          '500': '#00d9ff',
          '400': '#33e0ff',
          '600': '#00b8cc',
        },
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00d9ff, 0 0 10px #00d9ff' },
          '100%': { boxShadow: '0 0 10px #00d9ff, 0 0 20px #00d9ff, 0 0 30px #00d9ff' },
        },
      },
    },
  },
  plugins: [],
}
