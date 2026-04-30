/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        sky: {
          400: "#38BDF8",
          300: "#7DD3FC",
        },
        amber: {
          500: "#F59E0B",
        }
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}