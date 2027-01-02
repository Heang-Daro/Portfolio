# PortfolioHub

PortfolioHub is a web app for building and sharing a personal portfolio. You sign up, fill in your details, pick a template, and publish a public page at `/@username`.

## Features

- **Content:** profile, education, experience, skills, certificates, and projects. Project thumbnails can be filled in from a project's link.
- **Templates:** 15 portfolio layouts with adjustable colors, fonts, section order, and section visibility. Switching templates keeps your content.
- **Publishing:** draft, published, or unlisted status, SEO title and description, a QR code, and social preview images.
- **Resumes:** build resumes from your saved content and export them as PDF.
- **Engagement:** view and visitor analytics, and an inbox for messages sent through the public contact form.
- **Accounts:** email and password sign-in with rotating refresh tokens, account lockout, and sign-out from all devices.

## Tech stack

- **Client:** React 18, Vite, Tailwind CSS, React Router, Zustand, Axios, React Hook Form, Zod
- **Server:** Node.js, Express, MongoDB with Mongoose, Zod, JWT
- **Tests:** Vitest, Supertest, mongodb-memory-server

## Project structure

This is an npm workspaces monorepo.

```text
client/
  src/components/layouts/   One component per portfolio template
  src/pages/                Landing, auth, dashboard, and public portfolio pages
  src/routes/               Route definitions
  src/services/             API calls
  src/stores/               Zustand stores (auth, toasts)
  tests/
server/
  src/config/               Environment validation and database connection
  src/middleware/           Auth, validation, rate limits, uploads, error handling
  src/modules/              One folder per feature (auth, profile, projects, themes, ...)
  src/routes/               API router and health check
  src/utils/                Shared helpers
  tests/
docs/                       API reference, architecture, and deployment guides
```

## Local setup

You need Node.js 22 or newer (CI uses 24) and a MongoDB server, either local or hosted.

1. Install dependencies from the repository root:

   ```bash
   npm ci
   ```

2. Create the environment files:

   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

   The defaults work with MongoDB running on `127.0.0.1:27017`. Otherwise, set `MONGODB_URI` in `server/.env`.

3. Start the server and the client in two terminals:

   ```bash
   npm run dev:server
   npm run dev:client
   ```

4. Open http://localhost:5173. Vite forwards `/api` requests to the server on port 5000, so if you change `PORT`, change the proxy in `client/vite.config.js` too.

To check the server and its database connection, open http://localhost:5000/api/v1/health. In development the server still starts when MongoDB is unreachable, and `database` in that response shows the connection state.

## Environment variables

### Server (`server/.env`)

The server validates these at startup and exits if any are invalid.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NODE_ENV` | `development` | `development`, `test`, or `production` |
| `PORT` | `5000` | API port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/portfoliohub` | MongoDB connection string. Required in production. |
| `CLIENT_URL` | `http://localhost:5173` | Allowed browser origins, separated by commas. The first is used for QR codes and share links. |
| `JWT_ACCESS_SECRET` | Development value | Signs access tokens. Required in production, at least 32 characters. |
| `JWT_REFRESH_SECRET` | Development value | Signs refresh tokens. Required in production, at least 32 characters. Use a different value from the access secret. |
| `JWT_ACCESS_EXPIRES_IN` | `15m` | Access token lifetime |
| `JWT_REFRESH_EXPIRES_IN` | `7d` | Refresh token lifetime |
| `GOOGLE_CLIENT_ID` | Empty | Google OAuth client ID that `POST /auth/google` accepts tokens for. Set it in production: when it is empty, the token's audience is not checked. |
| `GOOGLE_CLIENT_SECRET` | Empty | Not used yet |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Empty | Store uploaded profile photos in Cloudinary. Unless all three are set, photos are stored in MongoDB. |

### Client (`client/.env`)

Vite builds these into the client, so never put secrets here.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | `/api/v1` | API base URL. Use the full URL, such as `https://api.example.com/api/v1`, when the API is on another domain. |
| `VITE_APP_NAME` | `PortfolioHub` | Not used yet |
| `VITE_GOOGLE_CLIENT_ID` | Empty | Not used yet |

## Tests and build

Run these from the repository root:

| Command | What it does |
| --- | --- |
| `npm test` | Runs the server tests |
| `npm run test:client` | Runs the client tests |
| `npm run build` | Builds the client into `client/dist/` |

The server tests use a temporary in-memory MongoDB, so they don't touch your database. `npm ci` downloads the MongoDB binary they need from `fastdl.mongodb.org`. If your network blocks that host, every server test file that uses the database fails.

GitHub Actions runs the client build and both test suites on every pull request and on pushes to `main`. See [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Known limitations

- The server doesn't send email. In development and test, the API returns password reset and email verification tokens in its responses. In production it doesn't return them, so users can't reset a forgotten password yet.
- Google sign-in exists in the API, but the client has no button for it.

## More documentation

- [API reference](docs/api-reference.md)
- [Architecture](docs/architecture.md)
- [Deployment](docs/deployment.md)
