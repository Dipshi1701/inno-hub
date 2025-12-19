import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: './',
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => '/backend-php' + path,
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.error('❌ [Vite Proxy Error]', err.message)
            console.error('💡 Make sure:')
            console.error('   1. XAMPP Apache is running')
            console.error('   2. backend-php folder is in C:\\xampp\\htdocs\\')
            console.error('   3. Test: http://localhost/backend-php/api/health')
          })
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log(`➡️  [Proxy] ${req.method} ${req.url} -> ${proxyReq.path}`)
          })
          proxy.on('proxyRes', (proxyRes, req, res) => {
            const status = proxyRes.statusCode >= 200 && proxyRes.statusCode < 300 ? '✅' : '❌'
            console.log(`${status} [Proxy] ${proxyRes.statusCode} ${req.url}`)
          })
        }
      }
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['vue', 'vue-router']
        }
      }
    }
  },
  define: {
    'import.meta.env.VITE_API_BASE_URL': JSON.stringify(process.env.VITE_API_BASE_URL || '')
  }
})
