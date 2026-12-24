// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.donsystems.de",
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !/\/(kontakt|datenschutz)\/$/.test(page) }),
  ],
});
