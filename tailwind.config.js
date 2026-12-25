/** @type {import('tailwindcss').Config} */
import daisyui from 'daisyui';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          DEFAULT: '#E6D9B6',
          light: '#F3ECDA',
          cream: '#FAF8F2',
          border: '#DDD0AD',
          dark: '#D4C396',
        },
        bronze: {
          DEFAULT: '#8A826D',
          dark: '#665F4D',
          light: '#A8A08B',
        },
        forest: {
          DEFAULT: '#406C48',
          deep: '#243528',
          ink: '#1A261D',
        },
        ink: {
          DEFAULT: '#1C1B18',
          muted: '#5C584D',
        },
      },
      fontFamily: {
        'abrill-fatface': ['Abril Fatface', 'serif'],
        'display': ['DM Serif Display', 'Georgia', 'serif'],
        'barlow': ['Barlow', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -15px rgba(28, 27, 24, 0.08)',
        'card': '0 4px 24px -8px rgba(138, 130, 109, 0.16)',
        'glow': '0 12px 32px -10px rgba(138, 130, 109, 0.28)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: ["light"],
    logs: false,
  },
};
