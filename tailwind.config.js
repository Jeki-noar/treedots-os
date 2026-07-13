/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#e6f7f1',
          100: '#c0eadb',
          200: '#9fdec6',
          300: '#6bcfaa',
          400: '#3dbf8e',
          500: '#1D9E75',
          600: '#17855f',
          700: '#116b4c',
          800: '#0b5238',
          900: '#063825',
        },
        navy: {
          700: '#1D3557',
          800: '#16273f',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
