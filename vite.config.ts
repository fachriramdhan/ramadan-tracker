import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import { defineConfig, loadEnv } from "vite";
import { VitePWA } from "vite-plugin-pwa";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      tailwindcss(),

      VitePWA({
        registerType: "autoUpdate",

        devOptions: {
          enabled: false, // ⛔ MATIKAN untuk production
        },

        includeAssets: ["pwa-192x192.png", "pwa-512x512.png"],

        manifest: {
          id: "/", // ✅ WAJIB
          name: "Finance Dashboard",
          short_name: "FinanceApp",
          description: "Aplikasi Keuangan Modern",
          theme_color: "#7c3aed",
          background_color: "#ffffff",
          display: "standalone",
          start_url: "/",
          orientation: "portrait",

          icons: [
            {
              src: "/pwa-192x192.png",
              sizes: "192x192",
              type: "image/png",
              purpose: "any",
            },
            {
              src: "/pwa-512x512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "any",
            },
          ],
        },
      }),
    ],

    define: {
      "process.env.GEMINI_API_KEY": JSON.stringify(env.GEMINI_API_KEY || ""),
    },

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    server: {
      hmr: process.env.DISABLE_HMR !== "true",
    },

    build: {
      outDir: "dist",
      emptyOutDir: true,
    },
  };
});
