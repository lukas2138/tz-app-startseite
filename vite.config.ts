import { defineConfig } from 'vite';

// Relative Basis: läuft unter https://<nutzer>.github.io/tz-app-startseite/ und lokal.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    target: 'es2022',
    chunkSizeWarningLimit: 1000,
  },
});
