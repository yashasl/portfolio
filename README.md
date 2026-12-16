# Yashas L · Portfolio

My personal developer portfolio, a single-page site built with **React 19** and **Vite**.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

Every piece of text on the page (skills, experience, project, achievements, education) lives in
[`src/data.js`](src/data.js), so updating the site doesn't mean touching layout code.

## Deploying

`vite.config.js` uses `base: './'`, so the `dist/` folder works on Vercel, Netlify, GitHub Pages
or any static host. On Vercel or Netlify: framework **Vite**, build command `npm run build`,
output directory `dist`.
