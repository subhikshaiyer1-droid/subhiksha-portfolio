import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const hasResumePdf = fs.existsSync(path.resolve(__dirname, 'public/resume.pdf'));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.VITE_BASE_PATH || './',
  define: {
    __RESUME_AVAILABLE__: JSON.stringify(hasResumePdf),
  },
});
