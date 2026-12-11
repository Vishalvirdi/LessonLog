// Colour tokens from docs/DESIGN.md. Change colours here only.
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1E3A8A', container: '#DBEAFE' },
        lplate: '#DC2626',
        surface: { DEFAULT: '#FFFFFF', variant: '#F1F5F9' },
        background: '#F8FAFC',
        outline: '#E2E8F0',
        muted: '#64748B',
        lockscreen: '#0F172A',
        status: {
          booked: '#DBEAFE',
          running: '#DCFCE7',
          done: '#F1F5F9',
          cancelled: '#FEF3C7',
          noshow: '#FEE2E2',
        },
      },
    },
  },
  plugins: [],
};
