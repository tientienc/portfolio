# portfolio

My personal portfolio site, built with [Astro](https://astro.build).
https://tientienc.github.io/portfolio/

## Run it locally

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## How the home page works

Four stacks of cards sit on the home page. Opening one spreads its cards out and
sends the other stacks to the corners. Each stack has its own link, such as
`/portfolio/#pottery`.

## Where things live

| What | Where |
| --- | --- |
| Intro text | `src/site.ts` |
| Stacks (name, heading, overview) | `src/content/stacks/` |
| Cards (one Markdown file each, in a folder per stack) | `src/content/cards/` |
| Positions and angles, taken from Figma | `src/lib/layout.ts` |
| Colors | `src/styles/global.css` |
| Motion and phone layout | `src/components/Stack.astro`, `src/pages/index.astro` |
| Opening and closing stacks | `src/scripts/stage.ts` |

## Add your photo

Save it as `src/assets/portrait.png` (or `.jpg`, `.webp`, `.avif`). It replaces the placeholder.

## Edit a card

Put the image next to the card's file and point to it:

```md
---
title: spoon 1
order: 1
image: ./spoon-1.jpg
alt: A cherry wood spoon with a long handle
---
```

Each stack holds up to four cards. To fit more, add positions in `src/lib/layout.ts`.

## Build for deployment

```bash
npm run build
```

The finished site is written to `dist/`.
