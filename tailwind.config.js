/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0B1437',
          800: '#111C44',
          700: '#1B254B',
          600: '#24315E',
          500: '#2A386D',
        },
        brand: {
          300: '#99A2FF',
          400: '#868CFF',
          500: '#7551FF',
          600: '#4318FF',
          700: '#3311DB',
        },
        horizonGray: {
          100: '#F4F7FE',
          200: '#E9EDF7',
          300: '#D0D7DE',
          400: '#A3AED0',
          500: '#707EAE',
          600: '#2B3674',
          700: '#1B2559',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
        'brand-gradient': 'linear-gradient(135deg, #868CFF 0%, #4318FF 100%)',
        'glow-gradient': 'radial-gradient(circle, rgba(117,81,255,0.25) 0%, rgba(11,20,55,0) 70%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'brand-glow': '0 0 25px rgba(117, 81, 255, 0.45)',
        'card-glow': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};
