import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

export default defineConfig({
  plugins: [preact()],
  server: {
    host: true,
    allowedHosts: true,
  },
  build: {
    lib: {
      entry: 'src/index.jsx',
      name: 'SGPreisrechner',
      fileName: 'calculator',
      formats: ['iife'],
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
  test: {
    environment: 'node',
  },
});
