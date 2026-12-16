# ARTH-IQ

Institutional Financial Intelligence — a React single-page application.

## Prerequisites

- Node.js 18+ (Node 20 recommended)
- npm

## Getting Started

```bash
npm install
npm run dev
```

Vite starts the app at http://localhost:5173.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check (`tsc`) and build for production into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

- `index.html` — standalone React app entry point
- `src/` — components, metric data, types, and API service
- `api/stock.js` — serverless stock-quote handler

## Environment Variables

`api/stock.js` reads an FMP API key from `FMP_API_KEY` (or `VITE_FMP_API_KEY`).

## Deployment

Pushes to `main` build and deploy to GitHub Pages via `.github/workflows/pages.yml`.

**One-time setup:** in **Settings → Pages**, set **Source** to **GitHub Actions**.

> Note: GitHub Pages is static and cannot run the serverless `api/stock.js` handler, so live stock quotes require a serverless host (e.g., Vercel or Netlify). 
