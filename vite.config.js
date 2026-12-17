import { readFileSync } from "node:fs";
import { PAGE_META } from "./src/content/metadata.js";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "static-route-preview",
      configurePreviewServer(server) {
        const routes = new Set(
          Object.values(PAGE_META).map((p) => new URL(p.canonical).pathname),
        );
        routes.delete("/404");
        server.middlewares.use((req, res, next) => {
          const path = new URL(req.url, "http://localhost").pathname;
          if (path === "/portrait-studio" || path === "/portrait-studio.html") {
            req.url = "/portrait-studio.html";
            return next();
          }
          if (routes.has(path) || path === "/index.html") return next();
          if (path.endsWith("/") && routes.has(path.slice(0, -1))) {
            res.writeHead(308, { Location: path.slice(0, -1) });
            return res.end();
          }
          if (path.includes(".") && !path.endsWith(".html")) return next();
          if (path.endsWith(".html") && routes.has(path.slice(0, -5)))
            return next();
          res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
          res.end(readFileSync("dist/404.html"));
        });
      },
    },
  ],

  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/__tests__/setup.js"],
  },

  build: {
    copyPublicDir: false,
    manifest: true,
    target: "es2020",
    // Prerendered route markup must be styled before any JS runs.
    cssCodeSplit: false,
    cssMinify: true,
    chunkSizeWarningLimit: 1000,
    // Report both gzip and brotli sizes so you can verify host compression
    reportCompressedSize: true,

    rollupOptions: {
      output: {
        manualChunks(id) {
          // Normalize to forward slashes for cross-platform matching
          const normalId = id.replace(/\\/g, "/");

          // ── Three.js core — largest chunk, must be isolated ──
          if (normalId.includes("/node_modules/three/")) {
            return "three-vendor";
          }

          // ── React Three Fiber ──
          if (normalId.includes("/node_modules/@react-three/fiber/")) {
            return "three-r3f";
          }

          // ── React core ──
          if (
            normalId.includes("/node_modules/react/") ||
            normalId.includes("/node_modules/react-dom/") ||
            normalId.includes("/node_modules/react-router")
          ) {
            return "react-vendor";
          }

          // ── Framer Motion ──
          if (
            normalId.includes("/node_modules/framer-motion/") ||
            normalId.includes("/node_modules/motion-dom/") ||
            normalId.includes("/node_modules/motion-utils/")
          ) {
            return "motion-vendor";
          }

          // ── Icons ──
          if (normalId.includes("/node_modules/react-icons/")) {
            return "icons-fa";
          }
          if (normalId.includes("/node_modules/lucide-react/")) {
            return "icons-lucide";
          }
        },
      },
    },
  },
});
