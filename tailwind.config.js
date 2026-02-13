/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "primary": "#f2d00d", // Default primary (yellow)
        "primary-blue": "#135bec",
        "brand-blue": "#0066ff",
        "gold": "#D4AF37",
        "gold-muted": "#AA8E2E",
        "background-light": "#f8f8f5",
        "background-dark": "#0a0c10", // Default dark
        "surface-dark": "#161b2a",
        "card-dark": "#1f1f1f",
        "nav-bg": "#111111",
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
        "body": ["Plus Jakarta Sans", "sans-serif"],
        "stencil": ["Stardos Stencil", "serif"],
      },
      borderRadius: {
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
}
