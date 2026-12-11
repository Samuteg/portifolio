import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import viteCompression from 'vite-plugin-compression'

const nodeProcess = (globalThis as { process?: { env: Record<string, string | undefined> } }).process
const analyze = nodeProcess?.env['ANALYZE'] === 'true'

export default defineConfig({
  plugins: [
    react(),
    viteCompression({ algorithm: 'brotliCompress', threshold: 1024 }),
    viteCompression({ algorithm: 'gzip', threshold: 1024 }),
    // Bundle report is opt-in (ANALYZE=true); never ship stats.html publicly.
    ...(analyze ? [visualizer({ open: false, filename: 'dist/stats.html' })] : []),
  ],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
})
