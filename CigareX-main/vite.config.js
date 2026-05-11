import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    // Rely on Vite defaults completely right now as manualChunks is causing V8 OOM errors during chunk computation in node v24
  },
})
