---
title: 'Essential components in a blog'
description: 'What does a blog need to be a good place to write, store and read notes?'
pubDate: '2025-02-05'
heroImage: '/blog-placeholder-3.jpg'
tags: ['blog', 'astro']
---

A personal blog is a place to write down what was learned, store it and read it again later. This post lists the components of this blog and what each one does. The site is static and built with [Astro](https://astro.build/), which means every page is generated ahead of time and served as plain files.

1. **Writing and storing:** Markdown files, checked post details, shared layouts, automatic deploy
2. **Finding a post again:** search, tags, post cards, featured and latest lists, pagination
3. **Reading comfortably:** table of contents, code blocks, math, date and source link
4. **Moving around the site:** header, mobile menu, footer
5. **Sharing:** RSS feed, sitemap, link previews
6. **Tracking progress:** posts-per-month chart, plus random quotes

## What each component does

### 1. Writing and storing

- **Markdown files** hold the posts, one file each. Git keeps their history.
- **Checked post details:** Astro compares the title, description, date and tags of each post with a [schema](https://docs.astro.build/en/guides/content-collections/), and stops the build if a required one is missing.
- **Shared layouts** place the header, footer and page head around every post.
- **Automatic deploy** builds the site and publishes it to GitHub Pages on every push to the main branch.

### 2. Finding a post again

- **Search** looks through all posts from a pop-up on the home page. [Pagefind](https://pagefind.app/) builds the index at build time, so it runs in the browser without a server. The setup is in [Adding Pagefind Search to My Astro Blog](/blog/posts/adding-pagefind-search/).
- **Tags** group posts by subject, with one page per tag.
- **Post cards** show the title, date, description and tags of a post.
- **Featured and latest lists** show selected posts and the newest ones on the home page.
- **Pagination** splits the full list into pages of ten.

### 3. Reading comfortably

- **The table of contents** links to each section. It is built from the headings of the post.
- **Code blocks** use [Expressive Code](https://expressive-code.com/) for syntax colors, file names and highlighted lines.
- **Math** is written in LaTeX between dollar signs. [remark-math](https://github.com/remarkjs/remark-math) finds the formulas and [KaTeX](https://katex.org/) renders them during the build. For example, `$x^2 + y^2 = z^2$` becomes $x^2 + y^2 = z^2$.
- **The date and source link** show the date of a post and lead to the Markdown files on GitHub.

The setup for code and math is in [Improving My Blog Interface With Some Cool Markdown Plugins](/blog/posts/plugins-for-blog/).

### 4. Moving around the site

Someone browsing the blog may need to move fast, so the navigation is the same on every page. This part will keep improving as the blog gets more use.

- **The header** links to the home page and the main menu. It stays at the top while the page scrolls.
- **The mobile menu** holds the same links behind a button on small screens.
- **The footer** holds the RSS link.

### 5. Sharing

A blog builds its reputation when people find its posts useful, come back for more and share them with others. These components make each of those steps easier.

- **The RSS feed** lists the posts in a file that feed readers check for updates.
- **The sitemap** lists the site's pages for search engines.
- **Link previews** use [Open Graph](https://ogp.me/) tags, which give chat apps and social networks the title, description and image of a page.

### 6. Tracking progress

Statistics make trends visible that are hard to notice from single posts. For now this part only gathers data, and what to do with it can be decided later. It is subject to change.

- **The posts-per-month chart** counts the posts by date and draws the result with [Chart.js](https://www.chartjs.org/).
- **Random quotes** are a small extra on the home page, three at a time, from a small data file. A new set is picked each time the site is built.
