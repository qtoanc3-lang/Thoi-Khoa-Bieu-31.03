import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

/**
 * Keeps root index.html pointing at ./public/gh-pages.{js,css} so GitHub Pages
 * branch deployment works without a build step, while Vite dev & build compile
 * directly from /src/main.tsx so updates are always immediate and never stale.
 */
function directSrcEntryPlugin(): Plugin {
  return {
    name: 'direct-src-entry',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace(/<link[^>]*href="\.\/public\/gh-pages\.css[^"]*"[^>]*\/?>/i, '')
          .replace(
            /<script[^>]*src="\.\/public\/gh-pages\.js[^"]*"[^>]*><\/script>/i,
            '<script type="module" src="/src/main.tsx"></script>',
          );
      },
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [directSrcEntryPlugin(), react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
