module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
    autoprefixer: {}, // ◄ Vite is crashing right here because this module isn't installed!
  },
}