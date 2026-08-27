## Context

The repo has empty `frontend/` and `backend/` directories and an approved UI mock: `uidesign/portfolio-art-dark.png` (primary) and `portfolio-art-color.png` (a per-tile colour variant). Despite the `-dark` filename the mock is a **light page** — near-white background, near-black text, dark charcoal rounded tiles, a bright-blue accent, and a light-grey rounded contact panel. This change lays down both scaffolds, wires the one integration point between them (the contact form), and adds push-to-deploy for the frontend. See `proposal.md` — Why. Constraints from the user: React + Vite frontend, Python + FastAPI backend, responsive from the first commit, deploy to Vercel via GitHub pushes + GitHub Actions, follow best practices, keep the code minimal.

## Goals / Non-Goals

**Goals:**

- Two independently runnable apps with clear README run steps and dependency manifests.
- A faithful static rendering of the reference landing layout, driven by a single tile-data module so content edits don't touch component code.
- Mobile-first responsive layout that holds from 320 px up with no horizontal scroll.
- One typed HTTP contract (`POST /api/contact`) exercised end to end from the browser.
- Push-to-deploy: the frontend ships to Vercel from GitHub Actions with zero manual steps after secrets are set.
- Minimal dependency surface; no build tooling beyond what Vite and FastAPI need.

**Non-Goals:**

- Real message delivery (email/Slack/DB persistence) — messages are logged and kept in memory only.
- The "randomly magical" routing logic (5% / 75% / 19.98%) and any LLM integration.
- Backend hosting/deployment — the CI pipeline covers the frontend only; the API is run locally for now.
- A custom domain / DNS cutover for `felipe.torres.com.co` (done once in the Vercel dashboard later).
- Routing/multi-page, CMS, auth, analytics, tests beyond a smoke test.
- Pixel-perfect polish, real photography, and final copy.

## Decisions

### Frontend structure

Vite `react-ts` template layout, trimmed:

```
frontend/
  index.html
  package.json
  tsconfig.json
  vite.config.ts
  .env.example            # VITE_API_BASE_URL
  public/                 # portrait + tile images/patterns
  src/
    main.tsx              # createRoot
    App.tsx               # composes sections
    styles.css            # design tokens + layout (single stylesheet, CSS custom properties)
    data/tiles.ts         # { label, href?, glyph?, image?, pattern?, accent? } — single source of truth
    components/
      Hero.tsx
      TileGrid.tsx        # renders data/tiles.ts
      Tile.tsx
      ContactSection.tsx
      ContactForm.tsx     # owns fetch + success/error state
      Companies.tsx
      Footer.tsx
    lib/api.ts            # sendContact(), reads import.meta.env.VITE_API_BASE_URL
```

Rationale: plain CSS with custom properties (no UI framework, no CSS-in-JS) keeps the dependency count minimal and the theme is a handful of tokens. Alternative considered: Tailwind — rejected as extra tooling for a layout this small.

### Design tokens & theme (from `portfolio-art-dark.png`)

One `styles.css` `:root` block: `--bg` near-white (`#FBFBFB`), `--text` near-black (`#111`), `--muted` grey (`#8A8A8A`), `--tile` charcoal (`#1E1E1E`), `--tile-text` white, `--accent` bright blue (~`#1EA7FD`), `--panel` light grey (`#ECECEC`), `--radius` ~18 px, `--gap` ~20 px, `--maxw` ~1200 px. Font: a geometric rounded sans (Poppins or similar) via a self-hosted / `@fontsource` import with a `system-ui` fallback stack — no runtime CDN. Per-tile decoration is data-driven: `glyph` (inline SVG/icon), `image` (from `public/`), `pattern` (CSS background), `accent` (used only by a future colour-variant toggle; default theme ignores it).

### Responsive strategy

Mobile-first: base styles target ~320–420 px (single column, stacked hero, stacked contact panel), then `@media (min-width: 640px)` → 2-column grid, `@media (min-width: 960px)` → 4-column grid + side-by-side hero and contact panel. Grid uses `repeat(auto-fit, minmax(...))` so tiles never overflow; headings use `clamp()`; the portrait and tile images use `max-width: 100%`. Verified at 320 / 768 / 1280 px with no horizontal scroll.

