import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// ⚡ خلي بالك: لازم تضيفي react كـ plugin
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/IT-Ticketing/', // 👈 مهم: نفس اسم الريبو بتاعك بالظبط
})
