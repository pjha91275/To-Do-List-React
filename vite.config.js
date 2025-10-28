import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({

  resolve: {
    alias: [
      { find: 'lightningcss', replacement: 'lightningcss-wasm' },
      { find: 'lightningcss/node', replacement: 'lightningcss-wasm' }
    ]
  },
  optimizeDeps: {
    exclude: ['lightningcss']
  },
  plugins: [react(), tailwindcss()],
})
