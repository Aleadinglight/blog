---
title: 'Essential components in a blog'
description: 'What does a blog need to give its readers a good experience?'
pubDate: '2025-02-05'
heroImage: '/blog-placeholder-3.jpg'
tags: ['blog', 'astro']
---

When I built this blog, I had two people in mind: the reader, who wants to find a post and read it without friction, and me, who wants to write and publish without touching the site's code every time. These are the components I ended up with, why each one is there, and what went wrong along the way. The site is static and built with [Astro](https://astro.build/), which means every page is generated ahead of time and served as plain files.

For the reader:

1. **Finding a post:** search, tags, post cards, featured and latest lists, pagination
2. **Reading a post:** table of contents, code blocks, math, date and source link
3. **Moving around the site:** header, mobile menu, footer
4. **Following and sharing:** RSS feed, sitemap, link previews

For me as the creator:

5. **Writing and publishing:** Markdown files, checked post details, shared layouts, automatic deploy
6. **Seeing progress and adding character:** posts-per-month chart, random quotes

If I started again from zero, I would build 5 first, then 2 and 3. Search and tags only become useful once there are more posts than fit on one page.

## What I built and why

### 1. Finding a post

When I open a blog or a documentation site, I usually have a topic in mind, and I assume my readers do too. My posts are listed by date, which says nothing about the topic, so older posts become hard to reach as the list grows.

**Offer a way in by topic as well as by date.**

- **Search** comes first, because I expect readers to go straight to it. A static site has no server to run a query, so I used [Pagefind](https://pagefind.app/), which builds an index at build time and lets the browser search it. I put it in a pop-up on the home page. My first version closed on any click inside the pop-up, because clicks on the content also reached the background behind it. I fixed that by closing only when the background itself is clicked. The setup is in [Adding Pagefind Search to My Astro Blog](/blog/posts/adding-pagefind-search/).
- **Tags** each get their own page listing the posts on that subject. I type them by hand, so two spellings of one topic would create two separate pages.
- **Post cards** show the title, date, description and tags. I had copied the same markup into the home, tag and posts pages, so every design change had to be made in each of them. I moved it into one component that all three now use.
- **Featured and latest lists** sit on the home page for readers with no topic in mind. I pick the featured posts, and the latest ones update by themselves.
- **Pagination** splits the full list into pages of ten, which keeps each page short.

### 2. Reading a post

My posts mix text with code and formulas, and a reader may need only one section. Plain Markdown output gives no overview of the page, and it shows a formula as raw symbols.

**Give each type of content its own presentation.**

- **The table of contents** is built from the post's headings, so I never have to update it. It is a collapsed block at the top of the post, which saves space but scrolls out of view on a long page.
- **Code blocks** use [Expressive Code](https://expressive-code.com/). Astro's built-in highlighter was fine for simple snippets, but I wanted file names, highlighted lines and better terminal output.
- **Math** is written in LaTeX between dollar signs. [remark-math](https://github.com/remarkjs/remark-math) finds the formulas and [KaTeX](https://katex.org/) renders them during the build, so the browser doesn't need a math script. For example, `$x^2 + y^2 = z^2$` becomes $x^2 + y^2 = z^2$. The downside is that a normal dollar sign may need escaping.
- **The date and source link** let readers judge how current a post is, and see the Markdown files behind it.

The setup for code and math is in [Improving My Blog Interface With Some Cool Markdown Plugins](/blog/posts/plugins-for-blog/).

### 3. Moving around the site

A reader who comes from a search engine or a shared link lands directly on a post. They never see my home page, so the post itself has to show them where they are and what else is there.

**Keep the same navigation on every page.** My header holds the site name, which links to the home page, and the main menu. It stays at the top while the page scrolls, at the cost of a little screen height. I added the mobile menu later: on small screens the links are hidden behind a button, because they don't fit well next to the site name. The RSS link used to be in the header too. I moved it to the footer, which leaves the menu for the pages of the site.

### 4. Following and sharing

My blog can't tell readers about a new post, and other programs can't tell from the page design what a page is about. Both need the same information in a format that software can read.

**Publish the post details in standard formats.**

- **The RSS feed** lists my posts in a file that feed readers check for updates. Readers can follow the blog without giving me an email address. In return, I can't see how many people follow it.
- **The sitemap** lists the site's pages for search engines, so they can discover posts that few pages link to.
- **Link preview tags** hold the title, description and image of a page. Chat apps and social networks can use these [Open Graph](https://ogp.me/) tags to show a preview card when someone shares a link.
- **The canonical link** tells search engines the main address of a page in case it is reachable through several.

I got two things wrong here, and neither was visible on the page itself:

- The blog lives under `/blog/`, but the feed link in my page head and the post links inside the feed left that part out, so they pointed to pages that don't exist. I added the prefix. To check it, open the feed and follow a link from it.
- I had a component with the preview tags and the canonical link, but my layout never used it, so no page had them. I connected it to the layout that every page shares. To check it, view the source of a post and look for `og:title`.

### 5. Writing and publishing

I wanted the blog to be cheap to run and easy to move to another framework later. Mixing the posts with the page design would prevent that, because every post would then depend on this site's code.

**Separate the writing from the site.**

- **Markdown files** hold my posts, one file each. They work in any editor and keep their history in Git. The trade-off is that there is no visual editor.
- **Checked post details** catch my mistakes early. Each file starts with a title, description, date and tags, and Astro compares them with a [schema](https://docs.astro.build/en/guides/content-collections/). If I forget the title, the build stops and the post never reaches readers.
- **Shared layouts** place the header, footer and page head around every post, so I make a design change once and it applies to all of them.
- **Automatic deploy** builds the site and publishes it to GitHub Pages on every push to the main branch. If the build fails, the version already online stays in place. A typo in the text doesn't fail the build, so I still need to preview the post locally first.

### 6. Seeing progress and adding character

A list of posts doesn't show how regularly I write, and it says little about the person behind it.

**Reuse the content the site already has.** On the posts page, I count the posts by month from their dates and draw the result with [Chart.js](https://www.chartjs.org/). This needs no tracking or database, but the reader's browser has to download the chart library. On the home page, I show three random quotes from a small file I keep. They are picked during the build, so they change when I publish again, not on every visit.

These two are optional. The blog works without them, so they can wait until the first five are in place.
