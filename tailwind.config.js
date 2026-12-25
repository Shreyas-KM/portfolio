/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Albert Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: '#F2EDE4',
        alabaster: '#F9F6F0',
        stone: '#E5DDD0',
        rule: '#C6BCA9',
        ink: '#171614',
        umber: '#575046',
        pine: '#191D18',
        pineSoft: '#252B23',
        vermilion: '#B83B24',
        vermilionDeep: '#8F2A18',
        moss: '#21543D',
        ochre: '#A86E1D',
      },
    },
  },
  plugins: [],
}
