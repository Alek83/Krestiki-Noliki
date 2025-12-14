import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Environment variable prefix - поддержка двух префиксов
  // VITE_ - для старых проектов/общих переменных
  // KRESTIK_ - для этого проекта (крестики-нолики)
  envPrefix: ['VITE_', 'KRESTIK_'],
  
  // Build optimization
  build: {
    target: 'esnext',
    minify: 'esbuild',
    sourcemap: false, // true для отладки продакшена
    
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom']
        }
      }
    }
  },
  
  // Dev server configuration
  server: {
    port: 3000,
    open: true, // автоматически открывать браузер
    strictPort: true
  },
  
  // Preview server (для тестирования build)
  preview: {
    port: 3000,
    open: true
  }
});
