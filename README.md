# Czaryn Ompico — Engineering & Robotics Portfolio

Built with **Astro** and deployed for \$0/year on **GitHub Pages**.

## Staging vs. Permanent Hosting

This repository is currently configured as a staging site under `jbanayo/czaryn-ompico` (`https://jbanayo.github.io/czaryn-ompico/`) with search-engine indexing disabled (`noindex, nofollow` + `public/robots.txt`).

When moving to Czaryn's own GitHub account (e.g., `https://<username>.github.io`):
1. Update `site` and remove `base: '/czaryn-ompico'` in `astro.config.mjs`.
2. Set `stagingNoIndex: false` in `src/data/site.ts`.
3. Update or remove `public/robots.txt`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321/czaryn-ompico/` to preview locally.

## Updating Content

- **Profile, skills, timeline, publications:** Edit `src/data/site.ts`.
- **Add or edit project case studies:** Edit or add `.md` files in `src/content/projects/`.
