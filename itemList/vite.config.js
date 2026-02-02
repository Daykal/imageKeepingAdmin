import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 5165,
    strictPort: true,

    allowedHosts: [
      "localhost",
      "127.0.0.1"
    ],
 
    proxy: {
      '/api': 'http://127.0.0.1:3001'
    },
    changeOrigin: true,
  },
});
