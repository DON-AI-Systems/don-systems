import rss from "@astrojs/rss";
import { latestPosts } from "../data/posts";

export async function GET(context) {
  const posts = await latestPosts();
  return rss({
    title: "DON AI Systems",
    description: "Was im Alltag mit AI hilft. Und was nicht.",
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.lede, pubDate: p.data.date, link: `/blog/${p.id}/` })),
    customData: "<language>de</language>",
  });
}
