/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        blue: "#2563EB",
        "dark-blue": "#163B72",
        ink: "#28212A",
        muted: "#77717A",
        blush: "#F7FAFF",
      },
      boxShadow: {
        soft: "0 18px 54px rgba(22, 59, 114, 0.09)",
      },
      fontFamily: {
        sans: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
