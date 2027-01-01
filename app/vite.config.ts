import { defineConfig } from 'vite';
import { offline } from './offline-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({ base: './', plugins: [react(), offline()] });
