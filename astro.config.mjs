import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://aqtech.com.ar",
  // Emit page.html instead of page/index.html so Cloudflare Pages serves
  // clean URLs (no trailing slash) with 200 instead of a directory redirect.
  build: { format: "file" },
  trailingSlash: "never",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
