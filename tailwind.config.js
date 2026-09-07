/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './js/*.js'],
  theme: {
    extend: {
      colors: {
        navy: '#0F172A',
        primary: '#2563EB',
        accent: '#06B6D4',
        'off-white': '#F8FAFC',
        'card': '#FFFFFF',
        'text-dark': '#1E293B',
        'border-light': '#CBD5E1',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
