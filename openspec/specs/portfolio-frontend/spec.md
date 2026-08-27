# portfolio-frontend Specification

## Purpose

Defines the visitor-facing single-page portfolio site: a bento-grid landing page that introduces Felipe, links out to his work and profiles, and hosts the contact entry point, deployed continuously to Vercel. It is the shell every later frontend feature builds on.

## Requirements

### Requirement: Single-page application shell

The frontend SHALL be a client-rendered single-page application served from a static build. It SHALL mount into a single root DOM node, render without any backend available (except the contact form), and expose a documented local development command and production build command.

#### Scenario: App loads standalone

- **WHEN** the built site is served and opened in a browser with the backend offline
- **THEN** the full landing page renders (hero, link grid, contact section, companies section, footer) with no uncaught errors

#### Scenario: Developer runs the app locally

- **WHEN** a developer follows the frontend README run instructions
- **THEN** a dev server starts and serves the site with hot reload

### Requirement: Intro / hero section

The landing page SHALL display a hero section containing the headline "Punching keyboards for profit.", an introductory paragraph naming Felipe (with "Felipe" emphasised), and a portrait image set against a bright-blue organic blob shape as in the mockup. The hero SHALL be the first content in the document reading order.

#### Scenario: Hero renders

- **WHEN** the landing page is displayed
- **THEN** the headline text, the intro paragraph, and the portrait image (with its blue accent shape) are visible at the top of the page

#### Scenario: Hero stacks on narrow viewports

- **WHEN** the landing page is viewed below the mobile breakpoint
- **THEN** the portrait and the text stack vertically and both remain fully visible without clipping

### Requirement: Bento grid of link tiles

The landing page SHALL render a grid of rounded dark tiles below the hero, styled to match the mockup. Each tile SHALL have a label and an outbound destination. Each tile MAY additionally carry a decorative treatment — a background pattern (e.g. binary digits for Software Engineering, a music staff for Music, a letter grid for Writing), a background image (e.g. Alfonsina, Aerial silks), a logo/glyph (e.g. GitHub, Spotify, X, codeinplace), and an optional accent colour used by the colour variant (`portfolio-art-color.png`). The tile set SHALL include at least: Software Engineering, Music, Writing, Misc, GitHub, Alfonsina, Blog, codeinplace, CV, Classic, Goodreads, Strava, PCiA, Spotify, X, Aerial silks. Tile content (label, destination, decoration, accent) SHALL be configurable in one place (a data module) rather than hard-coded across components.

#### Scenario: Tiles render from data

- **WHEN** the landing page is displayed
- **THEN** one tile appears for each entry in the tile data module, each showing its label and any configured decoration

#### Scenario: Tile navigates

- **WHEN** a visitor activates a tile that has a destination URL
- **THEN** the browser navigates to that URL

#### Scenario: Placeholder tile

- **WHEN** a tile has no destination configured yet
- **THEN** the tile still renders and does not produce a broken link or error when activated

#### Scenario: Tiles reflow responsively

- **WHEN** the viewport width changes between narrow (mobile), medium (tablet), and wide (desktop)
- **THEN** the grid shows 1, 2, and 4 columns respectively (matching the mockup at desktop), with consistent gaps and no horizontal page scroll

### Requirement: Contact section

The landing page SHALL include a "Contact me" section rendered as a light rounded panel (as in the mockup) containing the explanatory blurb about the "randomly magical" chat box on one side and a chat-style message box on the other, with an "Ask away!" prompt and a "Type here" input. The message input SHALL be a labelled form control with a visible submit affordance.

#### Scenario: Contact section renders

- **WHEN** the landing page is displayed
- **THEN** the "Contact me" heading, the explanatory text, and an editable message field with a submit control are visible within the panel

#### Scenario: Contact panel stacks on narrow viewports

- **WHEN** the landing page is viewed below the mobile breakpoint
- **THEN** the blurb and the message box stack vertically and the message box remains usable at full width

### Requirement: Companies and footer sections

The landing page SHALL include a "Companies I've worked with" section heading and a footer showing the site domain `felipe.torres.com.co`.

#### Scenario: Lower page sections render

- **WHEN** the visitor scrolls to the bottom of the landing page
- **THEN** the "Companies I've worked with" heading and the footer domain text are visible

### Requirement: Visual design matches the mockup

The landing page SHALL visually match `uidesign/portfolio-art-dark.png`: a light (near-white) page background, near-black body text, dark charcoal rounded tiles with white text, a bright-blue accent colour (hero blob and the "Ask away!" bubble), a light-grey rounded contact panel, and a geometric rounded sans-serif typeface. Colours, corner radii, and spacing SHALL be defined as reusable design tokens in one stylesheet rather than scattered literals. `portfolio-art-color.png` is a per-tile colour variant and MAY be supported via the tile accent field but SHALL NOT be the default.

#### Scenario: Theme fidelity

- **WHEN** the landing page is rendered and compared to `uidesign/portfolio-art-dark.png`
- **THEN** background, text, tile, accent, and panel colours match the mockup, and the page does not render as a dark-background theme

#### Scenario: Tokens are centralised

- **WHEN** a maintainer changes the accent colour token
- **THEN** the hero accent shape and the contact prompt bubble both update from that single definition

### Requirement: Responsive from 320 px up

The layout SHALL be built mobile-first and SHALL be usable and free of horizontal page scrolling at every viewport width from 320 px upward. Text SHALL scale fluidly (no fixed pixel font sizes for headings), interactive targets SHALL be at least 44 px, and images SHALL never exceed their container width. Breakpoints SHALL be expressed with `min-width` media queries or intrinsic CSS (e.g. grid `auto-fit`/`minmax`, `clamp()`).

#### Scenario: Small phone

- **WHEN** the landing page is viewed at 320 px width
- **THEN** all sections stack vertically in one column, controls are tappable, and `document.documentElement.scrollWidth` does not exceed the viewport width

#### Scenario: Tablet

- **WHEN** the landing page is viewed at ~768 px width
- **THEN** the bento grid shows an intermediate column count and the hero/contact panel remain readable

#### Scenario: Desktop

- **WHEN** the landing page is viewed at 1280 px width
- **THEN** the bento grid displays in the 4-column arrangement of the reference design, centred within a bounded max content width

### Requirement: Continuous deployment to Vercel

The frontend SHALL be deployed to Vercel by a GitHub Actions workflow triggered by repository pushes. A push to the default branch SHALL produce a production deployment; a pull request SHALL produce a preview deployment. The workflow SHALL build the Vite app and SHALL authenticate to Vercel using repository secrets (no credentials committed). A `vercel.json` SHALL declare the build output and SPA routing (all paths served `index.html`). The repository SHALL document the required secrets (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`).

#### Scenario: Merge to default branch deploys production

- **WHEN** a commit lands on the default branch
- **THEN** the workflow runs, builds the frontend, and deploys it to the Vercel production environment

#### Scenario: Pull request gets a preview

- **WHEN** a pull request is opened or updated
- **THEN** the workflow builds the frontend and publishes a Vercel preview deployment for that pull request

#### Scenario: Missing secrets fail loudly

- **WHEN** the workflow runs without the required Vercel secrets configured
- **THEN** the deploy step fails with a clear error rather than publishing a broken or unauthenticated deployment

#### Scenario: Build failure blocks deployment

- **WHEN** the Vite build fails (type or bundling error)
- **THEN** the workflow fails and no deployment is published
