import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The FreuTransfer demo calls /api/freutransfer/* on this site. In production Vercel forwards it
// (vercel.json); here the dev and preview servers do the same, so the browser stays same-origin.
const freutransferProxy = {
  '/api/freutransfer': {
    target: 'https://freutransfer.aelshafey.com',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api\/freutransfer/, '/v1'),
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: freutransferProxy },
  preview: { proxy: freutransferProxy },
});
