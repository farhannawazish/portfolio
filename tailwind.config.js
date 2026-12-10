/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F3',
        charcoal: '#121212',
        cardLight: '#FFFFFF',
        cardDark: '#1C1C1F',
        ink: '#111827',
        inkLight: '#F4F4F5',
        amberAccent: '#F59E0B',
        mustard: '#FACC15',
        mint: '#34D399',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        brutal: '4px 4px 0px #111827',
        'brutal-dark': '4px 4px 0px #F4F4F5',
        'brutal-sm': '2px 2px 0px #111827',
        'brutal-sm-dark': '2px 2px 0px #F4F4F5',
      },
    },
  },
  plugins: [],
};
