# PortfolioHub Architecture (Milestone 1)

## Monorepo Layout

- `client/`: React 18 + Vite + Tailwind CSS + React Router + Zustand + Axios + React Hook Form + Zod.
- `server/`: Node.js + Express (ES Modules) + Mongoose + Zod + Helmet + CORS + Express Rate Limit + Morgan.

## Backend API Conventions

- Base URL: `/api/v1`
- Response envelope:
  - Success: `{ "success": true, "message": "...", "data": ..., "meta": ... }`
  - Error: `{ "success": false, "message": "...", "details": [...] }`
- Centralized error handling in `server/src/middleware/errorHandler.js` normalizes Zod, Mongoose, JWT, and operational `ApiError` instances.
- Environment variables are validated at startup via Zod in `server/src/config/env.js`.
