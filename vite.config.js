import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/meridian/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        watches: resolve(__dirname, 'watches.html'),
        atelier: resolve(__dirname, 'atelier.html'),
        journal: resolve(__dirname, 'journal.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
