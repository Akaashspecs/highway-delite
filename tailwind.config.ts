/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",
        secondary: "#9333EA",
        accent: "#F59E0B",
        dark: "#0F172A",
        light: "#F1F5F9",
        pearlWhite: "#F9F9F9",
        yellow: "#FFD643",
        offWhite: "#F0F0F0",
        darkGray: "#D6D6D6",
      },
    },
  },
  plugins: [],
};
