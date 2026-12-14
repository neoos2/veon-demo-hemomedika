// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
import { defineConfig } from "astro/config";

// GitHub Pages: сайт у підпапці — публікація збирає з --base /<репозиторій>/ (або VEON_BASE); ресурси в розмітці відносні.
export default defineConfig({
  base: process.env.VEON_BASE || "/",
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
});
