import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: '../docs/admin/cms',
    emptyOutDir: true,
    chunkSizeWarningLimit: 4000,
    rolldownOptions: {
      input: 'main.js',
      output: {
        entryFileNames: 'sveltia-cms.js',
      },
    },
  },
});
