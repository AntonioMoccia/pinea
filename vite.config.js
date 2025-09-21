import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // ascolta su tutti gli IP (0.0.0.0)
    port: 5173, // puoi cambiare la porta se vuoi
    strictPort: false, // se la porta è occupata, prende la successiva libera
  },
});
