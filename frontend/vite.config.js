import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        // Vite 8 transforms with Oxc (not esbuild), so the old
        // `esbuild.drop` option was ignored. Strip console/debugger
        // in the Oxc minifier instead; mangle/codegen mirror the
        // defaults of Vite's `build.minify: 'oxc'`.
        minify: {
          compress: {
            dropConsole: true,
            dropDebugger: true,
          },
          mangle: true,
          codegen: true,
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
})
