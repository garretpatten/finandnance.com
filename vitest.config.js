import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.js'],
    globals: true,
    coverage: {
      /* Report every source file, not just the ones tests import, and
         enforce a floor so coverage cannot quietly erode. main.js is the
         bootstrap and assets are styles; neither is unit-testable. */
      include: ['src/**'],
      exclude: ['src/main.js', 'src/assets/**'],
      thresholds: {
        statements: 85,
        branches: 80,
        functions: 85,
        lines: 85,
      },
    },
  },
});
