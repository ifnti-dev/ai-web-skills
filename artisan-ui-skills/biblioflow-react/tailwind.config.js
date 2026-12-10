/** @type {import('tailwindcss').Config} */
module.exports = {
  content: {
    files: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    extension: "jsx",
  },
  theme: {
    extend: {
      colors: {
        bordeaux: {
          50: "#FAF3E9",
          900: "#1E293B",
        },
        orange: {
          500: "#F97316",
        },
        gris: {
          500: "#6B7280",
        },
      },
      fontFamily: {
        corps: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        titre: ["Merriweather", "ui-serif", "Georgia", "serif"],
      },
      spacing: {
        1: "0.25rem",
        2: "0.5rem",
        4: "1rem",
        6: "1.5rem",
      },
      borderRadius: {
        0: "0",
        2: "0.375rem",
      },
      transitionDuration: {
        rapide: "150ms",
        lente: "300ms",
      },
    },
  },
  plugins: [],
  // JIT mode and other options
  jit: {
    enabled: true,
  },
}
