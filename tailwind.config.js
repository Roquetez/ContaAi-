/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
      },
      // cores do prototipo
      colors: {
        roxo: {
          50: "#F1F1FE",
          500: "#5B5CF0",
          600: "#4F46E5",
        },
        escuro: {
          DEFAULT: "#050A24",
          claro: "#1A2142",
        },
        fundo: "#F7F8FB",
        borda: "#E9ECF2",
        cinza: "#8A93A6",
      },
    },
  },
  plugins: [],
};
