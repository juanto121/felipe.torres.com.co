## 1. Backend scaffold

- [x] 1.1 Create `backend/requirements.txt` with `fastapi`, `uvicorn[standard]`, `pydantic`
- [x] 1.2 Create `backend/app/` package: `__init__.py`, `config.py` (Settings reads `FRONTEND_ORIGIN`, default `http://localhost:5173`)
- [x] 1.3 Add `backend/app/models.py` with `ContactMessage` (name?, email?, message min length 1) and `ContactAck` Pydantic models
- [x] 1.4 Add `backend/app/store.py` with an in-memory list and `append()` helper
- [x] 1.5 Add `backend/app/routers/health.py` exposing `GET /health` returning `{"status": "ok"}`
- [x] 1.6 Add `backend/app/routers/contact.py` exposing `POST /api/contact` → validate, append to store, log, return 201 `ContactAck`
- [x] 1.7 Add `backend/app/main.py` with `create_app()` wiring FastAPI, `CORSMiddleware` from config, and both routers; module-level `app = create_app()`
- [x] 1.8 Add `backend/.env.example` (`FRONTEND_ORIGIN`) and `backend/README.md` with install + `uvicorn app.main:app --reload` run steps
- [x] 1.9 Verify: start the server, `curl /health` returns 200, `curl -XPOST /api/contact` with a message returns 201, empty message returns 422 (also checked: missing/malformed → 422, CORS preflight from `localhost:5173` allowed, OpenAPI lists both paths)

## 2. Frontend scaffold

- [x] 2.1 Scaffold Vite React+TS app in `frontend/` (`index.html`, `package.json`, `tsconfig.json`, `vite.config.ts`, `src/main.tsx`, `src/vite-env.d.ts`)
- [x] 2.2 Add `frontend/.env.example` with `VITE_API_BASE_URL=http://localhost:8000`
- [x] 2.3 Add the bundled font — `@fontsource/poppins` (400/600/700) imported in `main.tsx`, `--font` stack falls back to `system-ui`; no runtime CDN
- [x] 2.4 Add `src/styles.css` `:root` design tokens matching `uidesign/portfolio-art-dark.png` — `--bg` #fcfcfc, `--text` #121212, `--muted`, `--tile` #1e1e1e + white `--tile-text`, `--accent` #1da6f2, `--panel` #ececec, `--radius`, `--gap`, `--maxw` — plus mobile-first base layout
- [x] 2.5 Add `src/data/tiles.ts` — typed `Tile[]` with `{ label, href?, glyph?, image?, pattern?, headline?, labelTopLeft?, showLabel?, accent? }` for all 16 reference tiles; decoration populated (binary/staff/letter patterns, glyphs, images) to match the mock
- [x] 2.6 Add `frontend/public/` assets — `portrait.svg` + `tiles/{github,stanford,goodreads,strava,spotify,x,alfonsina,aerial-silks}.svg` referenced by `tiles.ts` and `Hero.tsx`
- [x] 2.7 Add `src/lib/api.ts` with `sendContact(payload)` → `POST {VITE_API_BASE_URL}/api/contact`, friendly errors for network / 422 / 5xx

## 3. Frontend layout components

- [x] 3.1 `components/Hero.tsx` — headline "Punching keyboards for profit.", intro paragraph (emphasised "Felipe"), portrait image over the bright-blue blob (`.hero__portrait::before`)
- [x] 3.2 `components/Tile.tsx` + `components/TileGrid.tsx` — CSS Grid bento (1 → 2 → 4 columns via `min-width` media queries; spec allows this in place of `auto-fit`/`minmax`), renders glyph/image/pattern decoration from `data/tiles.ts`; no-href / `"#"` tiles render as non-clickable placeholders
- [x] 3.3 `components/ContactSection.tsx` — light rounded panel: "Contact me" heading + magical-chatbox blurb + secret line on one side, `.chat` box ("Ask away!" bubble) embedding `ContactForm` on the other
- [x] 3.4 `components/ContactForm.tsx` — labelled "Type here" field + Send button; `status` state (`idle|sending|sent|error`); verified: success clears field, error keeps typed text
- [x] 3.5 `components/Companies.tsx` ("Companies I've worked with" heading + placeholder) and `components/Footer.tsx` (`felipe.torres.com.co` link, hairline top border)
- [x] 3.6 `App.tsx` — composes Hero, TileGrid, ContactSection, Companies, Footer in reading order inside `.page` (centred within `--maxw`)
- [x] 3.7 `min-width` media queries at 640 px (2-col) and 960 px (4-col + side-by-side hero and contact panel); all headings use `clamp()`
- [x] 3.8 Verified via headless Chrome (CDP device metrics) at 320/360/375/390/414/600/768/1280 px — grid 1→2→4 cols, Send button 44 px tall, `scrollWidth === clientWidth` (zero horizontal overflow) at every width

## 4. Frontend deployment (Vercel via GitHub Actions)

- [x] 4.1 Add repo-root `vercel.json` — `framework: vite`, `installCommand`/`buildCommand` target `frontend/`, `outputDirectory` `frontend/dist`, SPA rewrite of `/(.*)` → `/index.html`
- [x] 4.2 Add `.github/workflows/deploy-frontend.yml` — `push` to `main` (production) + `pull_request` (preview), `paths` filtered to `frontend/**` / `vercel.json` / the workflow; checkout → setup-node 20 + npm cache → `npm ci` && `npm run build` in `frontend/` (fail-fast) → Vercel CLI deploy (`--prod` only on `push`); `concurrency` cancels superseded runs
- [x] 4.3 Secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` set as job `env`; explicit "Check required secrets" step exits non-zero with `::error::` if any is empty
- [x] 4.4 `frontend/README.md` documents one-time Vercel project creation, the three GitHub secrets (with where to find each), and preview-vs-production triggers
- [x] 4.5 Verified: `npm run build` in `frontend/` succeeds and emits `frontend/dist/`; `actionlint 1.7.12` reports the workflow clean

## 5. Integration check

- [x] 5.1 Ran backend + built frontend together; headless-Chrome-driven contact submit → backend logs the message, returns 201, form shows "Thanks — your message is on its way." and clears the field
- [x] 5.2 Stopped the backend, resubmitted → form shows the error status and the typed text ("hello from cdp e2e") remains in the field
- [x] 5.3 With the backend offline the full page renders (hero, 16 tiles, contact panel, companies, footer); no fetch happens until submit, no console errors
- [x] 5.4 `vite preview` of `frontend/dist` serves the page and returns `index.html` (200) for a deep path — SPA routing intact; CORS preflight from the frontend origin returns 200 with correct `Access-Control-Allow-*` headers
