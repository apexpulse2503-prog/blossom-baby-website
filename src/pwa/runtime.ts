export type InstallPromptEvent = Event & {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

let installPrompt: InstallPromptEvent | null = null;

export function preparePWA() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event as InstallPromptEvent;
    window.dispatchEvent(new CustomEvent('blossom-pwa-install-ready'));
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    window.dispatchEvent(new CustomEvent('blossom-pwa-installed'));
  });

  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js');
  });
}

export async function requestPWAInstall() {
  if (!installPrompt) return 'unavailable' as const;
  await installPrompt.prompt();
  const choice = await installPrompt.userChoice;
  if (choice.outcome === 'accepted') installPrompt = null;
  return choice.outcome;
}
