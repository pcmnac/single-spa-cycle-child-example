import { defineConfig } from 'vitest/config';

// `vite build` bundles the child application as a single ES module (`dist/cycle-child-example.js`) that
// exports the single-spa lifecycles. Everything is bundled; nothing is left external.
export default defineConfig({
  oxc: { jsx: { runtime: 'classic' } },
  build: {
    lib: {
      entry: 'src/index.js',
      formats: ['es'],
      fileName: () => 'cycle-child-example.js',
    },
    sourcemap: true,
  },
  test: { environment: 'jsdom' },
});
