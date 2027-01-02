# PortfolioHub API Reference

Base URL: `/api/v1`

## Health
- `GET /health` — API and MongoDB connection status.

## Authentication
- `POST /auth/register` — Register user, create initial profile, set HttpOnly refresh cookie, and email a verification link.
- `POST /auth/login` — Authenticate with email & password (lockout after 5 failed attempts).
- `POST /auth/google` — Verify Google ID token server-side and sign in.
- `POST /auth/refresh` — Rotate refresh token and detect token reuse.
- `POST /auth/logout` — Revoke current refresh token session.
- `POST /auth/logout-all` — Revoke all active sessions for current user.
- `POST /auth/forgot-password` — Email a password reset link. The response is the same whether or not the account exists. Limited to 5 requests per 15 minutes.
- `POST /auth/reset-password` — Reset password and revoke all sessions.
- `POST /auth/verify-email` — Verify email address token.
- `POST /auth/resend-verification` — Email a new verification link to the signed-in user (`409` if already verified, `503` if sending fails). Limited to 5 requests per 15 minutes.
- `GET /auth/me` — Fetch authenticated user and profile.

## Profile
- `GET /profile/me` — Fetch authenticated user's profile.
- `PATCH /profile/me` — Update profile fields, social links, languages, and visibility.

## Portfolio Builder (Authenticated, Owner-Scoped, Paginated)
- `GET /education`, `POST /education`, `PATCH /education/:id`, `DELETE /education/:id`
- `GET /experience`, `POST /experience`, `PATCH /experience/:id`, `DELETE /experience/:id`
- `GET /skills`, `POST /skills`, `PATCH /skills/:id`, `DELETE /skills/:id`
- `GET /projects`, `POST /projects`, `GET /projects/:id`, `PATCH /projects/:id`, `DELETE /projects/:id`

## Portfolio, Themes & QR
- `GET /themes` — List built-in themes (`minimal`, `modern`, `creative`, `developer`).
- `GET /portfolio/me`, `PATCH /portfolio/me` — Manage portfolio status & SEO metadata.
- `PATCH /portfolio/theme` — Switch theme and customize colors, typography, section order, and visibility.
- `POST /portfolio/publish`, `POST /portfolio/unpublish` — Control public visibility.
- `GET /portfolio/qr` — Generate QR code (`?format=json|png|svg`).

## Resumes
- `GET /resumes`, `POST /resumes`, `PATCH /resumes/:id`, `DELETE /resumes/:id`
- `POST /resumes/:id/export` — Generate and download PDF resume.

## Analytics & Contact
- `GET /analytics/overview`, `GET /analytics/visitors`, `GET /analytics/projects`
- `GET /contact/messages`, `PATCH /contact/messages/:id/read`, `DELETE /contact/messages/:id`

## Public Endpoints
- `GET /public/portfolio/:username` — Fetch published/unlisted portfolio and record deduplicated view.
- `POST /public/analytics/project/:username/:projectId` — Track project click/view.
- `POST /public/contact/:username` — Submit public contact message (rate-limited + honeypot).
