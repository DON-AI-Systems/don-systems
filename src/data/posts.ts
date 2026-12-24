import { getCollection, type CollectionEntry } from "astro:content";

export const latestPosts = async (): Promise<CollectionEntry<"blog">[]> =>
  (await getCollection("blog")).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
