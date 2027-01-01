import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/baloo-2/latin-600.css';
import '@fontsource/baloo-2/latin-800.css';
import '@fontsource/baloo-2/latin-ext-600.css';
import '@fontsource/baloo-2/latin-ext-800.css';
import '@fontsource/comic-neue/latin-700.css';
import { App } from './App';
import './styles/lesson.css';
import './styles/shell.css';
import './styles/ux.css';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);

/* 離線使用。只有正式版、且在 https 或 localhost 才會啟用 */
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  addEventListener('load', () => { void navigator.serviceWorker.register('./sw.js'); });
}
