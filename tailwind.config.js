/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        signalOrange: '#ff682c',
        siennaBronze: '#816729',
        carbon: '#202020',
        graphite: '#4d4d4d',
        slate: '#828282',
        fog: '#f5f5f5',
        mist: '#efefef',
        chalk: '#e8e8e8',
        paper: '#ffffff',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'tags': '20px',
        'cards': '8px',
        'inputs': '8px',
        'buttons': '20px',
        'navpill': '200px',
      },
      boxShadow: {
        'ambient': '0 1px 3px rgba(32, 32, 32, 0.04), 0 4px 12px rgba(32, 32, 32, 0.03)',
      }
    },
  },
  plugins: [],
}
