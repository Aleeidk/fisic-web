import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('firebase') || id.includes('@firebase')) return 'vendor-firebase'
          if (id.includes('react-player')) return 'vendor-react-player'
          if (id.includes('mathjs')) return 'vendor-mathjs'
          if (id.includes('@material-tailwind') || id.includes('@floating-ui')) return 'vendor-ui'
          if (id.includes('react-router') || id.includes('@remix-run')) return 'vendor-router'
          if (
            id.includes('/react/') ||
            id.includes('react-dom') ||
            id.includes('scheduler')
          ) {
            return 'vendor-react'
          }
          return 'vendor'
        },
      },
    },
  },
})
