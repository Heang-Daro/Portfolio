# PortfolioHub API Reference

Base URL: `/api/v1`

## Health
- `GET /health` — API and MongoDB connection status.

## Authentication
- `POST /auth/register` — Register user, create initial profile, set HttpOnly refresh cookie.
- `POST /auth/login` — Authenticate with email & password (lockout after 5 failed attempts).
- `POST /auth/google` — Verify Google ID token server-side and sign in.
- `POST /auth/refresh` — Rotate refresh token and detect token reuse.
- `POST /auth/logout` — Revoke current refresh token session.
- `POST /auth/logout-all` — Revoke all active sessions for current user.
- `POST /auth/forgot-password` — Request password reset token.
- `POST /auth/reset-password` — Reset password and revoke all sessions.
- `POST /auth/verify-email` — Verify email address token.
- `GET /auth/me` — Fetch authenticated user and profile.

## Profile
- `GET /profile/me` — Fetch authenticated user's profile.
- `PATCH /profile/me` — Update profile fields, social links, languages, and visibility.
- `POST /profile/me/photo` — Upload a profile photo as multipart field `photo` (JPEG, PNG, WebP, or GIF, up to 2 MB).

## Portfolio Builder (Authenticated, Owner-Scoped, Paginated)
- `GET /education`, `POST /education`, `PATCH /education/:id`, `DELETE /education/:id`
- `GET /experience`, `POST /experience`, `PATCH /experience/:id`, `DELETE /experience/:id`
- `GET /skills`, `POST /skills`, `PATCH /skills/:id`, `DELETE /skills/:id`
- `GET /certificates`, `POST /certificates`, `PATCH /certificates/:id`, `DELETE /certificates/:id`
- `GET /projects`, `POST /projects`, `GET /projects/:id`, `PATCH /projects/:id`, `DELETE /projects/:id`
- `POST /projects/preview-link` — Fetch preview details, including an image, for a project URL.

List endpoints accept `?page=` and `?limit=` (default 20, maximum 100).

## Portfolio, Themes & QR
- `GET /themes` — List the built-in themes with their default colors and typography (no authentication).
- `GET /portfolio/me`, `PATCH /portfolio/me` — Manage portfolio status & SEO metadata.
- `PATCH /portfolio/theme` — Switch theme and customize colors, typography, section order, and visibility.
- `POST /portfolio/publish`, `POST /portfolio/unpublish` — Control public visibility.
- `GET /portfolio/qr` — Generate QR code (`?format=json|png|svg`, plus `&download=true` to download the PNG or SVG).

### Themes and templates

The app calls these "templates" and the API calls them "themes", but they are the same thing. Each theme slug selects one layout component in the client, and `themeSlug` in `PATCH /portfolio/theme` accepts any of these 15 values:

| Slug | Name |
| --- | --- |
| `minimal` | Minimal |
| `modern` (default) | Modern |
| `creative` | Creative |
| `developer` | Developer Terminal |
| `bento-grid` | Bento Grid |
| `glass` | Glassmorphism |
| `neo-brutalism` | Neo-Brutalism |
| `timeline` | Resume Timeline |
| `sidebar` | Sidebar Profile |
| `magazine` | Magazine Editorial |
| `desktop-os` | Desktop OS |
| `rpg-quest` | RPG Quest |
| `streaming` | Streaming Showcase |
| `blueprint` | Engineering Blueprint |
| `aurora-orbit` | Aurora Orbit |

Changing `themeSlug` keeps the current colors and fonts unless `applyThemeDefaults` is `true`. Resume templates are separate (see below).

## Resumes
- `GET /resumes`, `POST /resumes`, `PATCH /resumes/:id`, `DELETE /resumes/:id`
- `POST /resumes/:id/export` — Generate and download PDF resume.

A resume's `template` is `classic` (default), `modern`, `minimal`, or `executive`.

## Analytics & Contact
- `GET /analytics/overview`, `GET /analytics/visitors`, `GET /analytics/projects`
- `GET /contact/messages`, `PATCH /contact/messages/:id/read`, `DELETE /contact/messages/:id`

## Public Endpoints
- `GET /public/portfolio/:username` — Fetch published/unlisted portfolio and record deduplicated view.
- `GET /public/portfolio/:username/og-image` — Social preview image (PNG) for the portfolio.
- `POST /public/analytics/project/:username/:projectId` — Track project click/view.
- `POST /public/contact/:username` — Submit public contact message (rate-limited + honeypot).

Outside the `/api/v1` base URL:

- `GET /@:username` — Share link. Returns Open Graph HTML to link-preview crawlers and redirects everyone else to the portfolio page in the client.
