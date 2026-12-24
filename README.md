# Poetry Archive

A static poetry collection built with Astro.

## Run locally

```sh
npm ci
npm run dev
```

Open **http://localhost:4321/poetry-archive/**. The `/poetry-archive/` base path is also used by the GitHub Pages deployment.

```sh
npm run build    # Generate all pages in dist/
npm run preview  # Serve the production build locally
```

## The collection

- Alphabetical index with poem titles, poets, and a random-poem link.
- Single-column poem pages with previous/next navigation.
- The full collection and poem navigation work without JavaScript.
- Responsive layouts, keyboard focus states, reduced-motion support, and a text-only print layout.

## Add a poem

Create a Markdown file in `src/pages/poems/`:

```md
---
layout: "../../layouts/PoemLayout.astro"
title: Your poem title
poet: The poet's name
---

The poem goes here.
```

Use two trailing spaces before a newline to preserve a verse line break; leave a blank line between stanzas. The poem will automatically appear in the index and previous/next navigation.

## Design

- `src/styles/global.css` — shared styles and colour/type tokens.
- `src/layouts/SiteLayout.astro` — shared document and header.
- `src/layouts/PoemLayout.astro` — poem layout and navigation.
- `src/lib/poems.ts` — the sorted poem index and base-path helpers.
- `src/assets/` — self-hosted DM Sans (SIL Open Font License included). The reading typography uses the device's book-serif fonts.

No third-party font or image requests are needed. Poem contents and existing URLs are preserved.

## Deploy

The existing GitHub Actions workflow builds and deploys to GitHub Pages on pushes to `main`. Deployment settings live in `astro.config.mjs` and `.github/workflows/deploy.yml`.
