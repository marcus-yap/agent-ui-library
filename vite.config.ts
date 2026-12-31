import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          if (id.includes('/src/data/items/') || id.includes('/src/data/patternEnrichment')) return 'catalog-data';
          if (id.includes('/src/data/')) return 'library-data';
          if (id.includes('/src/demos/')) return 'demos';
        },
      },
    },
  },
});
