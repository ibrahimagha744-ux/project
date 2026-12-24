/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8F7F4',
        forest: {
          DEFAULT: '#1A2421',
          soft: '#2A3833',
        },
        slate: {
          body: '#4A5552',
        },
        sand: {
          DEFAULT: '#C8B9A6',
          light: '#EFEAE2',
          faint: '#F3F0EA',
        },
        hairline: '#E2DDD5',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontFeatureSettings: {
        tnum: '"tnum", "lnum"',
      },
    },
  },
  plugins: [],
};
