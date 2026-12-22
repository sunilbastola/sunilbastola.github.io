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

1. [Open a new post on GitHub](https://github.com/sunilbastola/sunilbastola.github.io/new/main/src/content/blog?filename=my-first-post.md&value=---%0Atitle%3A%20%22Your%20title%20here%22%0Adate%3A%202026-12-22%0Adescription%3A%20%22One%20sentence%20that%20says%20what%20the%20post%20is%20about.%22%0Adraft%3A%20false%0A---%0A%0AStart%20with%20your%20main%20point%20in%20a%20sentence%20or%20two.%0A%0A%23%23%20Your%20first%20heading%0A%0AWrite%20here.%20Use%20%2A%2Abold%2A%2A%2C%20%2Aitalics%2A%20and%20%5Blinks%5D%28https%3A%2F%2Fexample.com%29.%0A%0A-%20A%20bullet%20point%0A-%20Another%20one%0A%0A%23%23%20What%20I%20learned%0A%0AFinish%20here.%0A). It starts from a template.
2. Name the file in lowercase with hyphens, such as `my-first-post.md`. That becomes the web address.
3. Change the title, date (`YYYY-MM-DD`) and description, then write below the second `---`.
4. Commit to `main`. The post is live in a minute or two.

Set `draft: true` to keep a post off the site. The draft is still public in this repository.
The Writing link and the home page section appear by themselves once one post is published.
If the Actions tab shows a failed deploy, the site stays as it was until the post is fixed.

## Deploy

Push to `main` triggers GitHub Actions build and deploy.
