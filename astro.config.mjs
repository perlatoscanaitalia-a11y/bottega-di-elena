import imageSeo from './scripts/image-seo-build.mjs';
import { defineConfig } from "astro/config";
import { buildSearch } from "./scripts/search.mjs";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://bottegadielena.it",
  output: "static",
  integrations: [
    {
      name: "elena-search",
      hooks: { "astro:build:done": ({ dir }) => buildSearch(dir) },
    },
    sitemap({ filter: (page) => !/\/(?:404|privacy)\/?$/.test(page) }),
    imageSeo(),
  ],
});
