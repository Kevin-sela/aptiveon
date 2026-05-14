import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('framer-motion'))                               return 'motion'
          if (id.includes('lucide-react') || id.includes('react-icons')) return 'icons'
          if (id.includes('react-dom') || id.includes('react-router'))   return 'react-vendor'
          if (id.includes('node_modules/react/'))                        return 'react-vendor'
        },
      },
    },
  },
})
