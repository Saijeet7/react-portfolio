import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  // Bundled into the build-time renderer, so both sides use the same copy.
  ssr: { noExternal: ["react-helmet-async", "styled-components"] },
  build: { assetsInlineLimit: 0 },
});
