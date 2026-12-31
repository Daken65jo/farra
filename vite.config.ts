import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/farra/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'farra-offline-shell',
      apply: 'build',
      writeBundle({ dir }, bundle) {
        if (!dir) return;
        // The first visit loads scripts and styles before the worker takes control.
        const assets = Object.keys(bundle)
          .filter((file) => /\.(js|css|woff2)$/.test(file))
          .map((file) => './' + file);
        const worker = readFileSync('public/sw.js', 'utf8');
        writeFileSync(
          join(dir, 'sw.js'),
          worker.replace(
            '/* VITE_SHELL_ASSETS */',
            assets.map((path) => JSON.stringify(path)).join(',\n  '),
          ),
        );
      },
    },
  ],
  build: {
    target: 'es2022',
    rollupOptions: { output: { manualChunks: { validation: ['zod'] } } },
    sourcemap: false,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