### Deployment (frontend → Vercel via GitHub Actions)

New repo-root files:

```
vercel.json                          # { "buildCommand": "npm run build" in frontend, "outputDirectory": "frontend/dist",
                                     #   "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
.github/workflows/deploy-frontend.yml
```

Workflow `deploy-frontend.yml`:
- Triggers: `push` to the default branch → production; `pull_request` → preview. `paths: ['frontend/**', 'vercel.json', '.github/workflows/deploy-frontend.yml']` to skip backend-only changes.
- Steps: checkout → `actions/setup-node` (Node 20, npm cache) → `npm ci` + `npm run build` in `frontend/` (build failure fails the job) → deploy with the Vercel CLI (`vercel pull`/`build`/`deploy --prebuilt`, `--prod` only on the default branch).
- Auth via secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`; steps reference them directly so a missing secret fails the deploy rather than silently continuing.

Alternative considered: Vercel's native Git integration (no workflow file). Rejected — the user explicitly asked for GitHub Actions, and an explicit workflow keeps the build reproducible and lets later changes add lint/test gates before deploy. One-time manual setup (create the Vercel project, add the three secrets) is documented in `frontend/README.md`; custom-domain wiring is left to the Vercel dashboard.

### Contact form state

`ContactForm` holds `message` text, a `status` union (`idle | sending | sent | error`), and an error string. On submit it calls `lib/api.ts::sendContact`. Success clears the field and shows confirmation; error keeps the text and shows the message. No form library.

### Backend structure

```
backend/
  requirements.txt         # fastapi, uvicorn[standard], pydantic (v2, bundled)
  .env.example             # FRONTEND_ORIGIN
  README.md
  app/
    __init__.py
    main.py                # create_app(): FastAPI + CORSMiddleware + routers
    config.py              # Settings from env (frontend origin, defaults)
    routers/
      health.py            # GET /health
      contact.py           # POST /api/contact
    models.py              # ContactMessage (in), ContactAck (out) Pydantic models
    store.py               # in-memory list + append(); swappable later
```

`create_app()` factory so a future test can build an app instance. CORS origin from `FRONTEND_ORIGIN` env (default `http://localhost:5173`). `POST /api/contact` validates via Pydantic model with `message: constr(min_length=1)`, appends to `store`, logs at info level, returns 201 `ContactAck`. Alternative considered: single-file `main.py` — rejected because routers/models split is the conventional FastAPI shape and barely costs lines.

### Integration contract

Request `POST /api/contact` `{ name?: string, email?: string, message: string }` → `201 { "ok": true, "received": true }`. Frontend base URL from `VITE_API_BASE_URL` (default `http://localhost:8000`). Documented in both READMEs.

## Risks / Trade-offs

- [In-memory store loses messages on restart] → Acceptable for a scaffold; `store.py` is the single seam to replace with real persistence later.
- [No spam protection on an unauthenticated public endpoint] → Out of scope now; note it for a follow-up (rate limit / captcha / turnstile) before the endpoint is deployed publicly.
- [Deployed frontend calls `POST /api/contact` but the backend is not hosted] → The contact form's error state (already specified) covers an unreachable API; `VITE_API_BASE_URL` is unset in prod until a backend deploy lands, so the form degrades gracefully rather than breaking the page.
- [Vercel secrets missing or wrong in CI] → Workflow references them directly so the deploy step fails loudly; `frontend/README.md` lists the exact three secrets and the one-time project-setup steps.
- [Colour-variant expectations] → `portfolio-art-color.png` is explicitly a variant; default build follows `portfolio-art-dark.png`, `accent` field carries the variant colours for a later toggle.
- [Font licensing / offline build] → Font is bundled (self-hosted / `@fontsource`), never fetched from a CDN at runtime, so CI builds and offline dev both work.

## Open Questions

- Final tile destination URLs (several are placeholders) — safe to fill in later without changing structure.
- Company logos for "Companies I've worked with" — section ships as a heading placeholder until assets are provided.
- Exact typeface — mock looks like Poppins; if Felipe has a specific licensed font, swap the `@fontsource` import, no structural change.
- Pointing `felipe.torres.com.co` at the Vercel project — one-time dashboard/DNS step, out of this change's automated scope.
