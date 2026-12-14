import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// dev.html = entrada de desenvolvimento. O build gera um único arquivo que é copiado para ./index.html
// (é esse arquivo que o GitHub Pages publica; também funciona aberto direto no navegador).
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  server: { open: '/dev.html' },
  build: { outDir: 'dist', emptyOutDir: true, chunkSizeWarningLimit: 5000, rollupOptions: { input: 'dev.html' } },
  test: { environment: 'node' },
} as any);
