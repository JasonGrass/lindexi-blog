import { type CollectionEntry, getCollection } from "astro:content";

export type BlogPost = CollectionEntry<"blog"> & { slug: string };

export default async function getMyBlogCollection(
  filter?: (entry: CollectionEntry<"blog">) => boolean
): Promise<BlogPost[]> {
  const posts = await getCollection("blog", filter);
  return posts.map(post => ({
    ...post,
    // Astro 的 ID 可以保留年份目录，公开文章 URL 继续使用最后一段。
    slug: post.id.slice(post.id.lastIndexOf("/") + 1),
  }));
}
