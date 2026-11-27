# manishsn.in

Astro static site: portfolio, blog, book reviews. Zero client-side JavaScript; all TypeScript runs at build time.

- `npm run dev` / `npm run build`
- Posts: `src/content/blog/*.md`; reviews: `src/content/books/*.md` (`draft: true` hides them)
- Resume PDF: `resume/resume.tex` -> `public/Manish_S_N_Resume.pdf`
- Deploy: GitHub Actions to Pages (Settings > Pages > Source: GitHub Actions). `public/CNAME` holds the domain.
