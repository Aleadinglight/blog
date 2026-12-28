---
title: 'Essential components in a blog'
description: 'What does a blog need to give its readers a good experience?'
pubDate: '2025-02-05'
heroImage: '/blog-placeholder-3.jpg'
tags: ['blog', 'astro']
---

A blog website has two kinds of users. Readers come to find a post, read it without friction and hear about the next one. The creator needs to write, check and publish a post without touching the site's code every time. The components below cover both sides, using this blog as the example. It is a static site built with [Astro](https://astro.build/), which means every page is generated ahead of time and served as plain files.

For the reader:

1. **Finding a post:** search, tags, post cards, featured and latest lists, pagination
2. **Reading a post:** table of contents, code blocks, math, date and source link
3. **Moving around the site:** header, mobile menu, footer
4. **Following and sharing:** RSS feed, sitemap, link previews

For the creator:

5. **Writing and publishing:** Markdown files, checked post details, shared layouts, automatic deploy
6. **Seeing progress and adding character:** posts-per-month chart, random quotes

If you are starting from zero, build 5 first, then 2 and 3. Search and tags become useful once there are more posts than fit on one page.

## What each component does

### 1. Finding a post

Readers usually arrive with a topic in mind, but a blog orders its posts by date. The date says nothing about the topic, so older posts become hard to reach as the list grows.

**Offer a way in by topic as well as by date.** Each component here covers a different kind of reader:

- **Search** is for readers who know the words they want. A static site has no server to run a query, so [Pagefind](https://pagefind.app/) builds an index of the pages at build time and the browser searches it. There is no service to run or pay for, but a new post is only searchable after the next build. The setup is in [Adding Pagefind Search to My Astro Blog](/blog/posts/adding-pagefind-search/).
- **Tags** are for readers who want more on the same subject. Each tag gets its own page listing its posts. Tags are typed by hand, so two spellings of one topic create two separate pages.
- **Post cards** show the title, date, description and tags, so a reader can judge a post before opening it. Every list on the site uses the same card.
- **Featured and latest lists** on the home page help readers who have no topic in mind. The creator picks the featured posts, and the latest ones update by themselves.
- **Pagination** splits the full list into pages of ten, which keeps each page short.

### 2. Reading a post

Technical posts mix text with code and formulas, and readers often need only one section. Plain Markdown output gives them no overview of the page, and it shows a formula as raw symbols.

**Give each type of content its own presentation.**

- **The table of contents** is built from the post's headings, so it always matches the text. Here it is a collapsed block at the top of the post. That saves space, but it scrolls out of view on a long page.
- **Code blocks** use [Expressive Code](https://expressive-code.com/), which adds syntax colors, file names, a copy button and highlighted lines.
- **Math** is written in LaTeX between dollar signs. [remark-math](https://github.com/remarkjs/remark-math) finds the formulas and [KaTeX](https://katex.org/) renders them during the build, so the browser doesn't need a math script. For example, `$x^2 + y^2 = z^2$` becomes $x^2 + y^2 = z^2$. The downside is that a normal dollar sign may need escaping.
- **The date and source link** let readers judge how current a post is, and see the Markdown files behind it.

The setup for code and math is in [Improving My Blog Interface With Some Cool Markdown Plugins](/blog/posts/plugins-for-blog/).

### 3. Moving around the site

Many readers land directly on a post from a search engine or a shared link. They never see the home page, so the post itself has to show them where they are and what else is there.

**Keep the same navigation on every page.** The header holds the site name, which links to the home page, and the main menu. It stays at the top while the page scrolls, so the menu is always within reach at the cost of a little screen height. On small screens the links move into a menu that opens with a button, because they don't fit next to the site name. The footer closes the page and holds the RSS link.

### 4. Following and sharing

A blog has no way to tell readers about a new post, and other programs can't tell from the page design what a page is about. Both need the same information in a format that software can read.

**Publish the post details in standard formats.**

- **The RSS feed** lists the posts in a file that feed readers check for updates. Readers can follow the blog without giving an email address. The creator, in return, can't see how many people follow it.
- **The sitemap** lists the site's pages for search engines, so they can discover posts that few pages link to.
- **Link preview tags** in the page head hold the title, description and image. Chat apps and social networks can use these [Open Graph](https://ogp.me/) tags to show a preview card when someone shares a link.
- **The canonical link**, also in the page head, tells search engines the main address of a page in case it is reachable through several.

### 5. Writing and publishing

Publishing becomes slow when the content is mixed with the page design, because every new post then means editing HTML and uploading files by hand.

**Separate the writing from the site.**

- **Markdown files** hold the posts, one file each. They work in any editor, keep their history in Git, and can move to another framework later. The trade-off is that there is no visual editor.
- **Checked post details** catch mistakes early. Each file starts with a title, description, date and tags, and Astro compares them with a [schema](https://docs.astro.build/en/guides/content-collections/). A post without a title stops the build, so it never reaches readers.
- **Shared layouts** place the header, footer and page head around every post. A design change is made once and applies to all of them.
- **Automatic deploy** builds the site and publishes it to GitHub Pages on every push to the main branch. If the build fails, the version already online stays in place. A typo in the text doesn't fail the build, so it still helps to preview the post locally first.

### 6. Seeing progress and adding character

A static site keeps no record of the creator's activity, and a list of posts doesn't show how regularly they were written. It also says little about the person behind them.

**Reuse the content the site already has.** The posts page counts posts by month from their dates and draws the result with [Chart.js](https://www.chartjs.org/). This needs no tracking or database, but the reader's browser has to download the chart library. The home page also shows three random quotes from a small data file. They are picked during the build, so they change when the site is published again, not on every visit.

These two are optional. A blog works without them, so they can wait until the first five are in place.
