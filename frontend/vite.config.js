import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite is the tool that runs/builds our React app.
// The "proxy" sends every request that starts with /api to the Express backend,
// so in the React code we can simply write fetch('/api/events').
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:5000' },
  },
});
