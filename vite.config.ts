import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const projectDir = fileURLToPath(new URL('.', import.meta.url));
const staticDir = 'static';

/**
 * La página compilada se escribe en la raíz de la carpeta (index.html + static/)
 * para que se vea tal cual con Live Server, con doble clic (file://) o en
 * GitHub Pages, sin servidor de desarrollo.
 * - Script clásico con `defer` en vez de módulo: los módulos no cargan desde file://.
 * - Sin `crossorigin`: con file:// bloquearía el CSS.
 */
function staticSite(): Plugin {
  return {
    name: 'strongest-static-site',
    apply: 'build',
    buildStart() {
      rmSync(new URL(`./${staticDir}`, import.meta.url), { recursive: true, force: true });
    },
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html
          .replace(/<script type="module" crossorigin/g, '<script defer')
          .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
    },
  };
}

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: false,
  plugins: [react(), staticSite()],
  build: {
    outDir: projectDir,
    emptyOutDir: false,
    assetsDir: staticDir,
    // Las máscaras de la intro van embebidas: con file:// el navegador no las aplicaría.
    assetsInlineLimit: (file) => (/st-gym-emblem-(mask|edge)\.png$/.test(file) ? true : undefined),
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: { format: 'iife', inlineDynamicImports: true },
    },
  },
});
