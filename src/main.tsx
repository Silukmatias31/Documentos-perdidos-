import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AuthProvider } from '@/context/AuthContext';
import { SettingsProvider } from '@/context/SettingsContext';
import './index.css';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

let deferredInstallPrompt: BeforeInstallPromptEvent | null = null;
let installPromptReady = false;

function tryPromptInstall() {
  if (!installPromptReady || !deferredInstallPrompt) return;

  const promptEvent = deferredInstallPrompt;
  deferredInstallPrompt = null;
  window.removeEventListener('pointerdown', tryPromptInstall);
  window.removeEventListener('keydown', tryPromptInstall);
  void promptEvent.prompt();
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event as BeforeInstallPromptEvent;
  window.setTimeout(() => {
    installPromptReady = true;
  }, 4000);
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  window.removeEventListener('pointerdown', tryPromptInstall);
  window.removeEventListener('keydown', tryPromptInstall);
});

window.addEventListener('pointerdown', tryPromptInstall);
window.addEventListener('keydown', tryPromptInstall);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js');
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </SettingsProvider>
  </StrictMode>
);