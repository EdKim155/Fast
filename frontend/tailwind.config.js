/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-blue': '#1a2332',
        'snow-white': '#f8fafc',
        'frost-blue': '#3b82f6',
        'gold': '#fbbf24',
        'frost-red': '#dc2626',
      },
      fontFamily: {
        'round': ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
