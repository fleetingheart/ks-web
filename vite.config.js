import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue({ reactivityTransform: true })],
  define: {
    "import.meta.env.VITE_SITE_ORIGIN": JSON.stringify(process.env.VITE_SITE_ORIGIN || ""),
  },
  server: {
    port: 3000,
  },
  build: {
    target: "esnext",
    rollupOptions: {},
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  }
});
