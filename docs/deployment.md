# PortfolioHub Deployment Guide

## Production Environment Variables (`server/.env`)

- `NODE_ENV=production` — Required. In any other mode the API returns reset and verification tokens in its responses.
- `PORT=5000`
- `MONGODB_URI` — MongoDB Atlas connection string
- `CLIENT_URL` — Comma-separated allowed frontend origin(s), e.g. `https://portfoliohub.example`. Links in emails use the first one.
- `JWT_ACCESS_SECRET` — Minimum 32-character random secret
- `JWT_REFRESH_SECRET` — Minimum 32-character random secret (distinct from access secret)
- `JWT_ACCESS_EXPIRES_IN=15m`
- `JWT_REFRESH_EXPIRES_IN=7d`
- `GOOGLE_CLIENT_ID` — Google OAuth 2.0 Client ID (optional)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM` — see [Email](#email)

## Email

Password reset and email verification messages are sent over SMTP, so any provider works.

| Variable | Value |
| --- | --- |
| `SMTP_HOST` | The provider's SMTP server. Nothing is sent while this is empty. |
| `SMTP_PORT` | Defaults to `587`. Ports `465` and `2465` use TLS from the start. Other ports upgrade with STARTTLS, which is required in production. |
| `SMTP_USER` | SMTP username |
| `SMTP_PASSWORD` | SMTP password or API key. Store it only in the host's secret settings. |
| `EMAIL_FROM` | Sender, e.g. `PortfolioHub <no-reply@portfoliohub.example>`. The provider must have verified this address or its domain. |

Example for Resend: `SMTP_HOST=smtp.resend.com`, `SMTP_PORT=587`, `SMTP_USER=resend`, and an API key as `SMTP_PASSWORD`.

Some hosts block the usual SMTP ports. Render's free web services block 25, 465 and 587, for example. If sending times out, try an alternative port your provider offers, such as `2587` or `2465` on Resend.

If email is not configured, the server still starts and logs a warning. Failed sends are logged as `Failed to send email` with the error code, without the recipient. Users are not told that a password reset email failed, because that would reveal that the account exists. Signed-in users can request a new verification email from Settings.

## Build & Start

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Build the frontend:
   ```bash
   npm run build
   ```
3. Start the backend API server:
   ```bash
   npm start --workspace=server
   ```
4. Serve `client/dist/` via your static host/CDN (Nginx, Cloudflare Pages, etc.) and proxy `/api` to the Express server.
