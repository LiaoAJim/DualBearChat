import { defineConfig } from 'vite';

export default defineConfig({
  base: '/DualBearChat/',
  server: {
    headers: {
      'Cache-Control': 'no-cache'
    }
  }
});
