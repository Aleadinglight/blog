---
title: 'Essential components in a blog'
description: 'What does a blog need to be a good place to write, store and read my notes?'
pubDate: '2025-02-05'
heroImage: '/blog-placeholder-3.jpg'
tags: ['blog', 'astro']
---

I made this blog for myself, as a place to write down what I learn, store it and read it again later. I added its components as I saw fit, and this post records what each one does and why I wanted it. The site is static and built with [Astro](https://astro.build/), which means every page is generated ahead of time and served as plain files.

1. **Writing and storing:** Markdown files, checked post details, shared layouts, automatic deploy
2. **Finding a post again:** search, tags, post cards, featured and latest lists, pagination
3. **Reading comfortably:** table of contents, code blocks, math, date and source link
4. **Moving around the site:** header, mobile menu, footer
5. **Sharing:** RSS feed, sitemap, link previews
6. **Adding character:** posts-per-month chart, random quotes

## What I built and why

### 1. Writing and storing

I wanted the blog to be cheap to run and easy to move to another framework later. That only works if my notes don't depend on the code of the site that shows them.

**Separate the writing from the site.**

- **Markdown files** hold my posts, one file each. They work in any editor, and Git keeps their full history.
- **Checked post details** catch my mistakes early. Each file starts with a title, description, date and tags, and Astro compares them with a [schema](https://docs.astro.build/en/guides/content-collections/). If I forget the title, the build stops and tells me.
- **Shared layouts** place the header, footer and page head around every post, so I only write the content.
- **Automatic deploy** builds the site and publishes it to GitHub Pages on every push to the main branch. Publishing a note takes one push, and if a build fails, the version already online stays in place.

### 2. Finding a post again

When I open a blog or a documentation site, I usually have a topic in mind. A list sorted by date doesn't help with that, because the date says nothing about the topic.

**Offer a way in by topic as well as by date.**

- **Search** is the fastest way back to a note when I remember a word from it. A static site has no server to run a query, so I used [Pagefind](https://pagefind.app/), which builds an index at build time and lets the browser search it. It opens in a pop-up from the home page. The setup is in [Adding Pagefind Search to My Astro Blog](/blog/posts/adding-pagefind-search/).
- **Tags** group the posts by subject. Each tag gets its own page listing its posts.
- **Post cards** show the title, date, description and tags, which is enough to recognize a post without opening it.
- **Featured and latest lists** sit on the home page. I pick the featured posts, and the latest ones update by themselves.
- **Pagination** splits the full list into pages of ten, which keeps each page short.

### 3. Reading comfortably

My notes mix text with code and formulas. Plain Markdown output gives no overview of the page, and it shows a formula as raw symbols.

**Give each type of content its own presentation.**

- **The table of contents** is built from the headings of the post, so it always matches the text. It sits collapsed at the top and lets me jump straight to a section.
- **Code blocks** use [Expressive Code](https://expressive-code.com/). Astro's built-in highlighter is solid, but I wanted file names, highlighted lines and better terminal output.
- **Math** is written in LaTeX between dollar signs. [remark-math](https://github.com/remarkjs/remark-math) finds the formulas and [KaTeX](https://katex.org/) renders them during the build, so the browser doesn't need a math script. For example, `$x^2 + y^2 = z^2$` becomes $x^2 + y^2 = z^2$.
- **The date and source link** show when a note was written and lead to the Markdown files behind it.

The setup for code and math is in [Improving My Blog Interface With Some Cool Markdown Plugins](/blog/posts/plugins-for-blog/).

### 4. Moving around the site

Reading one note often leads to another, and going back through the browser history each time is slow.

**Keep the same navigation on every page.** The header holds the site name, which links to the home page, and the main menu. It stays at the top while the page scrolls, so both are always one click away. On small screens the links move into a menu that opens with a button, which keeps the header clean on a phone. The footer closes the page and holds the RSS link.

### 5. Sharing

The blog is public, so other programs also read it, such as search engines and chat apps. They can't tell from the page design what a page is about.

**Publish the post details in standard formats.**

- **The RSS feed** lists the posts in a file that feed readers check for updates, so anyone can follow the blog without an account or an email address.
- **The sitemap** lists the site's pages, so search engines can discover all of them.
- **Link preview tags** hold the title, description and image of a page. Chat apps and social networks can use these [Open Graph](https://ogp.me/) tags to show a preview card when a link is shared.
- **The canonical link** tells search engines the main address of a page in case it is reachable through several.

### 6. Adding character

The blog is also my own space, and a plain list of posts says little about me or how my writing is going.

**Reuse the content the site already has.** On the posts page, I count the posts by month from their dates and draw the result with [Chart.js](https://www.chartjs.org/), so I can see how regularly I write without any tracking or database. On the home page, I show three random quotes from a small file I keep, and a new set is picked each time the site is built.
