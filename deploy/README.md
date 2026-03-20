# SuperNetwork — Deployment Guide

## Quick Start

```bash
# Install dependencies
npm install

# Development server (port 5181)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

## Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```
Or connect the repo to Vercel dashboard — it auto-detects Vite.

### Option 2: Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 3: Cloudflare Pages
```bash
npm i -g wrangler
npx wrangler pages deploy dist --project-name=supernetwork
```

### Option 4: Static Host (S3, Nginx, Apache)
Upload the contents of `dist/` to any static file server.

**Important:** This is a single-page app using hash routing (`/#/path`), so no server-side redirect rules are needed. All routes work with a single `index.html`.

## Requirements
- Node.js 18+
- npm 9+

## Tech Stack
- React 19.2.4
- Vite 8.0.0
- Three.js 0.183.2 (3D network visualization)
- React Router 7.13.1 (hash-based SPA routing)

## Build Output
- `dist/` — Production-ready static files (~928KB)
- All assets are hashed for cache-busting
- Code-split by route (lazy loading)

## Environment
No environment variables or backend API required. All data is client-side seed data.

## Project Structure
```
supernetwork/
├── dist/                  # Production build output
├── docs/
│   ├── SuperNetwork_PRD_v1.docx    # Product Requirements Document
│   └── Figma_UI_Structure.md       # UI/UX structure for Figma
├── src/
│   ├── App.jsx            # Router + lazy loading
│   ├── main.jsx           # Entry point
│   ├── components/        # Shared UI components
│   ├── context/           # State management (GraphContext)
│   ├── data/              # Schema, seed data, layout engine
│   ├── pages/             # 11 route pages
│   └── styles/            # Theme tokens
├── package.json
└── vite.config.js
```

## Routes (11 pages)
| Route | Page | Description |
|-------|------|-------------|
| `/` | Dashboard | KPI cards, team rankings |
| `/members` | Members | Builder directory, 4 views |
| `/onboarding` | Onboarding | Bio-augmentation signup/signin |
| `/network` | Network | 3D force-directed graph |
| `/stream` | Stream | Real-time event feed |
| `/simulate` | Simulate | Ecosystem growth scenarios |
| `/grants` | Earn | Grants ($257K+) & Bounties ($27K+) |
| `/perks` | Perks | 30+ member benefits |
| `/learning` | Learning | 8 tracks, 49 modules |
| `/knowledge` | Knowledge | Skill taxonomy & expertise |
| `/flags` | Flags | Feature flags |
