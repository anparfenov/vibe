import preact from "@preact/preset-vite";
import { defineConfig } from "vite";
import { publicDir, sitePWA } from "../shared/config/pwa";

export default defineConfig({
  publicDir,
  plugins: [preact(), sitePWA()],
});
