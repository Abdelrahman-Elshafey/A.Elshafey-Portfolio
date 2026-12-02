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
  // The libraries go in their own files: browsers keep them cached when only the site changes.
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\/](react|react-dom|react-router|scheduler)[\/]/ },
            { name: 'i18n', test: /node_modules[\/](i18next|react-i18next|i18next-resources-to-backend)[\/]/ },
          ],
        },
      },
    },
  },
});
