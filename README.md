# Portfolio

Personal portfolio of Bayan Alghourani, freelance full-stack developer.
Live at **https://bayhans.github.io/portfolio/**

Built with Next.js (static export), Tailwind CSS and Framer Motion.

## Edit the content

All text (projects, experience, services, skills, contact) lives in [`src/data/content.ts`](src/data/content.ts).
Change it there; the page layout picks it up automatically.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000/portfolio/

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
The site is exported as static files (`npm run build` writes them to `out/`).
