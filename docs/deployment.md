# PortfolioHub Deployment Guide

## Production Environment Variables (`server/.env`)

- `NODE_ENV=production`
- `PORT=5000`
- `MONGODB_URI` — MongoDB Atlas connection string
- `CLIENT_URL` — Comma-separated allowed frontend origin(s), e.g. `https://portfoliohub.example`
- `JWT_ACCESS_SECRET` — Minimum 32-character random secret
- `JWT_REFRESH_SECRET` — Minimum 32-character random secret (distinct from access secret)
- `JWT_ACCESS_EXPIRES_IN=15m`
- `JWT_REFRESH_EXPIRES_IN=7d`
- `GOOGLE_CLIENT_ID` — Google OAuth 2.0 Client ID (optional)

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
