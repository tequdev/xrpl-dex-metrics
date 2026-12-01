import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import vike from 'vike/plugin'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), vike({ prerender: true })],
  // Mirrors the rewrite in vercel.json for local dev.
  server: {
    proxy: {
      '/data/amm-tvl': {
        target: 'https://api.xrpscan.com',
        changeOrigin: true,
        rewrite: () => '/api/v1/metrics/amm',
      },
    },
  },
})
