# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

PortfolioHub is a platform where users build a portfolio (profile, education, experience, skills, certificates, projects), pick a theme, publish it at `/@username`, and get analytics, a contact inbox, resumes (PDF) and QR/social share cards. It is an npm-workspaces monorepo: `client/` (React 18 + Vite + Tailwind v4 + Zustand + React Router 7) and `server/` (Express 4 + Mongoose 8, ES modules). Further docs: `docs/architecture.md`, `docs/api-reference.md`, `docs/deployment.md`.

## Commands

Run from the repo root:

- `npm install`: installs both workspaces
- `npm run dev:server`: API on :5000 (nodemon). Needs MongoDB at `MONGODB_URI`; in development the server still starts if the DB connection fails
- `npm run dev:client`: Vite on :5173, which proxies `/api` to `http://localhost:5000`
- `npm run build`: builds the client to `client/dist/`
- `npm test`: server tests (Vitest + supertest + mongodb-memory-server, no real DB needed)
- `npm run test:client`: client tests (Vitest, node environment)
- Single test file: `npx vitest run tests/auth.test.js` from `server/` (or `client/`). Filter by name with `-t "pattern"`.

There is no linter configured.

Env: copy `server/.env.example` to `server/.env` and `client/.env.example` to `client/.env`. `server/src/config/env.js` validates env with Zod at startup. Dev has defaults for everything; production requires `MONGODB_URI` and JWT secrets of 32+ characters. Cloudinary vars are optional.

## Server architecture

- `src/server.js` connects to the DB and listens. `src/app.js` builds the Express app (helmet, CORS from comma-separated `CLIENT_URL`, `sanitizeInput`, a global `/api` rate limiter) and is what tests import directly.
- All API routes live under `/api/v1` and are mounted in `src/routes/index.js`. Each feature is a folder in `src/modules/<name>/` with `*.routes.js`, `*.controller.js`, `*.model.js`, `*.validation.js` (Zod) and sometimes `*.service.js`.
- Conventions every endpoint follows:
  - Wrap handlers in `asyncHandler`. Throw `ApiError(status, message)` for expected failures. `middleware/errorHandler.js` turns Zod, Mongoose, JWT and `ApiError` errors into `{ success: false, message, details }`.
  - Respond with `sendSuccess(res, { statusCode, message, data, meta })` from `utils/ApiResponse.js`, which gives `{ success: true, message, data, meta }`.
  - Validate with `validate({ body, params, query })` from `middleware/validate.js`.
- Per-user resources (education, experience, skills, certificates, projects) use `utils/ownedCrudService.js`. It scopes every query by `{ user: req.user.id }` and returns paginated lists. Follow this pattern for new owned resources.
- Auth: short-lived JWT access tokens go in `Authorization: Bearer` (`requireAuth` / `optionalAuth` in `middleware/auth.js`, which set `req.user = { id, email, role }`). Refresh tokens go in an HttpOnly cookie. They are stored hashed in `RefreshToken`, grouped by `familyId` and rotated on `/auth/refresh`.
- Public, unauthenticated surface (`modules/public/public.routes.js`):
  - `GET /api/v1/public/portfolio/:username` returns the portfolio only when `profile.isPublic` is true and the portfolio is not `draft`. It strips private contact fields (`sanitizePublicProfile`) and records a view event.
  - `GET /api/v1/public/portfolio/:username/og-image` renders a 1200x630 PNG via `utils/ogImage.js` (pngjs/jpeg-js), falling back to `src/assets/og-default.png`.
  - `GET /@:username`, mounted in `app.js` outside `/api`, serves OG/Twitter meta HTML to crawler user agents (`CRAWLER_UA_RE`) and 302-redirects everyone else to the client's `/@username`. The `og:image` URL has a `?v=` cache-buster based on `profile.updatedAt`.
- Themes: the `BUILT_IN_THEMES` array in `modules/themes/themes.service.js` is upserted into the `Theme` collection. A portfolio stores `themeSlug` plus `themeSettings` (colors, typography, sectionOrder).
- Profile photos are uploaded with multer in memory (2 MB, images only). They go to Cloudinary when it is configured; otherwise they are stored inline as a base64 data URI in `profilePhotoUrl`.

## Client architecture

- `src/services/api.js` is the shared axios instance (`baseURL` is `VITE_API_URL` or `/api/v1`, `withCredentials`). It attaches the access token from `stores/authStore.js`, and on a 401 it makes one de-duplicated `/auth/refresh` call and retries, or clears the session. Feature calls go through `src/services/*Service.js`.
- Routes are in `src/routes/AppRoutes.jsx`: public pages under `PublicLayout`, `/:username` for the public portfolio, and `/dashboard/*` (wrapped in `ProtectedRoute`) under `DashboardLayout`.
- Theme rendering: `components/PortfolioRenderer.jsx` maps `portfolio.themeSlug` to a layout component in `components/layouts/` through `LAYOUT_COMPONENTS`. The fallback is `modern`. Shared helpers (`SOCIAL_META`, `getContrastText`, `getInitials`) are in `layouts/layoutUtils.jsx`. **Adding a theme means changing both sides**: add the entry to the server's `BUILT_IN_THEMES` and register the layout in `LAYOUT_COMPONENTS`, using the same slug.
- The dashboard preview (`PortfolioPreviewPage`) and the public page (`PublicPortfolioPage`) both render through `PortfolioRenderer`.
- Reusable UI primitives are exported from `components/ui/index.js`. Toasts go through `stores/toastStore.js`.

## Tests

Server tests call `setupTestDb` / `clearTestDb` / `teardownTestDb` from `tests/setup.js` (an in-memory MongoDB) in `beforeAll` / `beforeEach` / `afterAll`, and call `request(app)` against `src/app.js`. The first run downloads a MongoDB binary.
