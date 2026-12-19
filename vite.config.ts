import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';

// Hosting in a sub-folder (e.g. GitHub Pages)? Build with: BASE=/folder/ npm run build
export default defineConfig({
  base: process.env.BASE ?? '/',
  plugins: [
    react(),
    {
      name: 'spa-fallback',
      apply: 'build',
      closeBundle() {
        const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));
        // One file per page, so shared links such as /about open directly.
        for (const page of ['404', 'about', 'services', 'team', 'gallery', 'contact'])
          copyFileSync(at('./dist/index.html'), at(`./dist/${page}.html`));
      },
    },
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
