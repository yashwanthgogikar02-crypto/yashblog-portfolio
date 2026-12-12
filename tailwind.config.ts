/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#0a0a0f",
          card: "#12121a",
          border: "#1e1e2a",
          text: "#e8e8f0",
          muted: "#6b6b80",
          accent: "#00d4aa",
        },
        light: {
          bg: "#f8f9fa",
          card: "#ffffff",
          border: "#e2e8f0",
          text: "#1e293b",
          muted: "#64748b",
          accent: "#059669",
        }
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      }
    }
  }
}