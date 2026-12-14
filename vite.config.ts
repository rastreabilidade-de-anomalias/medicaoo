import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Gera um único index.html em docs/ — funciona no GitHub Pages e também abrindo o arquivo localmente.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: { outDir: 'docs', emptyOutDir: true, chunkSizeWarningLimit: 5000 },
  test: { environment: 'node' },
} as any);
