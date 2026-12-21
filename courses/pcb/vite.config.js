import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    // KaTeX + tüm ders verisi tek uygulama paketinde; gzip sonrası ~250 KB.
    chunkSizeWarningLimit: 1000,
  },
});
