import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './' zodat de build ook vanuit een submap of als artifact werkt
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
