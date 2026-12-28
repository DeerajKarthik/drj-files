import { getCollection, type CollectionEntry } from 'astro:content';
import { sections, type SectionKey } from '../config';
import { readingTime } from './readingTime';
import { slugify } from './slug';
import { href } from './paths';

export type Post = CollectionEntry<'writing'>;

/** All publishable posts, newest first. Drafts show in dev only. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const postHref = (post: Post): string => href(`/writing/${post.id}`);
export const postMinutes = (post: Post): number => readingTime(post.body);
export const sectionTag = (post: Post): string => sections[post.data.section].tag;

/** Featured posts first, then the rest, each group newest first. */
export function orderForGrid(posts: Post[]): Post[] {
  return [...posts.filter((p) => p.data.featured), ...posts.filter((p) => !p.data.featured)];
}

export function postsInSection(posts: Post[], key: SectionKey): Post[] {
  return posts.filter((p) => p.data.section === key);
}

export interface TagInfo {
  tag: string;
  slug: string;
  count: number;
}

export function collectTags(posts: Post[]): TagInfo[] {
  const counts = new Map<string, { tag: string; count: number }>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugify(tag);
      const entry = counts.get(slug);
      counts.set(slug, { tag: entry?.tag ?? tag, count: (entry?.count ?? 0) + 1 });
    }
  }
  return [...counts.entries()]
    .map(([slug, { tag, count }]) => ({ tag, slug, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function postsWithTag(posts: Post[], slug: string): Post[] {
  return posts.filter((p) => p.data.tags.some((t) => slugify(t) === slug));
}

const monthFmt = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
export const formatMonth = (d: Date): string => monthFmt.format(d).replace('Sept', 'Sep');

const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (d: Date): string => dateFmt.format(d);
export const isoDate = (d: Date): string => d.toISOString().slice(0, 10);
