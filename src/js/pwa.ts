import { Capacitor } from '@capacitor/core';

export function setupPwa(): void {
  if (Capacitor.isNativePlatform() || !import.meta.env.PROD) return;

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((error) => {
      console.warn('Service worker registration failed', error);
    });
  }

  navigator.storage?.persist?.().catch(() => { });
}
