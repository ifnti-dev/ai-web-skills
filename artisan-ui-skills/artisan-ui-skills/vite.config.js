import tailwindcss from "tailwindcss"
import autoprefixer from "autoprefixer"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [tailwindcss(), autoprefixer()],
    },
  },
})