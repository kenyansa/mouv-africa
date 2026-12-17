import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    // Lets local development use VITE_CORE_URL=/api/core. Not available in production builds.
    proxy: {
      '/api/core': {
        target: 'https://app.mconnect.africa',
        rewrite: (path) => path.replace(/^\/api\/core/, '/core'),
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    testTimeout: 15_000,
    restoreMocks: true,
    unstubGlobals: true,
    // Keep tests independent of the developer's local .env files.
    env: { VITE_CORE_URL: 'https://core.test', VITE_SKEY: '' },
  },
});
