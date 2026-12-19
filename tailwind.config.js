/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stonebg: '#F7F8F5',
        stonesubtle: '#F0F2EC',
        borderline: '#E2E6DF',
        forest: {
          DEFAULT: '#134E3A',
          hover: '#0E3B2C',
          soft: '#E7F2EE',
          border: '#B7DEC9'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      }
    }
  },
  plugins: []
};
