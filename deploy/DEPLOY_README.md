# SuperNetwork — Tech Team Deployment Guide
> Bio-Augmentation Living Platform for Superteam/Solana Ecosystem

---

## Prerequisites
- Node.js ≥ 18.x
- npm ≥ 9.x
- Git

## Quick Start (Development)
```bash
# 1. Install dependencies
npm install

# 2. Start dev server (port 5181)
npm run dev

# 3. Open in browser
http://localhost:5181
```

## Production Build
```bash
# Build static bundle
npm run build

# Preview production build locally
npm run preview
```

**Output:** `dist/` folder (~928KB gzipped) with code-split chunks.

---

## Deployment Options

### Option A: Vercel (Recommended)
```bash
# CLI deploy
npm i -g vercel
vercel --prod

# OR connect GitHub repo → auto-deploys on push
# Framework: Vite (auto-detected)
# Build: npm run build
# Output: dist
```
Config included: `deploy/vercel.json`

### Option B: Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```
Config included: `deploy/netlify.toml`

### Option C: Cloudflare Pages
```bash
npx wrangler pages deploy dist --project-name=supernetwork
```

### Option D: Any Static Host
Upload contents of `dist/` to S3, Nginx, Apache, etc.

**No server-side routing needed** — app uses hash routing (`/#/path`).

---

## Architecture Overview

```
┌──────────────────────────────────────────────────────┐
│                    SUPERNETWORK                       │
├──────────────────────────────────────────────────────┤
│                                                       │
│  ┌─────────┐  ┌──────────────┐  ┌─────────────────┐ │
│  │ React   │  │ Three.js     │  │ React Router    │ │
│  │ 19.2.4  │  │ 0.183.2      │  │ 7.13.1 (Hash)  │ │
│  └────┬────┘  └──────┬───────┘  └────────┬────────┘ │
│       │              │                    │           │
│  ┌────┴──────────────┴────────────────────┴────────┐ │
│  │              GraphContext (useReducer)           │ │
│  │  ┌─────────┐  ┌────────┐  ┌──────────────────┐ │ │
│  │  │ 9 Entity│  │12 Rels │  │ 9 Reducer Actions│ │ │
│  │  │  Types  │  │  Types │  │                  │ │ │
│  │  └─────────┘  └────────┘  └──────────────────┘ │ │
│  └─────────────────────────────────────────────────┘ │
│                                                       │
│  ┌─────────────────────────────────────────────────┐ │
│  │              11 Route Pages                      │ │
│  │  Dashboard │ Members │ Onboard │ Network │ ...  │ │
│  │  (3 eager + 8 lazy-loaded with Suspense)        │ │
│  └─────────────────────────────────────────────────┘ │
│                                                       │
│  ┌─────────────────────────────────────────────────┐ │
│  │              Seed Data (Client-Side)             │ │
│  │  22 Teams │ 176 Builders │ 15 Grants │ 30 Perks│ │
│  └─────────────────────────────────────────────────┘ │
│                                                       │
│  Build: Vite 8.0.0 │ Style: Inline + theme.js       │
│  No backend │ No env vars │ No database              │
└──────────────────────────────────────────────────────┘
```

## Project Structure
```
supernetwork/
├── index.html              # Entry HTML
├── package.json            # Dependencies (5 deps, 2 devDeps)
├── vite.config.js          # Vite config (port 5181)
├── deploy/                 # Deployment configs
│   ├── DEPLOY_README.md    # This file
│   ├── vercel.json         # Vercel config
│   └── netlify.toml        # Netlify config
├── docs/                   # Documentation
│   ├── SuperNetwork_PRD_v2.docx    # Product Requirements
│   └── Figma_UI_Structure.md       # UI/UX specs for Figma
├── public/                 # Static assets
│   └── textures/           # 3D textures for globe
├── src/
│   ├── main.jsx            # App entry → HashRouter + GraphProvider
│   ├── App.jsx             # Routes + lazy loading + ErrorBoundary
│   ├── index.css            # Global CSS (minimal)
│   ├── components/          # Shared UI
│   │   ├── NavBar.jsx       # Fixed header, 11 nav links
│   │   ├── KPICard.jsx      # Metric display card
│   │   ├── SearchBox.jsx    # Search input
│   │   ├── StatusBadge.jsx  # Status indicator
│   │   └── TeamCard.jsx     # Team display card
│   ├── context/
│   │   └── GraphContext.jsx # Central state (useReducer + Context)
│   ├── data/
│   │   ├── schema.js        # Entity types (9), relationships (12)
│   │   ├── seed.js          # All seed data + buildInitialGraph()
│   │   └── layout.js        # Graph layout engine
│   ├── pages/               # 11 route pages
│   │   ├── DashboardPage.jsx
│   │   ├── MembersPage.jsx
│   │   ├── OnboardingPage.jsx   # Bio-augmentation portal
│   │   ├── NetworkPage.jsx      # 3D force graph (Three.js)
│   │   ├── DataStreamPage.jsx
│   │   ├── SimulatePage.jsx
│   │   ├── GrantsPage.jsx       # Grants + Bounties
│   │   ├── PerksPage.jsx        # 30+ member perks
│   │   ├── LearningPage.jsx     # 8 tracks, 49 modules
│   │   ├── KnowledgePage.jsx
│   │   └── FlagsPage.jsx
│   └── styles/
│       └── theme.js         # Design tokens, shared styles
└── dist/                    # Production build output
```

