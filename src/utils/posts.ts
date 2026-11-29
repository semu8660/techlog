import { getCollection, type CollectionEntry } from 'astro:content';
export type Post = CollectionEntry<'blog'>;
export async function getAllPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
export const published = (posts: Post[]) => posts.filter((p) => !p.data.draft);
export const categoriesOf = (posts: Post[]) => [...new Set(posts.map((p) => p.data.category))];
export const tagsOf = (posts: Post[]) => [...new Set(posts.flatMap((p) => p.data.tags))];
export const catUrl = (c: string) => `/category/${encodeURIComponent(c)}/`;
export const tagUrl = (t: string) => `/tag/${encodeURIComponent(t)}/`;
export const fmtDate = (d: Date) => d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });
