import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { publicDir, sitePWA } from "../shared/config/pwa";

export default defineConfig({
  publicDir,
  plugins: [vue(), sitePWA()],
});
