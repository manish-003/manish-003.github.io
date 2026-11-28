# manishsn.in

Astro static site: portfolio, blog, book reviews. Zero client-side JavaScript; all TypeScript runs at build time.

- `npm run dev` / `npm run build`
- Posts: `src/content/blog/*.md`; reviews: `src/content/books/*.md` (`draft: true` hides them)
- Resume PDF: `resume/resume.tex` -> `public/Manish_S_N_Resume.pdf`, built in CI (locally: `npm run resume`, needs `tectonic`; the PDF is gitignored)
- New content: `npm run new -- post "Title"` or `npm run new -- book "Title" --author "Name" --rating 4`
- Markdown plugin: `src/plugins/figurify.ts` (image-only paragraph -> figure/figcaption); code highlighting via Shiki in `astro.config.mjs`
- Deploy: GitHub Actions to Pages (Settings > Pages > Source: GitHub Actions). `public/CNAME` holds the domain.
