import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { config } from "dotenv";

config();

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/OpAll': {
        target: 'https://tf.newgensoftware.net',
        changeOrigin: true,
        secure: false,
      },
      '/DocProcessingServlets': {
        target: 'https://tf.newgensoftware.net',
        changeOrigin: true,
        secure: false,
      },
      '/run-rules': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        secure: false,
      }
    }
  },
  chunkSizeWarningLimit: 1000,
  build: {
    rollupOptions: {
      output: {
        entryFileNames: "assets/[name].[hash].js",
        chunkFileNames: "assets/[name].[hash].js",
        assetFileNames: "assets/[name].[hash].[ext]",
      },
    },
  },

  optimizeDeps: {
    exclude: ["lucide-react"],
  },
  define: {
    "process.env": process.env,
  },
  base: "/Login",
});
