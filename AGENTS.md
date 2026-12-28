# Agent instructions

A personal blog of learning notes, built with Astro 5 and Tailwind 4 and hosted on GitHub Pages under `/blog/`.

## Writing posts

When asked to write or draft a post, first read [`docs/blog-post-guide.md`](docs/blog-post-guide.md) and follow it. Read it again for each new post, because it changes.

- Posts live in `src/content/posts/<slug>.md`, with kebab-case slugs.
- Required frontmatter: `title`, `description` and `pubDate` (`'YYYY-MM-DD'`). `src/content.config.ts` lists the optional fields.
- Write math as `$inline$` or `$$block$$`.

## Commands

- `npm ci`: install dependencies
- `npm run dev`: start the local server
- `npm run build`: build the site and the search index into `dist/`

## Rules

- Never push to `main`. Every push to it publishes the site, so use a branch and open a PR.
- Run `npm run build` before opening a PR. It checks the frontmatter of every post.
- Ask before you:
  - delete, rename or unpublish a post, because its URL is public
  - change dependencies, the deploy workflow, the content schema, or `site` and `base` in `astro.config.mjs`
- In existing posts, fix only typos and formatting unless asked for more. Keep the author's voice and conclusions.
- Keep each PR to one topic. Update [`TODO.md`](TODO.md) when an item is done.
