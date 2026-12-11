import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  root: './src',
  envDir: '../',
  publicDir: '../public',
  base: './', // Relative base so the same build works at the Capacitor root, on GitHub Pages under /OpenBadge/, and on any other subpath.
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  plugins: [
    VitePWA({
      // Registered manually in js/pwa.ts so the Android (Capacitor) build skips it.
      injectRegister: false,
      registerType: 'autoUpdate',
      manifestFilename: 'manifest.webmanifest',
      manifest: {
        id: './',
        name: 'OpenBadge',
        short_name: 'OpenBadge',
        description: 'OpenBadge - Virtual Mascot',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#181a25',
        theme_color: '#181a25',
        icons: [
          { src: 'pwa/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'pwa/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'pwa/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache everything so the installed app works fully offline. Workbox revisions each file by content hash, so changed videos are re-downloaded on update.
        globPatterns: ['**/*.{html,js,css,ico,png,svg,webp,json,webm,webmanifest}', '**/*-latin-*.woff2'],
        globIgnores: ['assets/icon-only.png', 'assets/imgs/**', 'assets/icons/**'],
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        navigateFallback: 'index.html',
      },
    }),
  ],
});
