# Ayush Dubey | Personal Site

Personal site of [Ayush Dubey](https://ayushdocs.github.io): backend-focused CS
undergraduate at PEC Chandigarh (2028), seeking Summer 2027 SWE internships.

Built with [AstroWind](https://github.com/arthelokyo/astrowind) (Astro 7 +
Tailwind CSS v4) and deployed to GitHub Pages via GitHub Actions
(`.github/workflows/deploy-pages.yml`) on every push to `main`.

## Develop

```bash
npm ci
npm run dev     # localhost:4321
npm run build   # production build to ./dist/
npm run check   # astro check + ESLint + Prettier
```

- Site identity, SEO and the (disabled) blog live in `src/config.yaml`.
- Header/footer links and socials live in `src/navigation.ts`.
- Homepage content lives in `src/pages/index.astro`; resume PDF is
  `public/AyushDubey.pdf`.

© Ayush Dubey
