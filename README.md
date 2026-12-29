# Rest Countries

A responsive country explorer built for the Frontend Mentor REST Countries challenge. Browse 250 countries, search and filter them, open detail pages, and switch between light and dark themes.

<div align="center">
  <a href="https://tanstack.com/start/latest">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Tanstack%20Start.svg?theme=green&amp;logo=tanstack&amp;mode=dark">
      <img alt="badge" src="https://shieldcn.dev/badge/Tanstack%20Start.svg?theme=green&amp;logo=tanstack&amp;mode=light">
    </picture>
  </a>
  <a href="https://react.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/React.svg?variant=branded&amp;brand=react">
      <img alt="React" src="https://shieldcn.dev/badge/React.svg?variant=branded&amp;brand=react&amp;mode=light">
    </picture>
  </a>
  <a href="https://www.typescriptlang.org/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/TypeScript.svg?brand=typescript&amp;mode=dark">
      <img alt="TypeScript" src="https://shieldcn.dev/badge/TypeScript.svg?brand=typescript&amp;mode=light">
    </picture>
  </a>
  <a href="https://tailwindcss.com/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Tailwind%20CSS.svg?brand=tailwindcss&amp;mode=dark">
      <img alt="Tailwind CSS" src="https://shieldcn.dev/badge/Tailwind%20CSS.svg?brand=tailwindcss&amp;mode=light">
    </picture>
  </a>
</div>

![](./public/screenshot.png)

<details>
<summary>Table of Contents</summary>

