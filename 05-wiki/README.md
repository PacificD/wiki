# useMotionValue docs site

This project is a React Router SSR documentation site for the repository note system.

![05-wiki docs architecture](./docs/05-wiki-architecture.png)

Architecture source: [`./docs/05-wiki-architecture.svg`](./docs/05-wiki-architecture.svg)

## Commands

- `cd 05-wiki && pnpm install`
- `cd 05-wiki && pnpm build:content`
- `cd 05-wiki && pnpm dev`
- `cd 05-wiki && pnpm test`
- `cd 05-wiki && pnpm build`
- `cd 05-wiki && DOCS_SHARED_PASSWORD='correct horse battery staple' DOCS_SESSION_SECRET=secret DOCS_AUTH_VERSION=v1 pnpm preview`
- `cd 05-wiki && pnpm test:e2e`

## Local workflow

1. Use Node `22` or any version `>=20`.
2. Install dependencies with `cd 05-wiki && pnpm install`.
3. Install Playwright browsers once with `cd 05-wiki && pnpm exec playwright install`.
4. Generate content data with `cd 05-wiki && pnpm build:content`.
5. Run local development with `cd 05-wiki && DOCS_SHARED_PASSWORD='correct horse battery staple' DOCS_SESSION_SECRET=secret DOCS_AUTH_VERSION=v1 pnpm dev`.
6. Run checks with `cd 05-wiki && pnpm test`.
7. Verify production output with `cd 05-wiki && DOCS_SHARED_PASSWORD='correct horse battery staple' DOCS_SESSION_SECRET=secret DOCS_AUTH_VERSION=v1 pnpm build && pnpm test:e2e`.
8. Preview the SSR build locally with `cd 05-wiki && DOCS_SHARED_PASSWORD='correct horse battery staple' DOCS_SESSION_SECRET=secret DOCS_AUTH_VERSION=v1 pnpm preview`.

The manifest is generated at `05-wiki/app/generated/content-manifest.json` during `pnpm build:content` and as part of `pnpm build`.

## SSR runtime notes

- SSR mode is enabled in `05-wiki/react-router.config.ts`.
- Netlify deploys the app through `@netlify/vite-plugin-react-router`, which generates the supported React Router SSR runtime for Netlify Functions.
- `@netlify/vite-plugin` is enabled in `vite.config.ts` so `pnpm dev` can emulate Netlify platform behavior locally without switching to Netlify CLI.
- Authentication is enforced for application routes except explicitly public paths such as `/login` and static assets.
- Local preview runs the built server entry at `05-wiki/build/server/server-build.js`.

## Authentication environment

Set these variables for local development, local preview, and Netlify production:

- `DOCS_SHARED_PASSWORD`: the shared docs password accepted by the login form
- `DOCS_SESSION_SECRET`: the signing secret used for the server-issued session cookie
- `DOCS_AUTH_VERSION`: rotate this value to invalidate all active sessions

All docs pages except `/login` require a valid server-issued session cookie. The cookie lifetime is 30 days.

Local `pnpm dev` and `pnpm preview` runs require these auth env vars. `pnpm test:e2e` does not require caller-supplied `DOCS_*` env vars because Playwright injects them for its own preview server command.

## Content model

- Notes: repository root `02-Notes`
- Categories: repository root `03-Categories`
- Subjects: repository root `04-Subjects`

## Netlify

- Base directory: `05-wiki`
- Build command: `pnpm build`
- Node version: `22`
- Runtime: React Router SSR on Netlify Functions via `@netlify/vite-plugin-react-router`

The repository root `netlify.toml` intentionally does not set a static `publish` directory or SPA catch-all redirect. Those were part of the old static deploy shape and conflict with the supported React Router SSR runtime on Netlify.
