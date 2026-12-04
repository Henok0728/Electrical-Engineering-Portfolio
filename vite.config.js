import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path './' allows static deployment on GitHub Pages subpaths, Netlify, or Vercel without extra config.
export default defineConfig({
  plugins: [react()],
  base: './',
});
