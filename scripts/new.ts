// Usage: npm run new -- post "My title"
//        npm run new -- book "Book title" --author "Name" [--rating 4]
import { existsSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    author: { type: 'string', default: 'TODO' },
    rating: { type: 'string', default: '3' },
  },
});
const [kind, title] = positionals;
if (!['post', 'book'].includes(kind) || !title) {
  console.error('Usage: npm run new -- post "Title"\n       npm run new -- book "Title" --author "Name" [--rating 4]');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');
const dir = kind === 'post' ? 'blog' : 'books';
const path = `src/content/${dir}/${slug}.md`;
if (existsSync(path)) {
  console.error(`${path} already exists`);
  process.exit(1);
}

const d = new Date();
const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fields =
  kind === 'post'
    ? [`title: ${JSON.stringify(title)}`, 'description: TODO one-line summary', `date: ${date}`]
    : [`title: ${JSON.stringify(title)}`, `author: ${JSON.stringify(values.author)}`, `rating: ${Number(values.rating)}`, `date: ${date}`];

writeFileSync(path, `---\n${fields.join('\n')}\ndraft: true\n---\n\nWrite here.\n`);
console.log(`Created ${path} (draft: true; set it to false to publish)`);
