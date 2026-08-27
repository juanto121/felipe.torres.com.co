## Why

Felipe needs a personal portfolio site at `felipe.torres.com.co` but the repository has only empty `frontend/` and `backend/` directories. Establishing the foundations now — a React/Vite SPA that renders the approved bento-grid layout, a FastAPI service that receives contact messages, and a push-to-deploy pipeline to Vercel — unblocks all later feature work (blog, CV, real content, chat behaviour) and means every later change ships automatically.

## What Changes

- Scaffold a React + Vite + TypeScript app in `frontend/` with a minimal, conventional structure (entry point, App shell, component folder, design tokens).
- Implement the landing page layout from `uidesign/portfolio-art-dark.png` (and `portfolio-art-color.png`): a **light page with dark rounded tiles and a bright-blue accent**, matching the mockup's colours, spacing, typography (geometric rounded sans), and per-tile decorative backgrounds. Sections: intro/hero block with portrait and blue blob shape; a bento grid of link tiles (Software Engineering, Music, Writing, Misc, GitHub, Alfonsina, Blog, codeinplace, CV, Classic, Goodreads, Strava, PCiA, Spotify, X, Aerial silks); a "Contact me" panel with a chat-style message box; a "Companies I've worked with" section; and a footer.
- Make the layout **responsive from the first commit**: mobile-first CSS, a fluid bento grid that reflows from 1 → 2 → 4 columns, stacking hero and contact panel on narrow viewports, fluid type, and no horizontal scroll from 320 px up.
- Add a `ContactForm` component that POSTs the visitor's message to the backend and shows success / error state.
- Scaffold a FastAPI app in `backend/` with app factory, CORS for the frontend origin, a `GET /health` endpoint, and a `POST /api/contact` endpoint that validates `{ name?, email?, message }` with Pydantic and logs / stores it (no external delivery yet).
- Add continuous deployment for the frontend: a `vercel.json` project config and a GitHub Actions workflow that builds the Vite app and deploys it to Vercel — production on push to the default branch, preview deployments on pull requests — driven by repository secrets.
- Add dependency manifests, `.env.example`, and README run + deploy instructions for both apps.

## Capabilities

### New Capabilities
- `portfolio-frontend`: React/Vite SPA scaffold, the bento-grid landing layout matching the mockup (hero, link-tile grid, contact section, companies section, footer), responsive-from-the-start behaviour, and continuous deployment to Vercel via GitHub Actions.
- `contact-api`: FastAPI backend scaffold exposing a health check and a contact-message endpoint, and the frontend contact form that submits to it.

### Modified Capabilities

_None — no existing specs._

## Impact

- New code under `frontend/` (Vite/React/TS toolchain, ~12 source files) and `backend/` (FastAPI app package, requirements).
- New repo-root files: `vercel.json`, `.github/workflows/deploy-frontend.yml`.
- New dependencies: `react`, `react-dom`, `vite`, `typescript`, `@vitejs/plugin-react` (frontend); `fastapi`, `uvicorn`, `pydantic` (backend).
- New external service + secrets: a Vercel project linked to the GitHub repo; GitHub Actions secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
- No database in this change; contact messages are only logged/stored in memory. Backend hosting/deployment is deferred to a later change.
- Introduces a frontend↔backend contract (`POST /api/contact`) that later changes will extend.
