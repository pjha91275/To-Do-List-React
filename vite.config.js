import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Use the WASM implementation of lightningcss in the browser
  // and prevent Vite from trying to optimize the native node binding
  resolve: {
    alias: [
      { find: 'lightningcss', replacement: 'lightningcss-wasm' },
      { find: 'lightningcss/node', replacement: 'lightningcss-wasm' }
    ]
  },
  optimizeDeps: {
    // exclude the native package so Vite doesn't try to bundle it
    exclude: ['lightningcss']
  },
  plugins: [react(), tailwindcss()],
})
