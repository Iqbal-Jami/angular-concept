/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      boxShadow: {
        'elev': '0 6px 24px rgba(30, 64, 175, 0.12)'
      }
    },
  },
  plugins: [],
};
