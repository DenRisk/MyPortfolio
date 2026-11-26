import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Served from https://denrisk.github.io/MyPortfolio/
  base: '/MyPortfolio/',
  plugins: [react(), tailwindcss()],
})
