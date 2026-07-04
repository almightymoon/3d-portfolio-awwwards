import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    port: 9000,
  },
  preview: {
    port: 9000,
    host: "127.0.0.1",
    strictPort: true,
    allowedHosts: ["athariqbal.com", "www.athariqbal.com", "localhost"],
  },
});
