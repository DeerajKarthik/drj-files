# deeraj.me

The personal site of S K Deeraj: a front page, publications, CV, updates and a blog (Deeraj's Notebook). "Aged paper" look, built with Astro 5, MDX, plain CSS, Shiki and KaTeX. Static output, no runtime services.

## Update it

| To change | Edit |
|---|---|
| Add an update (home, /updates) | [src/data/updates.ts](src/data/updates.ts), one entry at the top |
| Add or change a paper (/publications, home, CV) | [src/data/publications.ts](src/data/publications.ts) |
| Experience, projects and the rest of the CV | [src/data/cv.ts](src/data/cv.ts) |
| Intro | [src/pages/index.astro](src/pages/index.astro) |
| Nav and social links | [src/config.ts](src/config.ts) |
| The CV PDF | `npm run cv` after editing, then commit `public/SK-Deeraj-CV.pdf` (needs Chrome) |

## Quiet features

| What | Where |
|---|---|
| Light follows the real sun and moon over Surat | `src/scripts/light.ts` |
| The greeting cycles through seven languages | `src/scripts/hello.ts` |
| Papers: Short / Longer | `short` and `long` in `publications.ts`, `src/scripts/depth.ts` |
| Keeps a reader's place, dims finished posts | `src/scripts/reading.ts` |
| Select a line to copy it with a deep link | `src/scripts/quote.ts` |
| Posts print with a margin to write in | print rules in `src/styles/site.css` |
| What is remembered, "Forget me", the canary fact | `src/pages/small-print.astro`, `src/scripts/forget.ts` |

Everything remembered lives in the reader's own browser. If you add analytics, change the wording on /small-print, because it says nothing is sent.

This repository is public. Do not commit the title of a paper that is under double-blind review, not even in a comment.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321 (drafts visible)
npm run build      # static site in dist/
npm run preview
npx astro check    # types
```

Node 20+.

## Configure

Everything site-wide lives in [src/config.ts](src/config.ts): `siteName`, `blogName`, `tagline`, `author`, `defaultTheme` (`'paper' | 'night'`), `followSystemTheme`, `nav`, `socials`, `email`, `analytics`.
Body font: change `--font-body` in [src/styles/tokens.css](src/styles/tokens.css) to `var(--font-serif)` (Newsreader; also add `import '@fontsource-variable/newsreader/wght.css'` to base.css).

Deployment URL and sub-path come from the environment (see `.env.example`):

| Variable | Example |
|---|---|
| `PUBLIC_SITE_URL` | `https://you.github.io` |
| `PUBLIC_BASE_PATH` | `/repo-name` (empty at a domain root) |

## Deploy (one command or one push)

- **GitHub Pages:** push to `main`; `.github/workflows/deploy.yml` builds and publishes. Enable Pages → Source: GitHub Actions.
- **Cloudflare Pages / Vercel:** build command `npm run build`, output `dist`, set `PUBLIC_SITE_URL`.

## Add a post

Create `src/content/writing/my-post.mdx` (the filename is the slug):

```mdx
---
title: My post
description: One sentence, 200 characters max.
section: research        # research | creative
tags: [machine unlearning]
pubDate: 2026-10-11
# motif (cubes graph waves tunnel book contour constellation sphere hourglass scissors), updatedDate, featured, draft, math (true loads KaTeX CSS), cover, coverHover, coverAlt, coverCaption, canonicalUrl
---

## A heading
Text with $inline$ math, and components: <Callout>, <Figure>, <PullQuote>, <Aside>, <SectionBreak />, <Demo>, <Verse>.
```

Code fences accept a filename caption: ` ```python title="file.py" `. Without `cover`, an illustration is chosen from the section and slug.
