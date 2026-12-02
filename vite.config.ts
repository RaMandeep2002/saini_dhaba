import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // keep three.js & friends out of the initial bundle; they load with the lazy 3D stage
        manualChunks(id) {
          if (id.includes('preload-helper') || id.includes('commonjsHelpers')) return 'vendor'
          if (!id.includes('node_modules')) return
          if (/[\\/]three[\\/]/.test(id)) return 'three'
          if (id.includes('postprocessing')) return 'post'
          if (id.includes('@react-three') || id.includes('troika') || id.includes('three-stdlib')) return 'r3f'
          if (/framer-motion|gsap|lenis/.test(id)) return 'motion'
          if (/[\\/](react|react-dom|scheduler|zustand|use-sync-external-store|@babel)[\\/]/.test(id)) return 'vendor'
        },
      },
    },
  },
})
