import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Separate from client chunk rewriting, debug instrumentation and static assets.
export default defineConfig({
  plugins: [react()],
  root: path.resolve(import.meta.dirname, "client"),
  envDir: import.meta.dirname,
  publicDir: false,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client/src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  build: {
    ssr: path.resolve(import.meta.dirname, "client/src/entry-server.tsx"),
    outDir: path.resolve(import.meta.dirname, "dist/ssr"),
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "entry-server.js" } },
  },
});
