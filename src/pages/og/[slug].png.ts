import type { APIRoute, GetStaticPaths } from 'astro';
import { config } from '../../config';
import { renderOg, type OgInput } from '../../utils/og';
import { formatDate, getPosts, sectionTag } from '../../utils/posts';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  const fallback: OgInput = { title: config.siteName, description: config.tagline, tag: 'AI RESEARCH' };
  const pages: Record<string, OgInput> = {
    publications: { title: 'Publications', description: 'Papers on forgetting, breaking and translating.', tag: 'S K DEERAJ' },
    cv: { title: 'Curriculum vitae', description: 'Research, experience, publications and projects.', tag: 'S K DEERAJ' },
    contact: { title: 'Say hello', description: 'Email is best. Any of seven languages will do.', tag: 'S K DEERAJ' },
    updates: { title: 'Updates', description: 'Papers, talks and changes of address.', tag: 'S K DEERAJ' },
    blog: { title: config.blogName, description: 'Research notes and creative writing.', tag: 'BLOG' },
  };
  return [
    { params: { slug: 'default' }, props: { card: fallback } },
    ...Object.entries(pages).map(([slug, card]) => ({ params: { slug }, props: { card } })),
    ...posts.map((post) => ({
      params: { slug: post.id },
      props: {
        card: {
          title: post.data.title,
          description: post.data.description,
          tag: sectionTag(post),
          date: formatDate(post.data.pubDate),
        } satisfies OgInput,
      },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props['card'] as OgInput);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
