# Sandip Mukherjee — Cinematic Portfolio

A responsive, dark emerald cinematic portfolio built with React, TypeScript and Vite.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Publish on GitHub Pages

1. Create a GitHub repository and upload the contents of this folder.
2. In repository settings, enable GitHub Pages with **GitHub Actions**.
3. Add the workflow below at `.github/workflows/deploy.yml` (included in this project).
4. Push to the `main` branch.

## Personal media — important

The original reference ZIP contained prompts, not the actual hero video, background image or portrait. This project therefore uses designed placeholders instead of pretending those assets exist.

To add the cinematic walking video:
- Put your edited video at `public/videos/hero.mp4`.
- Put its poster frame at `public/videos/hero-poster.jpg`.
- Replace the `.person-placeholder` block in `src/App.tsx` with a muted, autoplaying, looping `<video>` element.

To add your portrait:
- Save a portrait as `public/images/sandip-portrait.webp`.
- Replace the `.photo-placeholder` block in `src/App.tsx` with an `<img src="/images/sandip-portrait.webp" ... />`.

## Edit your content

All portfolio copy and project details live in `src/content.ts`. Update the text, links and status labels there.

## Accuracy notes

Project entries are described as concepts, ongoing builds or creative brand work where a verified public live URL was not supplied. Replace the GitHub links on individual project cards with exact repository URLs when ready. The portfolio does not publish private contact details.

## Secret interaction

Type `create` anywhere on the page to reveal the small hidden card.
