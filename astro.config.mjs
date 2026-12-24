// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { legal, legalComplete } from "./src/data/legal.mjs";

// A live deploy without a complete Impressum stops here. Local and preview builds pass.
if (process.env.VERCEL_ENV === "production" && !legalComplete(legal)) {
  throw new Error("Impressum incomplete: fill src/data/legal.mjs before a production deploy.");
}

export default defineConfig({
  site: "https://www.donsystems.de",
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !/\/(impressum|datenschutz)\/$/.test(page) }),
  ],
});
