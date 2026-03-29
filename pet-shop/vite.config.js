import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/qwt1/pet-shop/', // تحديث المسار الأساسي ليعمل مع GitHub Pages
  server: {
    port: 3000,
    host: true
  }
})
