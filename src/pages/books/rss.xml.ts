import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const books = (await getCollection('books', (b) => !b.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'Manish S N — Book reviews',
    description: 'Book reviews.',
    site: context.site!,
    items: books.map((b) => ({ title: `${b.data.title}, ${b.data.author} (${b.data.rating}/5)`, pubDate: b.data.date, link: `/books/${b.id}/` })),
  });
}
