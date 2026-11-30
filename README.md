# Shiraz Amadu Bello — Portfolio

Personal portfolio built with **React 19 + TypeScript + Vite**, deployed to **GitHub Pages** from the `gh-pages` branch.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## Edit content

All text lives in [`src/content.ts`](src/content.ts) and is type-checked against [`src/types.ts`](src/types.ts).

- **Photo:** put `photo.jpg` in `public/` and set `profile.photo = "photo.jpg"`.
- **Résumé:** put `resume.pdf` in `public/` and set `profile.resume = "resume.pdf"`.
- **Live work (client systems):** add an entry to `liveWork` in `src/content.ts`. For a screenshot, run
  `npm run shot -- https://example.com example` (saves `public/work/example.webp`) and set `image: "work/example.webp"`.
  Without `image`, a styled cover is generated. Use `access: "restricted"` for login-protected systems.
- **Private repo projects:** add `private: true` to a project to show a "Private repository" badge instead of a link.

## Deploy to GitHub Pages

The source code lives on `master`; the built site (`dist/`) is published to the `gh-pages` branch.

```bash
npm run deploy     # type-check, build, then push dist/ to the gh-pages branch
```

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch →
Branch: `gh-pages` / `(root)`**. The site updates at https://shirazbello.github.io/ about a minute after each deploy.

`CV/`, `Profile.pdf`, `PROFESSIONAL PICTURES/`, `_old-template/`, `node_modules/` and `dist/` are git-ignored
and never pushed. `public/service-worker.js` removes the old site's cached service worker for returning visitors.
