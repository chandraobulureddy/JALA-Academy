
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/JALA-Academy/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
