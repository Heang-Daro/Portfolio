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
4. Serve `client/dist/` via your static host/CDN (Nginx, Cloudflare Pages, etc.) with these routes:

   | Request | Send to |
   | --- | --- |
   | `/api/*` | Express server |
   | `/@username` from a link-preview crawler | Express server |
   | `/@username` from anyone else | `client/dist/index.html` |
   | Any other path that is not a file | `client/dist/index.html` |

   [`nginx.conf.example`](nginx.conf.example) is a complete Nginx configuration for this.

## Link Previews

Apps such as Telegram, WhatsApp, and Facebook do not run JavaScript, so they only see a portfolio's name, description, and image in the HTML that the Express server builds at `/@username`. If only `/api` is proxied, they get the generic PortfolioHub preview from `index.html`.

- **Do not proxy every `/@username` request.** The server redirects ordinary browsers to `CLIENT_URL/@username`. When that is the same address, visitors get an endless redirect.
- **Forward the original host and scheme** (`Host` and `X-Forwarded-Proto`). The server uses them to build the preview image URL.
- **If your static host cannot route by `User-Agent`**, put the API on its own domain and build the client with `VITE_API_URL=https://api.example/api/v1`. The app's share links then use the API domain, which serves the preview and redirects visitors to `CLIENT_URL`. Links copied from the browser's address bar will still show the generic preview.

To check a deployment:

```bash
# Should print the portfolio owner's name
curl -s -A "facebookexternalhit/1.1" https://portfoliohub.example/@username | grep og:title

# Should print 200, not 302
curl -s -o /dev/null -w "%{http_code}\n" -A "Mozilla/5.0" https://portfoliohub.example/@username
```

Preview apps cache results, so an already shared link can keep its old preview for a while.
