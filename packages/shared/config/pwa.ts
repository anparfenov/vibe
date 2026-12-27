import { fileURLToPath } from "node:url";
import { VitePWA } from "vite-plugin-pwa";

export const publicDir = fileURLToPath(new URL("../public", import.meta.url));

export function sitePWA() {
  return VitePWA({
    registerType: "autoUpdate",
    includeAssets: ["favicon.svg", "icons/*.png"],
    manifest: {
      name: "Andrey Parfenov",
      short_name: "Andrey",
      description: "Andrey Parfenov’s CV, work experience and skills.",
      theme_color: "#176e66",
      background_color: "#f5f1ea",
      display: "standalone",
      start_url: "/",
      icons: [
        { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        {
          src: "/icons/maskable-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    },
  });
}
