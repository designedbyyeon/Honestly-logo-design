import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The overview page is built straight into the repository root, next to the
// concept-0x/ pages, so GitHub Pages serves it from main without a workflow.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  build: {
    outDir: '..',
    emptyOutDir: false, // never wipe the repo root — only index.html and assets/ are written
    assetsDir: 'assets',
  },
})
