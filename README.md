# Mouv Africa

Property discovery web app for the Mouv API. Built with React, TypeScript, Tailwind CSS, TanStack Query and Vite.

## Getting started

Requires Node.js 22.12 or later.

```bash
npm install
cp .env.example .env.development
npm run dev
```

| Command             | Purpose                                             |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Start the development server                        |
| `npm run check`     | Run everything CI runs: format, lint, tests, build  |
| `npm run test`      | Run the tests once (`test:watch` to keep them open) |
| `npm run typecheck` | Type-check without building                         |
| `npm run format`    | Format all files                                    |

## Project structure

```text
src/
├── app/            App shell: router, query client, page layout
├── pages/          One component per route; composes features
├── features/       Product areas, each with its own API calls, hooks and components
│   ├── auth/       Firebase sign-in and session handling
│   └── listings/   Browsing, searching, viewing and saving listings
├── components/ui/  Generic UI with no product knowledge
├── lib/            Generic infrastructure: Mouv API client, persistent store
├── config/         Environment variables and route paths
├── styles/         Tailwind theme (design tokens) and base styles
└── test/           Test setup
```

Conventions:

- Imports point down this list: `app` → `pages` → `features` → `components`, `lib`, `config`.
- Code outside a feature imports it through its `index.ts`.
- API records are converted to app types in `listing-mapper.ts`; components never see raw API data.
- Colours come from the theme in `styles/global.css`, not hex values in components.
- Tests sit next to the code they cover.

## Configuration

`VITE_*` values are embedded in the browser bundle at build time, so they must never contain secrets. Redeploy after changing them.

| Variable                | Required | Purpose                                                        |
| ----------------------- | -------- | -------------------------------------------------------------- |
| `VITE_CORE_URL`         | No       | Mouv API base URL. Defaults to the production API              |
| `VITE_FIREBASE_API_KEY` | No       | Web API key of the Firebase project. Has a default in `env.ts` |
| `VITE_SKEY`             | No       | API key for signed-out visitors. Not currently needed          |

## Deployment

Leave `VITE_FIREBASE_API_KEY` unset in Vercel. Production sign-in uses the default key in `src/config/env.ts`; the `mouv-africa` Firebase project's key works for local development but not on the live site.

Vercel deploys `main` to production. The browser calls the Mouv API directly, which works because that API allows requests from any origin. `/api/core` is a development-only proxy, so never use it as `VITE_CORE_URL` in production.
