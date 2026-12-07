# Security System Bundle Builder

A React prototype of a multi-step bundle builder for a home security system. Shoppers pick cameras, a
plan, sensors and extra protection in a four-step accordion. A live review panel lists the
system, its totals and a financing estimate, and updates with every change.

**Stack:** React 19, MUI 9 and Vite 8 on the front end. A small Express 5 API serves the catalog JSON,
which is validated with Zod. Vitest and Testing Library run the tests.

## Getting started

Requires Node.js 22 (see `.nvmrc`; `>=20.19` works) and npm 10 or later.

```bash
npm install
npm run start:dev         # API on http://localhost:4000, app on http://localhost:5173
```

Open <http://localhost:5173>. Vite forwards `/api` requests to the API. The defaults need no
configuration. To change ports, copy `.env.example` to `.env` and edit it.

### Production build

```bash
npm run build             # type-check, then build the client (dist/client) and the server (dist/server)
npm start                 # serves the app and the API together on http://localhost:4000
```

### Scripts

| Script | Purpose |
|---|---|
| `npm run start:dev` | Runs the API (`tsx watch`) and the Vite dev server together |
| `npm run dev:client` / `npm run dev:server` | Runs one side only |
| `npm run build` | Type-check, then `vite build`, then bundle the server with esbuild |
| `npm start` | Runs the built server, which also serves `dist/client` |
| `npm run test:run` / `npm test` | Runs Vitest once / in watch mode |
| `npm run test:coverage` | Runs the tests with coverage; fails below 90% on any metric |
| `npm run lint` | ESLint, including the import-boundary rules |
| `npm run typecheck` | `tsc -b` for the client, server, test and tooling configs |

### Environment variables

| Variable | Default | Used by |
|---|---|---|
| `VITE_PORT` | `5173` | Vite dev server port |
| `VITE_API_BASE_URL` | `/api` | Axios base URL in the browser |
| `VITE_API_PROXY_TARGET` | `http://localhost:4000` | Vite `/api` proxy target |
| `PORT` | `4000` | Express port |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed CORS origin |
| `CLIENT_DIST_DIR` | `dist/client` | Built client served by `npm start` |

## Data and API

The whole UI is rendered from [`src/server/data/catalog.json`](src/server/data/catalog.json): the steps,
products, colours, badges, prices, review groups, shipping, guarantee and financing term. No product has
its own markup. All money is stored in integer cents.

The seeded quantities (`initialQuantity`) make the first load match the design. That includes the
review panel's pre-filled sensors, accessory and plan.

| Route | Response |
|---|---|
| `GET /api/catalog` | The catalog, validated with the shared Zod schema |
| `GET /api/health` | `{"status":"ok"}` |
| Anything else | `404 {"status":"error","message":"Not found: …"}` |

If the catalog fails validation, the server logs the Zod issues and returns a `500` instead of sending
broken data. The client shows a retryable error state.

## Project structure

```
src/
  main.tsx              App entry: theme, error boundary, root render
  shared/               Zod catalog schema, derived types, constants (shared by client and server)
  server/               Express app: config, routes, controllers, services, middleware, data/catalog.json
  client/
    api/                Axios client and the catalog endpoint
    app/                App shell: loads the catalog, shows loading/error states
    components/         Reusable UI: quantity stepper, price stack, thumbnail, badge, icons…
    features/bundle-builder/
      components/       Builder steps, product card, variant selector, review panel, order summary…
      context/          BundleProvider: the single source of truth for quantities and active colours
      hooks/            useBundle, useBundleSummary (review lines, grouping, totals)
      state/            Reducer, initial-state/sanitising helpers, localStorage persistence
    hooks/              Generic hooks: useCatalog, useAccordion, useMoney
    styles/             MUI theme and design tokens (colours, type, spacing, radii, breakpoints)
    utils/              Pricing, selection counts, quantity clamping, storage
  __tests__/            Front-end unit and integration tests
public/                 Favicon, product illustrations (SVG) and the guarantee seal
```

The import aliases are `@/client/*`, `@/server/*` and `@/shared/*`. ESLint (`no-restricted-imports`)
stops the client and server from importing each other, and stops shared code from importing either.

## How it works

- **One state, two views.** `BundleProvider` holds a reducer with `quantities` and `activeVariants`.
  The product cards and the review panel both read from it and write through the same `setQuantity`,
  so their steppers always agree. The review lines and totals are worked out from that state, never
  stored separately.
