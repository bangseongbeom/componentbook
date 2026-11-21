import { defineConfig } from 'waku/config';
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    resolve: {
      tsconfigPaths: true,
      dedupe: ['waku'],
    },

    optimizeDeps: {
      // Fixes @vitejs/plugin-rsc's "client component dependency is inconsistently optimized" warning.
      // `@base-ui/react` is excluded too, so it imports `@base-ui/utils` from its own dependencies.
      exclude: ['@base-ui/react', '@base-ui/utils'],
    },

    plugins: [tailwindcss(), fumadocsMdx()],
  },
});
