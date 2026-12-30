# Tamim Hmizi | Portfolio

Personal portfolio for **Software Engineer | Full Stack, Cloud & DevOps**, built with React 19, TypeScript, Vite 8 and Tailwind CSS 4.

[![Tamim Hmizi, Software Engineer, Full Stack, Cloud and DevOps](public/og-image.png)](https://tamim-hmizi.github.io/Portfolio/)

[Live portfolio](https://tamim-hmizi.github.io/Portfolio/) · [Resume (EN)](https://tamim-hmizi.github.io/Portfolio/resume-en.pdf) · [CV (FR)](https://tamim-hmizi.github.io/Portfolio/cv-fr.pdf)

## Local development

Use Node.js 22 or newer and npm:

```sh
npm ci
npm run dev
```

Vite serves the site at `http://localhost:5173/Portfolio/`. The `/Portfolio/` base matches GitHub Pages hosting; reference files in `public/` through `asset()` from `src/lib/asset.ts` so they follow that base.

## Editing content

* Projects: `src/data/projects.ts`.
* Career entries: `src/data/experience.tsx`.
* Skills: `src/data/skills.ts`.
* Education, languages and contact: `src/components/ContactSection.tsx`.
* Title, description and structured data for search engines: `index.html`.
* CVs and social card: edit the text in `scripts/build-documents.py` or `public/og-image.svg`, then run `python scripts/build-documents.py` on Windows with Google Chrome installed. It checks that each CV fits on one page before replacing the files in `public/`.

`npm run build` also runs `scripts/prerender.mjs`, which writes the full page into `dist/index.html` so search engines and visitors without JavaScript get the content.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
python scripts/build-documents.py --check
```

The tests in `src/data/__tests__` check the content itself: career periods are well formed, newest first and never show two employers at once; project titles are unique, links use HTTPS, every project image, company logo and resume PDF exists, and the rendered page contains every role, project and skill.

## Publish

Push to `main`. The [Deploy workflow](.github/workflows/deploy.yml) installs dependencies, fails on any `npm audit` finding, runs lint, typecheck, tests and build, then publishes `dist` to GitHub Pages. Pull requests run the same checks without deploying. Check the live page, the mobile layout and both PDF downloads after each release.

## Structure

* `src/components`: page sections and shared UI.
* `src/data`: project and career content.
* `src/lib`: small helpers.
* `public`: static files, published PDFs and images.
* `scripts`: CV, social card and prerender builds.

Contact: [tamimhmizi@icloud.com](mailto:tamimhmizi@icloud.com).
