import { defineConfig } from "vite";
import { optimizedImagesPlugin } from "./scripts/optimized-images.mjs";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { seoBuildPlugin, seoPreviewPlugin } from "./scripts/seo-build.mjs";

export default defineConfig({
  plugins: [
    optimizedImagesPlugin(),
    react(),
    tailwindcss(),
    seoBuildPlugin(),
    seoPreviewPlugin(),
  ],
});