- **Colours.** A product without colours is stored under `productId`. A product with colours is stored
  under `productId:variantId`, so each colour keeps its own quantity. The card stepper edits only the
  active colour. The review panel shows one line for every colour above zero, whichever colour the
  card shows. For example, add 2 White and switch to Grey: the card reads 0 and White ×2 stays in the
  review panel.
- **"N selected".** This is the number of distinct products in the step with any quantity above zero.
  Extra units and extra colours of the same product don't add to it.
- **Plans.** The plan step uses Select/Selected buttons. Choosing one plan clears the other.
- **Required Sense Hub.** The hub is fixed at quantity 1, so both of its stepper buttons are disabled.
- **Totals.**
  - Total = line totals + shipping.
  - Compare-at total = line compare-at totals + shipping (never below the total).
  - Savings = compare-at total − total.
  - Monthly = ceil(total / 12).
  - The default system comes to $209.87 (was $260.79), saving $50.92, or $17.49/mo. See
    [Design decisions](#design-decisions) for why this differs from the Figma total.
- **Save my system for later.** The link writes
  `{ version, savedAt, state: { quantities, activeVariants } }` to the localStorage key
  `bundle-builder:system`. On the next load, a valid save is restored, including each card's
  active colour. It is cleaned against the current catalog first:
  - unknown products and colours are dropped
  - quantities are clamped to the allowed range
  - the hub minimum is enforced

  A corrupt or old-version save is ignored and the seeded system loads instead. Saving is
  explicit, so unsaved changes are not kept.
- **Checkout** opens a confirmation dialog with the total.

## Responsive layout

The Figma file has two frames, and they are used differently:

- **Frame 1736 is the desktop design** and is matched closely:
  - all five camera cards on one row
  - the four steps stacked below them
  - the review panel at full width under the builder, with line items on the left and the guarantee,
    total and Checkout on the right
- **The second frame (review panel as a right-hand sidebar) is a suggested tablet layout.** The
  designer's Figma comment says it isn't meant to be pixel-perfect and can be ignored as long as the
  page is fully responsive. The sidebar layout is used at mid widths, where one row of cards would
  be too cramped.

| Width | Builder | Review panel |
|---|---|---|
| ≥ 1440px (Figma desktop) | Cards on one row at the Figma width (224.6px), image on top | Full width below the builder, two inner columns: items on the left; guarantee, total and Checkout on the right |
| 1200–1439px | Three cards per row, image on top | Sticky 400px sidebar on the right |
| 900–1199px | Two cards per row, image on top | Sticky 400px sidebar on the right |
| 600–899px | Two cards per row, image beside the text | Below the builder, items and summary side by side |
| < 600px (phone) | One card per row, image beside the text | Below the builder, one column |

Content is capped at 1261px wide: Figma's 1213px content width plus the page gutters. Below 900px a
"Let's get started!" heading is added above the steps.

## Design decisions

- **Totals come from real prices, not from the numbers in Figma.** The Figma numbers don't add up.
  Its review panel lists Wyze Cam Pan v3 ×2 at $47.98, but the card price is $34.98 each, so two
  cost $69.96. Figma's $187.89 total is built on that $47.98.
  - The app multiplies price by quantity on every line, so the same system totals **$209.87** (was
    $260.79). The savings, **$50.92**, are the same as in Figma.
  - Figma's "as low as $19.19/mo" doesn't match its own total either. The app shows
    ceil(total ÷ 12) = **$17.49/mo**, and the 12-month term is set in the catalog (`financingMonths`).
- **The monthly plan is counted in the total**, as Figma does. Its $187.89 includes the $9.99 plan.
- **"Next" follows the step order.** Figma's two frames label the step 1 button differently: "Next:
  Choose your sensors" in one and "Next: Choose your plan" in the other. The app always names the
  step that actually comes next: plan, then sensors, then extra protection. The last step's button,
  "Next: Review your system", closes the accordion and scrolls to the review panel.
- **The review panel copies the design's line types.**
  - Cameras, sensors and accessories have a thumbnail and a stepper.
  - The plan line has the plan icon and no stepper, as in Figma.
  - The Sense Hub is marked "(Required)", shows FREE with its $29.92 price struck through, and both
    stepper buttons are disabled.
  - Shipping shows FREE with $5.99 struck through. That struck-through shipping price is not added to
    the savings, which keeps the savings figure the same as in Figma.
- **Plans are chosen, not counted.** The Figma frames don't show the plan step open. A plan is a
  single choice, so its cards use Select/Selected buttons in place of steppers. Choosing one plan
  clears the other.
- **Colour chips** have an active state: a highlighted border and background on the chip whose
  quantity the stepper shows. The brief made chip styling optional. The selection and quantity
  behaviour is the part that matters, and it is covered by tests.
- **Per-product card text size.** In Frame 1736 the Floodlight card uses a 16px title and a 12px
  description, smaller than the other cards, so its long name fits on one line. This comes from the
  data, not the component: the product has `"compactText": true` in the catalog, and the card
  applies the smaller sizes on the one-row desktop layout. Narrower layouts have room for the
  normal sizes.
- **Figtree instead of Gilroy.** The design uses Gilroy (and TT Norms Pro on the Checkout button).
  Both are paid fonts that can't be shipped in a public repo. Figtree is a free font with a similar
  geometric look, and it uses the same weights: Regular, Medium, SemiBold and Bold. Sizes, line
  heights and letter spacing follow the Figma values, though text runs slightly wider.
- **Colour names in the review panel.** Figma shows a single colour per product, so its review lines
  have no colour name. The brief requires each colour to get its own line (White ×2 next to
  Grey ×1), so each line adds the colour name under the product name to tell them apart.
- **Tokens, not one-off values.** Colours, type (Figtree), spacing, corner radii, card sizes and
  breakpoints live in `src/client/styles/tokens` and the MUI theme. Components use those tokens
  instead of hard-coded values.
- **Accessibility:**
  - steps are real accordion buttons with `aria-expanded`
  - steppers are labelled groups ("Increase quantity of Wyze Cam v4 (White)")
  - colour chips are toggle buttons
  - the total is announced when it changes
  - smooth scrolling is turned off when the user prefers reduced motion

## Technical decisions and tradeoffs

- **Express API instead of a static JSON import.** This is the optional bonus. The schema lives in
  `src/shared`, so the server checks the data and the client gets the same types. The cost is a second
  process during development, which `npm run start:dev` starts alongside the client.
- **MUI as the base.** Accordion, toggle buttons, dialog and snackbar come with keyboard and ARIA
  support. The cost is overriding MUI's defaults to match the design. Those overrides live in the
  theme and in each component's `*.styles.ts` file.
- **Reducer + context, no state library.** The state is two small maps, so Redux or Zustand would add
  weight for no gain. Review lines and totals are worked out from the state when needed, so they can't
  drift out of sync.
- **Saving only on request.** The brief describes an explicit "Save for later" action, so nothing is
  saved automatically. Loading a save is defensive because a save can outlive a catalog change. A save
  that is broken or from an older version is ignored, and the default system loads instead.

## Tests

```bash
npm run test:run        # 63 tests
npm run test:coverage   # same, with a coverage report in coverage/
```

Coverage is measured over every source file in `src/`, not just the files the tests import. Process
entry points (`src/main.tsx`, `src/server/index.ts`) and type-only modules are left out.
`test:coverage` fails if statements, branches, functions or lines drop below **90%**. Today all four
are well above that: 100% of statements, lines and functions, and about 98% of branches.

- **Front end** (`src/__tests__/`):
  - **State and pricing:**
    - per-colour quantities and line removal at zero
    - cleaning a saved system (unknown lines, bad numbers, the hub minimum)
    - the seeded totals and the selected count
  - **Integration tests** that render the real builder and review panel:
    - the colour/quantity behaviour from the brief
    - card ↔ review stepper sync and live totals
    - the accordion, the Next buttons and the scroll to the review panel
    - choosing a plan, which allows only one
    - the locked Sense Hub
    - checkout, saving (including a failed save) and restoring after a remount
    - the empty state
  - **App shell:** loading, error and retry, cancelling the request on unmount, and the error boundary.
- **Back end** (`src/server/`):
  - API routes and error handling (404, 400, 500)
  - CORS
  - single-page-app fallback hosting
  - config loading
  - catalog schema validation

## Not finished / known gaps

- **Product images are illustrations, not product photos.** The SVGs in `public/images` are drawn
  product illustrations, and `guarantee-seal.png` is a simple seal. Their filenames match the catalog
  paths, so real product photos can replace them under the same names.
- **Spacing is close to Figma, but not guaranteed pixel-perfect.** I had access to the Figma file
  but not to Dev Mode. Sizes, colours and fonts were taken from the properties panel on the right,
  but without Dev Mode the exact spacing and margins between elements aren't available. Some
  spacing may still be a few pixels off, and the substitute font (Figtree for Gilroy) makes text
  run slightly wider.
- **Learn More links** point to `#`, because the prototype has no product pages.
- **Checkout** opens a confirmation dialog only. There is no payment flow.
