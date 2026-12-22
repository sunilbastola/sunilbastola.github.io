# [sunilbastola.github.io](https://sunilbastola.github.io)

Personal site, resume and blog. Astro, GitHub Pages, CloudFlare DNS.

## Structure

```
src/
  components/        # Header, Footer, RoleList, ProjectList, ResultsPlot, PostList...
  data/profile.ts    # Every fact on the site: roles, dates, projects, links. Edit here
  content/blog/      # Markdown posts (Zod-validated frontmatter)
  layouts/           # BaseLayout, PostLayout
  pages/             # index, projects, resume, blog, bookshelf, favourites
  styles/global.css  # Design tokens, dark/light themes
```

## Dev

```sh
npm install
npm run dev      # localhost:4321
npm test         # vitest
npm run build    # dist/
```

## Publish a post

Add a Markdown file to `src/content/blog/` with `draft: false`. The Writing link and the
home page section appear by themselves once one post is published.

## Deploy

Push to `main` triggers GitHub Actions build and deploy.
