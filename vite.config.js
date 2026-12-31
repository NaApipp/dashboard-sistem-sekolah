import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    strictPort: false,
    proxy: {
      '/api': {
        target: 'https://api-ternant-v2.vercel.app',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