- [What This Does](#what-this-does)
- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Setup](#setup)
  - [Scripts](#scripts)
- [How It Works](#how-it-works)
- [What I Learned](#what-i-learned)
- [Author](#author)
- [Acknowledgements](#acknowledgements)

</details>

## What This Does

Rest Countries is a server-rendered country directory built from the Frontend Mentor "REST Countries API with color theme switcher" design. The original challenge used a live API, because that API is now paid, all 250 countries ship with the app as a bundled JSON dataset, while flag images load from [flagcdn.com](https://flagcdn.com).

You can search and filter countries on the home page, open a detail page for any country, jump across its bordering countries, and return to the exact page, search, region filter, and scroll position you left behind.

## Demo

- **Live site:** <https://rest-countries-api.forceclose.workers.dev/>
- **Local:** run `pnpm dev` and open <http://localhost:3000>

## Features

- **Country grid + pagination** - 24 cards per page across the 250-country dataset, with Previous/Next controls and a `page x of y` readout.
- **Search** - case and diacritic-insensitive substring matching (`curacao` finds Curaçao) plus a clear button that returns focus to the input.
- **Region filter** - dropdown listing every region present in the data (Africa, Americas, Antarctic, Antarctic Ocean, Asia, Europe, Oceania, Polar), usable together with search.
- **URL-driven state** - `page`, `q`, and `region` live in the URL and are validated with Zod. Deep links work, invalid values fall back to defaults, out-of-range pages redirect to the last page, and changing search or region resets to page 1.
- **Country detail pages** - `/detail/:alpha3Code` (case-insensitive) shows flag, native name, population, region, subregion, capital, top-level domain, currencies, languages, and border countries. Missing optional fields are hidden, and unknown codes render a "Country Not Found" state.
- **Preserved navigation context** - opening a country or hopping through border countries and pressing Back restores the original list view (page, search, region, and scroll position).
- **Light/dark theme** - toggle persisted in `localStorage` and applied by an inline script before hydration so there is no flash on reload (defaults to dark).
- **Auto-hide header** - sticky header that hides while scrolling down, reappears when scrolling back up, and gains a translucent backdrop blur once the page has left the top. Built with CSS scroll-state container queries. Browsers without support keep a plain sticky header.
- **Accessible, responsive UI** - semantic landmarks, screen-reader headings and labels, `aria-live` pagination updates, keyboard-accessible menu, visible focus rings, and smooth scrolling that respects `prefers-reduced-motion`.
- **Tested** - Vitest unit tests (schemas, hooks, utils, dataset) and Playwright e2e suites (home, search, region filter, detail, not-found, theme) run in CI.

## Tech Stack

| Layer         | Tech                                                                                                                                           |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework     | TanStack Start + React 19 (TanStack Router file-based routing, TanStack Query)                                                                 |
| Styling       | Tailwind CSS v4 (CSS-first `@theme` tokens, `light-dark()` colors, CSS anchor positioning, scroll-state container queries, logical properties) |
| UI primitives | Base UI (`@base-ui/react`), Lucide icons                                                                                                       |
| Validation    | Zod v4 (dataset and URL search-param schemas)                                                                                                  |
| Data          | Bundled `src/data/data.json` (250 countries), flags from flagcdn.com                                                                           |
| Testing       | Vitest + Testing Library, Playwright                                                                                                           |
| Tooling       | Vite 8, TypeScript 7, Biome, pnpm 12.5.1                                                                                                       |
| Hosting       | Cloudflare Workers (Cloudflare Vite plugin + `cf` CLI)                                                                                         |

## Getting Started

### Prerequisites

- **Node.js 22.12+** (minimum required by TanStack Start)
- **pnpm 12.5.1** (pinned via `packageManager` in `package.json`)

### Setup

1. Clone the repository

   ```bash
   git clone https://github.com/forceclosee/rest-countries-api.git
   ```

2. Go to the project directory

   ```bash
   cd rest-countries-api
   ```

3. Install dependencies

   ```bash
   pnpm install
   ```

4. Start the dev server

   ```bash
   pnpm dev
   ```

   Then open <http://localhost:3000>.

### Scripts

| Command                | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `pnpm dev`             | Start the Vite dev server on port 3000                              |
| `pnpm build`           | Build the production bundle                                         |
| `pnpm preview`         | Preview the production build locally                                |
| `pnpm deploy`          | Build and deploy to Cloudflare Workers with the `cf` CLI            |
| `pnpm test`            | Run unit tests, then Playwright e2e tests                           |
| `pnpm test:unit`       | Run unit tests once (Vitest)                                        |
| `pnpm test:unit:watch` | Run unit tests in watch mode                                        |
| `pnpm test:e2e`        | Run e2e tests (Playwright starts the dev server automatically)      |
| `pnpm test:e2e:ui`     | Run e2e tests in Playwright UI mode                                 |
| `pnpm check`           | Run Biome checks (lint + format)                                    |
| `pnpm fix`             | Apply Biome lint fixes and formatting                               |
| `pnpm lint`            | Run the Biome linter                                                |
| `pnpm format`          | Run the Biome formatter                                             |
| `pnpm cf-typegen`      | Generate Cloudflare Workers types (`cf workers types`)              |
| `pnpm generate-routes` | Alias of `pnpm build` (regenerates the route tree via `vite build`) |

E2E tests need Playwright browsers installed once: `pnpm exec playwright install chromium`. CI (`.github/workflows/test.yml`) runs `pnpm test:unit` and `pnpm test:e2e` on pushes and pull requests.

## How It Works

- **Validated data, loaded once.** `getCountries` is a TanStack Start server function that reads the bundled JSON and validates all 250 records with Zod. TanStack Query caches the result with `staleTime: Infinity`, so the home and detail routes share a single fetch. Derived list data (normalized search keys, slugified regions, formatted populations) is computed by `getCleanCountries` and `getFilteredCountries` in `src/utils/countries.ts`.
- **The URL is the state.** `page`, `q`, and `region` are parsed by `searchSchema` in `src/lib/schema/search-schema.ts`. Search and filter updates navigate with `replace: true`, keep the other params, and reset the page. The home route loader redirects out-of-range pages to the last valid page.
- **List context survives detail navigation.** List links store the current search and a `detailDepth` counter in TanStack Router history state (`src/lib/list-search-state.ts`). Border-country links increment that depth, and Back calls `router.history.go(-detailDepth)` so you can hop through several borders and still land on the original filtered page at the same scroll position.
- **Theme before paint.** A small inline script rendered with `ScriptOnce` reads the stored theme from `localStorage` and sets `data-theme` on `<html>` before hydration. `ThemeToggle` updates the same key afterwards, and CSS `light-dark()` colors follow the resulting `color-scheme`.
- **Modern CSS where it helps.** Layout uses fluid `clamp()` tokens, CSS logical properties, anchor positioning for the search icon, clear button, and dropdown, scroll-state container queries to auto-hide the header on scroll, and progressive `@supports` enhancements (`corner-shape: squircle`, `text-box` trimming).

## What I Learned

- **Pagination is easier when the URL owns the state.** I kept `page` in the URL next to `q` and `region`, validated it with Zod, and derived `maxPage` from the filtered results. The list hook just slices the filtered array using `PAGE_SIZE = 24`, while the route loader redirects out-of-range pages to the last available page. Prev/Next are links that update only `page`, disabled controls drop `href` and expose `aria-disabled`, and changing the search or region resets to page 1 so a filter never lands on an empty page.
- **Preserving navigation context takes more than a Back link to `/`.** Returning from a detail page would lose the list's page, search, region, and scroll position. I store the list search params and a `detailDepth` counter in TanStack Router history state. Each border-country click increments the depth, and Back calls `router.history.go(-detailDepth)` to unwind multiple detail hops in one step. That lands on the exact list view the user left, with the same filters and scroll position. The Back link still points to `/` with the stored search as a fallback for direct visits and modifier clicks.

## Author

- GitHub - [Force Close](https://github.com/forceclosee)
- Frontend Mentor - [@forceclosee](https://www.frontendmentor.io/profile/forceclosee)
- X - [@forceclosee](https://x.com/forceclosee)

## Acknowledgements

- Challenge brief and designs: [REST Countries API with color theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca) (original brief kept in [`.docs/README.md`](./.docs/README.md))
- Country data: bundled snapshot provided by the challenge (250 countries, 2024 population estimates)
- Flag images served by [flagcdn.com](https://flagcdn.com)

---

_Last reviewed: December 2026_
