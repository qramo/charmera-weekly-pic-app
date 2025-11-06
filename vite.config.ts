import { defineConfig } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        popup: path.resolve(__dirname, 'src/popup/popup.html'),
        background: path.resolve(__dirname, 'src/background.ts')
      },
      output: {
        entryFileNames: (chunk) => {
          if (chunk.name === 'background') return 'background.js';
          return 'popup/[name].js';
        },
        assetFileNames: (assetInfo) => {
          const htmlFile = assetInfo.name === 'src/popup/popup.html';
          return htmlFile ? 'popup/popup.html' : 'assets/[name][extname]';
        }
      }
    }
  },
  publicDir: 'public'
});
