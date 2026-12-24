import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      lede: z.string().optional(),
      date: z.coerce.date(),
      tags: z.array(z.string()).optional(),
      icon: z.string().default("document"),
      coverImage: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { blog };
