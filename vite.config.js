import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readerHebrewVariants } from './scripts/reader-hebrew-variants.mjs'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [readerHebrewVariants(), react(), tailwindcss()],
  base: '/',
  // Community has its own Next.js build; do not scan its HTML/test fixtures.
  optimizeDeps: { entries: ['index.html'] },
  resolve: { dedupe: ['react', 'react-dom'] },
  test: {
    environment: 'happy-dom',
    setupFiles: './src/test/setup.js',
    globals: true,
    include: ['src/**/*.{test,spec}.{js,jsx}'],
    exclude: ['e2e/**', 'node_modules/**', 'dist/**'],
  },
})