## Routes

| Path | Page | Load | Description |
|------|------|------|-------------|
| `/#/` | Dashboard | Eager | KPI overview, team rankings |
| `/#/members` | Members | Lazy | Builder directory, 4 view modes, agent swarms |
| `/#/onboarding` | Onboard | Lazy | Sign up/in/update with graph mutation preview |
| `/#/network` | Network | Lazy | 3D force-directed graph (Three.js) |
| `/#/stream` | Stream | Eager | Real-time event feed |
| `/#/simulate` | Simulate | Lazy | Ecosystem growth scenarios |
| `/#/grants` | Earn | Lazy | 15 grants ($257K+) + 10 bounties ($27K+) |
| `/#/perks` | Perks | Lazy | 30+ perks, 13 categories, member journey |
| `/#/learning` | Learn | Lazy | 8 tracks, 49 modules, 3 career paths |
| `/#/knowledge` | Knowledge | Lazy | Skill taxonomy |
| `/#/flags` | Flags | Eager | Feature flags |

## Data Model

### Entity Types
| ID | Type | Icon | Color | Count |
|----|------|------|-------|-------|
| 0 | TEAM | ◆ | #14F195 | 22 |
| 1 | BUILDER | ◉ | #9945FF | 176 |
| 2 | PROJECT | ▲ | #00D1FF | 8 |
| 3 | EVENT | ★ | #ffd740 | 15 |
| 4 | SKILL | ◎ | #ff80ab | 17 |
| 5 | COUNTRY | ◇ | #78909c | — |
| 6 | GRANT | $ | #69f0ae | 15 |
| 7 | BOUNTY | ⬡ | #ff6d00 | 10 |
| 8 | PERK | ♦ | #e040fb | 30 |

### Relationships (12 types)
MEMBER_OF, BUILT, ATTENDED, HAS_SKILL, COLLABORATES, LOCATED_IN, FUNDED_BY, WON_GRANT, COMPLETED_BOUNTY, LEADS, MENTORS, PARTNERS_WITH

## Environment
- **No environment variables needed**
- **No backend API** — all data is client-side seed data
- **No database** — state lives in React Context (useReducer)
- **No authentication** — onboarding is demo/mock

## Build Output Analysis
```
dist/index.html                           0.77 kB
dist/assets/index-*.css                    0.93 kB
dist/assets/KnowledgePage-*.js             7.40 kB
dist/assets/PerksPage-*.js                 9.20 kB
dist/assets/GrantsPage-*.js               10.51 kB
dist/assets/OnboardingPage-*.js           18.85 kB
dist/assets/LearningPage-*.js             21.24 kB
dist/assets/SimulatePage-*.js             23.43 kB
dist/assets/MembersPage-*.js              23.64 kB
dist/assets/theme-*.js                    43.75 kB
dist/assets/index-*.js                   248.54 kB  (React + Router core)
dist/assets/NetworkPage-*.js             514.04 kB  (Three.js)
```
Total: ~928KB (gzipped ~250KB)

## Known Notes
- NetworkPage chunk is large (514KB) due to Three.js — consider dynamic import or CDN for Three.js in production
- GlobePage.jsx exists in source but is NOT routed (removed from nav and App.jsx)
- All styles are inline (no CSS modules or styled-components)
