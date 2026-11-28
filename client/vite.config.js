import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
      '/uploads': 'http://localhost:5000',
      '/Resume.pdf': 'http://localhost:5000',
      '/images': 'http://localhost:5000',
      '/Pdfs': 'http://localhost:5000',
      '/certificates': 'http://localhost:5000'
    }
  }
})
