import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // the design-audit tooling drops a Chrome profile in here; never watch it
      ignored: ['**/.taste-skill/**', '**/.agents/**', '**/dist/**'],
    },
  },
})
