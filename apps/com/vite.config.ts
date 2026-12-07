/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Cloudflare Pages deploys apps/<app>/build
    outDir: 'build',
  },
  ssr: {
    // Bundle these into the server build so Node doesn't have to resolve
    // their CommonJS/ESM entry points at prerender time.
    noExternal: ['framer-motion', '@dave-kav/config'],
  },
  server: { port: 3000 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
  },
});
