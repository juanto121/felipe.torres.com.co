# Portfolio frontend

React + Vite + TypeScript single-page site. Light page, dark bento tiles, blue
accent — see `../uidesign/portfolio-art-dark.png`.

## Run locally

```bash
cd frontend
npm install
cp .env.example .env          # optional; points the contact form at the backend
npm run dev                   # http://localhost:5173
```

Other scripts: `npm run build` (type-check + production build to `dist/`),
`npm run preview` (serve the build), `npm run typecheck`.

## Configuration

| Variable            | Example                 | Purpose                                            |
| ------------------- | ----------------------- | ------------------------------------------------- |
| `VITE_API_BASE_URL` | `http://localhost:8000` | Backend base URL for `POST /api/contact`. If unset, the contact form shows an error state instead of breaking the page. |

## Layout / content

- Tiles are data-driven — edit `src/data/tiles.ts` (label, `href`, glyph/image/
  pattern, optional `accent` for the colour variant). No `href` (or `"#"`) renders
  a non-clickable placeholder tile.
- Design tokens (colours, radius, gap, max width, font) live in `src/styles.css`
  `:root`. The font is bundled via `@fontsource/poppins` — no runtime CDN.

## Deployment (Vercel via GitHub Actions)

`.github/workflows/deploy-frontend.yml` builds this app and deploys it to Vercel:

- **push to the default branch** → production deployment
- **pull request** → preview deployment
- a failing `npm run build` fails the workflow; nothing is deployed

### One-time setup

1. Create a Vercel project (once): `npx vercel link` in the repo root, or create
   it in the Vercel dashboard. The repo-root `vercel.json` already points the
   build at `frontend/` and sets the SPA rewrite.
2. Create a Vercel access token: Vercel → Account Settings → Tokens.
3. Add three **GitHub repository secrets** (Settings → Secrets and variables →
   Actions):

   | Secret              | Where to find it                                            |
   | ------------------- | ---------------------------------------------------------- |
   | `VERCEL_TOKEN`      | the token from step 2                                      |
   | `VERCEL_ORG_ID`     | `.vercel/project.json` after `vercel link` (`orgId`)       |
   | `VERCEL_PROJECT_ID` | `.vercel/project.json` after `vercel link` (`projectId`)   |

   If any secret is missing the deploy step fails loudly rather than publishing a
   broken deployment.
4. (Optional) Point `felipe.torres.com.co` at the project in the Vercel
   dashboard — not automated here.
