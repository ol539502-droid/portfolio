import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5200,
    // Everything that starts with /api goes to Python.
    proxy: { '/api': 'http://127.0.0.1:5000' },
  },
})
