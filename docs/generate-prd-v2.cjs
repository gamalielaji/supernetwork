const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, HeadingLevel, AlignmentType, BorderStyle, WidthType, ShadingType, PageBreak, Header, Footer, PageNumber, LevelFormat } = require("docx");
const fs = require("fs");

// ── Styling Primitives ──────────────────────────────────────────────

const border = { style: BorderStyle.SINGLE, size: 1, color: "444466" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellM = { top: 80, bottom: 80, left: 120, right: 120 };

function hdr(text, w = 4680) {
  return new TableCell({
    borders,
    width: { size: w, type: WidthType.DXA },
    shading: { fill: "1a1a2e", type: ShadingType.CLEAR },
    margins: cellM,
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, color: "14F195", font: "Inter", size: 20 })] })],
  });
}
function cell(text, w = 4680) {
  return new TableCell({
    borders,
    width: { size: w, type: WidthType.DXA },
    margins: cellM,
    children: [new Paragraph({ children: [new TextRun({ text, font: "Inter", size: 20 })] })],
  });
}
function cellBold(text, w = 4680) {
  return new TableCell({
    borders,
    width: { size: w, type: WidthType.DXA },
    margins: cellM,
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, font: "Inter", size: 20 })] })],
  });
}
function makeTable(cols, widths, rows) {
  const tw = widths.reduce((a, b) => a + b, 0);
  return new Table({
    width: { size: tw, type: WidthType.DXA },
    columnWidths: widths,
    rows: [
      new TableRow({ children: cols.map((c, i) => hdr(c, widths[i])) }),
      ...rows.map(r => new TableRow({ children: r.map((t, i) => cell(t, widths[i])) })),
    ],
  });
}

function h1(t) { return new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] }); }
function h2(t) { return new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] }); }
function h3(t) { return new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(t)] }); }
function p(t, opts = {}) {
  return new Paragraph({ spacing: { after: 160 }, ...opts, children: Array.isArray(t) ? t : [new TextRun(t)] });
}
function pb() { return new Paragraph({ children: [new PageBreak()] }); }
function bullet(t, level = 0) {
  return new Paragraph({
    numbering: { reference: "bullets", level },
    children: Array.isArray(t) ? t : [new TextRun(t)],
  });
}
function numberedItem(t, level = 0) {
  return new Paragraph({
    numbering: { reference: "numbers", level },
    children: Array.isArray(t) ? t : [new TextRun(t)],
  });
}
function spacer() { return new Paragraph({ spacing: { after: 120 }, children: [] }); }
function boldP(label, value) {
  return new Paragraph({
    spacing: { after: 120 },
    children: [
      new TextRun({ text: label, bold: true, font: "Inter", size: 22 }),
      new TextRun({ text: value, font: "Inter", size: 22 }),
    ],
  });
}

// ── Document ────────────────────────────────────────────────────────

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Inter", size: 22 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, font: "Inter", color: "14F195" },
        paragraph: { spacing: { before: 400, after: 200 }, outlineLevel: 0 },
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Inter", color: "9945FF" },
        paragraph: { spacing: { before: 320, after: 160 }, outlineLevel: 1 },
      },
      {
        id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Inter", color: "ffd740" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 2 },
      },
    ],
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          { level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
          { level: 1, format: LevelFormat.BULLET, text: "\u25E6", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1440, hanging: 360 } } } },
        ],
      },
      {
        reference: "numbers",
        levels: [
          { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
        ],
      },
    ],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
      },
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "SuperNetwork PRD v2.0", italics: true, color: "888888", font: "Inter", size: 18 })],
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "SuperNetwork \u00B7 Superteam Ecosystem \u00B7 Page ", color: "666666", font: "Inter", size: 16 }),
            new TextRun({ children: [PageNumber.CURRENT], color: "666666", font: "Inter", size: 16 }),
          ],
        })],
      }),
    },
    children: [

      // ── COVER ─────────────────────────────────────────────────
      spacer(), spacer(), spacer(), spacer(),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
        children: [new TextRun({ text: "SUPERNETWORK", bold: true, font: "Inter", size: 56, color: "14F195" })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ text: "Product Requirements Document v2.0", font: "Inter", size: 28, color: "9945FF" })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [new TextRun({ text: "Bio-Augmentation Living Platform for the Superteam Ecosystem", font: "Inter", size: 22, italics: true, color: "AAAAAA" })],
      }),
      spacer(), spacer(),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Date: March 20, 2026", font: "Inter", size: 20, color: "888888" })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Version: 2.0", font: "Inter", size: 20, color: "888888" })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Status: Active Development", font: "Inter", size: 20, color: "888888" })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 100 },
        children: [new TextRun({ text: "Classification: Internal", font: "Inter", size: 20, color: "888888" })],
      }),

      pb(),

      // ── TABLE OF CONTENTS ─────────────────────────────────────
      h1("Table of Contents"),
      spacer(),
      numberedItem("Executive Summary"),
      numberedItem("Tech Stack & Architecture"),
      numberedItem("Data Model"),
      numberedItem("Pages & Features (11 Routes)"),
      numberedItem("State Management"),
      numberedItem("Design System"),
      numberedItem("Seed Data Inventory"),
      numberedItem("User Flows"),
      numberedItem("Deployment"),
      numberedItem("Future Roadmap"),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 1. EXECUTIVE SUMMARY
      // ══════════════════════════════════════════════════════════
      h1("1. Executive Summary"),
      spacer(),

      h2("1.1 What is SuperNetwork?"),
      p("SuperNetwork is a next-generation network visualization and member management platform purpose-built for the Superteam ecosystem. It transforms the existing superteam.fun foundation into an interactive, data-rich experience where community members, teams, projects, grants, bounties, and skills are rendered as an interconnected living graph."),
      spacer(),

      h2("1.2 The Bio-Augmentation Concept"),
      p("At its core, SuperNetwork treats the community as a living organism. Every member signup is not merely a database insert\u2014it is a biological event. When a new builder joins:"),
      bullet("A new graph node is created with the builder's profile, skills, and social links."),
      bullet("Edges are automatically spawned connecting the builder to their team (MEMBER_OF), their skills (HAS_SKILL), and their country (LOCATED_IN)."),
      bullet("The network visualization pulses and reorganizes in real-time, visually demonstrating growth."),
      bullet("The entire ecosystem's KPIs update instantly\u2014team counts, skill distributions, geographic spread."),
      p("This bio-augmentation metaphor permeates the entire platform: the onboarding wizard is called the \"Bio-Augmentation Portal,\" network metrics are presented as vital signs, and growth projections use organic simulation models."),
      spacer(),

      h2("1.3 Strategic Value"),
      bullet("Replaces static member directories with a dynamic, explorable 3D graph."),
      bullet("Provides Superteam leadership with real-time ecosystem health metrics."),
      bullet("Centralizes grants ($257K+), bounties ($27K+), and perks (30+) into a single discoverable interface."),
      bullet("Introduces a structured Learning Academy with 8 tracks and 49 modules for member upskilling."),
      bullet("Enhances superteam.fun with richer builder profiles, agent swarms, and cross-team collaboration visibility."),
      spacer(),

      h2("1.4 Key Metrics"),
      makeTable(
        ["Metric", "Value"],
        [4680, 4680],
        [
          ["Total Routes", "11 pages"],
          ["Entity Types", "9 (Team, Builder, Project, Event, Skill, Country, Grant, Bounty, Perk)"],
          ["Relationship Types", "12 (MEMBER_OF, BUILT, ATTENDED, HAS_SKILL, etc.)"],
          ["Seed Builders", "176 (22 teams \u00D7 8 builders)"],
          ["Grants Catalogued", "15 grants, $257,000+ total value"],
          ["Bounties Catalogued", "10 bounties, $27,000+ total value"],
          ["Perks Catalogued", "30+ perks across 13 categories"],
          ["Learning Modules", "49 modules across 8 tracks"],
          ["Build Output", "~928 KB static SPA"],
        ]
      ),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 2. TECH STACK
      // ══════════════════════════════════════════════════════════
      h1("2. Tech Stack & Architecture"),
      spacer(),

      h2("2.1 Core Dependencies"),
      makeTable(
        ["Technology", "Version", "Purpose"],
        [3000, 1800, 4560],
        [
          ["React", "19.2.4", "UI framework with concurrent features, use() hook for data fetching"],
          ["Vite", "8.0.0", "Build tool, dev server, HMR, code-split output"],
          ["Three.js", "0.183.2", "3D force-directed graph rendering on the Network page"],
          ["React Router", "7.13.1", "Client-side hash routing (HashRouter) for SPA navigation"],
          ["@react-three/fiber", "9.1.2", "React reconciler for Three.js\u2014declarative 3D scene composition"],
          ["@react-three/drei", "10.0.6", "Three.js helpers: OrbitControls, Html overlays, Line geometries"],
          ["Lucide React", "0.511.0", "Icon library\u2014consistent, tree-shakeable SVG icons"],
        ]
      ),
      spacer(),

      h2("2.2 Architecture Decisions"),
      h3("State Management: useReducer + Context API"),
      p("SuperNetwork uses React's built-in useReducer paired with Context API (GraphContext) rather than external state libraries. This decision reflects the app's graph-centric data model\u2014all state is a single graph of nodes and edges, and mutations are expressed as discrete, auditable actions (ADD_NODE, ADD_EDGE, etc.). No Redux, no Zustand\u2014just React primitives."),
      spacer(),

      h3("Styling: Inline Styles + theme.js"),
      p("All styling is handled through inline style objects and a centralized theme.js design token file. This eliminates CSS build steps, avoids specificity conflicts, and ensures the cyberpunk aesthetic is applied consistently through shared token references. Component-level style objects co-locate visual logic with component logic."),
      spacer(),

      h3("Routing: Hash-Based"),
      p("HashRouter is used instead of BrowserRouter. This is a deliberate choice for static hosting compatibility\u2014hash routes (/#/members, /#/network) require zero server-side redirect configuration, enabling deployment on Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static file server without custom rewrite rules."),
      spacer(),

      h3("Code Splitting: Lazy Routes with Suspense"),
      p("All 11 route components are loaded via React.lazy() and wrapped in Suspense boundaries. This keeps the initial bundle small and loads page-specific code (especially the heavy Three.js Network page) only when navigated to. The Suspense fallback displays a themed loading indicator."),
      spacer(),

      h3("No Backend"),
      p("SuperNetwork is entirely client-side. All data\u2014teams, builders, projects, grants, bounties, perks, learning content\u2014is generated from seed data files bundled into the build. This makes the app instantly deployable as a static SPA with zero infrastructure dependencies. Future iterations will connect to Superteam APIs and on-chain data sources."),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 3. DATA MODEL
      // ══════════════════════════════════════════════════════════
      h1("3. Data Model"),
      spacer(),

      h2("3.1 Entity Types (NodeType Enum)"),
      p("The graph is composed of 9 distinct entity types. Each type has a unique numeric ID, icon, and color for visual identification in the 3D graph and throughout the UI."),
      spacer(),
      makeTable(
        ["ID", "Type", "Icon", "Color", "Purpose"],
        [600, 1400, 1200, 1200, 4960],
        [
          ["0", "TEAM", "Users", "#14F195 (mint)", "Superteam regional chapters (e.g., Superteam Germany, Superteam India)"],
          ["1", "BUILDER", "User", "#9945FF (purple)", "Individual community members with profiles, skills, and agent swarms"],
          ["2", "PROJECT", "Code", "#00D1FF (cyan)", "Software projects, protocols, and tools built within the ecosystem"],
          ["3", "EVENT", "Calendar", "#FF6B6B (coral)", "Hackathons, meetups, conferences, and community gatherings"],
          ["4", "SKILL", "Zap", "#FFD740 (amber)", "Technical and non-technical competencies (Rust, Solidity, Design, etc.)"],
          ["5", "COUNTRY", "Globe", "#4ECDC4 (teal)", "Geographic locations where teams and builders operate"],
          ["6", "GRANT", "Award", "#FF9F43 (orange)", "Funding programs like the Touching Grass Fund and developer grants"],
          ["7", "BOUNTY", "Target", "#EE5A24 (red-orange)", "Task-based rewards for development, design, and content contributions"],
          ["8", "PERK", "Gift", "#A29BFE (lavender)", "Member benefits: SaaS discounts, co-working access, learning credits"],
        ]
      ),
      spacer(),

      h2("3.2 Relationship Types (EdgeType Enum)"),
      p("Relationships define how entities connect. Each edge type has a numeric ID and semantic meaning that determines how the graph renders connections and how filtering works."),
      spacer(),
      makeTable(
        ["ID", "Type", "Source \u2192 Target", "Description"],
        [600, 2400, 2400, 3960],
        [
          ["0", "MEMBER_OF", "Builder \u2192 Team", "Builder belongs to a Superteam chapter"],
          ["1", "BUILT", "Builder \u2192 Project", "Builder contributed to or created a project"],
          ["2", "ATTENDED", "Builder \u2192 Event", "Builder participated in an event"],
          ["3", "HAS_SKILL", "Builder \u2192 Skill", "Builder possesses this skill or expertise"],
          ["4", "COLLABORATES", "Builder \u2192 Builder", "Two builders work together across teams or projects"],
          ["5", "LOCATED_IN", "Team/Builder \u2192 Country", "Geographic location of a team or builder"],
          ["6", "FUNDED_BY", "Project \u2192 Grant", "Project received funding from a grant program"],
          ["7", "WON_GRANT", "Builder \u2192 Grant", "Builder was awarded a specific grant"],
          ["8", "COMPLETED_BOUNTY", "Builder \u2192 Bounty", "Builder completed and claimed a bounty"],
          ["9", "LEADS", "Builder \u2192 Team", "Builder serves as the lead/captain of a team"],
          ["10", "MENTORS", "Builder \u2192 Builder", "Senior builder mentors a newer community member"],
          ["11", "PARTNERS_WITH", "Team \u2192 Team", "Two Superteam chapters collaborate on initiatives"],
        ]
      ),
      spacer(),

      h2("3.3 Node & Edge Schema"),
      h3("Node Object"),
      bullet([new TextRun({ text: "id: ", bold: true }), new TextRun("string \u2014 Unique identifier (e.g., 'team-germany', 'builder-42')")]),
      bullet([new TextRun({ text: "type: ", bold: true }), new TextRun("NodeType \u2014 One of the 9 entity types above")]),
      bullet([new TextRun({ text: "label: ", bold: true }), new TextRun("string \u2014 Display name")]),
      bullet([new TextRun({ text: "data: ", bold: true }), new TextRun("object \u2014 Type-specific payload (profile fields, grant amounts, skill metadata)")]),
      spacer(),
      h3("Edge Object"),
      bullet([new TextRun({ text: "source: ", bold: true }), new TextRun("string \u2014 Source node ID")]),
      bullet([new TextRun({ text: "target: ", bold: true }), new TextRun("string \u2014 Target node ID")]),
      bullet([new TextRun({ text: "type: ", bold: true }), new TextRun("EdgeType \u2014 One of the 12 relationship types above")]),
      bullet([new TextRun({ text: "weight: ", bold: true }), new TextRun("number \u2014 Relationship strength (default 1.0)")]),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 4. PAGES & FEATURES
      // ══════════════════════════════════════════════════════════
      h1("4. Pages & Features (11 Routes)"),
      spacer(),
      p("SuperNetwork is organized as 11 lazy-loaded route pages, each accessible via hash routing. All routes share a persistent NavBar sidebar for navigation."),
      spacer(),

      makeTable(
        ["Route", "Page Name", "Key Features"],
        [1800, 2400, 5160],
        [
          ["/", "Dashboard", "6 KPI cards (teams, builders, projects, events, skills, countries), team ranking table with member counts, quick navigation links"],
          ["/members", "Members Directory", "Full builder directory with 4 view modes (grid, list, compact, detail), search by name/team/skill, agent swarm display per builder showing AI tools used"],
          ["/onboarding", "Bio-Augmentation Portal", "3 action modes (Sign Up, Sign In, Update Profile), 6-step onboarding wizard, real-time graph mutation preview showing which nodes and edges will be created"],
          ["/network", "Network Graph", "Interactive 3D force-directed graph using Three.js, node filtering by entity type, OrbitControls for rotate/zoom/pan, click-to-inspect node details"],
          ["/stream", "Activity Stream", "Real-time event feed showing ecosystem activity, chronological timeline of member joins, project launches, grant awards, bounty completions"],
          ["/simulate", "Growth Simulator", "Ecosystem growth scenario modeling, adjustable parameters for team expansion rate, builder acquisition, project creation velocity"],
          ["/grants", "Earn (Grants & Bounties)", "15 grants ($257K+ total) including Touching Grass Fund and dev grants, 10 bounties ($27K+ total) across dev/design/content, category filters, application links"],
          ["/perks", "Perks Catalog", "30+ perks across 13 categories (DevTools, Cloud, Design, Learning, etc.), member journey timeline, tier-based access indicators"],
          ["/learning", "Learning Academy", "8 learning tracks (Solana Core, Smart Contracts, DeFi, NFTs, DAO, Frontend, Backend, Security), 49 modules total, 3 career paths (Protocol Engineer, dApp Developer, Security Auditor), skill \u00D7 track prerequisite matrix"],
          ["/knowledge", "Knowledge Base", "Skill taxonomy browser, expertise level mapping (Beginner/Intermediate/Advanced/Expert), cross-reference with builder profiles"],
          ["/flags", "Feature Flags", "Admin panel for toggling experimental features, A/B test configuration, gradual rollout controls"],
        ]
      ),
      spacer(),

      h2("4.1 Dashboard (/)"),
      p("The Dashboard serves as the ecosystem's vital signs monitor. Six KPI cards display real-time counts for each major entity type, computed directly from the graph state. Below the KPIs, a team ranking table lists all 22 Superteam chapters ordered by member count, with country flags and quick-access links to filtered member views."),
      spacer(),

      h2("4.2 Members Directory (/members)"),
      p("The Members page renders all 176 builders as profile cards. Each card displays the builder's name, team affiliation, role, skill badges, and their agent swarm\u2014a set of AI tools and agents the builder uses (e.g., Claude, Cursor, GPT, Copilot). Four view modes accommodate different browsing preferences:"),
      bullet([new TextRun({ text: "Grid View: ", bold: true }), new TextRun("Card-based layout, 3-4 columns, showing avatar, name, team, and top 3 skills.")]),
      bullet([new TextRun({ text: "List View: ", bold: true }), new TextRun("Compact rows with full skill list and agent swarm visible.")]),
      bullet([new TextRun({ text: "Compact View: ", bold: true }), new TextRun("Minimal cards showing name and team only, for quick scanning.")]),
      bullet([new TextRun({ text: "Detail View: ", bold: true }), new TextRun("Expanded cards with full profile, all links, biography, and graph connections.")]),
      spacer(),

      h2("4.3 Bio-Augmentation Portal (/onboarding)"),
      p("The onboarding page is the heart of the bio-augmentation concept. It offers three action modes:"),
      bullet([new TextRun({ text: "Sign Up: ", bold: true }), new TextRun("New builder registration through a 6-step wizard.")]),
      bullet([new TextRun({ text: "Sign In: ", bold: true }), new TextRun("Existing builder lookup by name, ID, or @handle.")]),
      bullet([new TextRun({ text: "Update Profile: ", bold: true }), new TextRun("Modify existing builder data with edge cleanup.")]),
      p("The 6-step wizard flows through: (1) Select Action, (2) Select Team, (3) Profile Info, (4) Skills Selection, (5) Social Links, (6) Review & Confirm. At the review step, a graph mutation preview shows the user exactly which nodes and edges will be created, reinforcing the bio-augmentation metaphor."),
      spacer(),

      h2("4.4 Network Graph (/network)"),
      p("The Network page renders the entire ecosystem as an interactive 3D force-directed graph using Three.js via @react-three/fiber. Each entity type is represented by color-coded spheres (matching the NodeType color scheme), and edges are drawn as lines between connected nodes. Users can rotate, zoom, and pan using OrbitControls. A filtering panel allows toggling visibility of specific entity types, isolating subgraphs (e.g., showing only Builders and Skills to visualize the skill distribution)."),
      spacer(),

      h2("4.5 Earn Page (/grants)"),
      p("The Earn page aggregates all earning opportunities in the Superteam ecosystem:"),
      h3("Grants ($257,000+)"),
      bullet("Touching Grass Fund: $100,000 pool for IRL community events and meetups."),
      bullet("Developer Grants: $5,000\u2013$50,000 per project for protocol development, tooling, and infrastructure."),
      bullet("Content Grants: $1,000\u2013$5,000 for educational content, tutorials, and documentation."),
      bullet("Category filters enable quick discovery by grant type, amount range, and deadline."),
      h3("Bounties ($27,000+)"),
      bullet("Development bounties: $1,000\u2013$5,000 for smart contract work, SDK contributions, and bug fixes."),
      bullet("Design bounties: $500\u2013$3,000 for UI/UX work, brand assets, and visual content."),
      bullet("Content bounties: $200\u2013$2,000 for blog posts, video tutorials, and translations."),
      spacer(),

      h2("4.6 Learning Academy (/learning)"),
      p("The Learning Academy provides structured educational pathways for ecosystem members:"),
      makeTable(
        ["Track", "Modules", "Focus Area"],
        [2400, 1200, 5760],
        [
          ["Solana Core", "8", "Blockchain fundamentals, Solana architecture, consensus, validators"],
          ["Smart Contracts", "7", "Anchor framework, program development, PDAs, CPIs"],
          ["DeFi", "6", "AMMs, lending protocols, yield strategies, oracle integration"],
          ["NFTs & Digital Assets", "5", "Metaplex, compressed NFTs, royalty enforcement, marketplaces"],
          ["DAO Governance", "6", "SPL Governance, Realms, treasury management, proposal systems"],
          ["Frontend Development", "7", "Wallet adapters, transaction signing, React integration, Solana dApp patterns"],
          ["Backend & Infrastructure", "5", "RPC nodes, indexers, Geyser plugins, data pipelines"],
          ["Security", "5", "Common vulnerabilities, audit methodology, fuzzing, formal verification"],
        ]
      ),
      spacer(),
      p("Three career paths map across tracks:"),
      bullet([new TextRun({ text: "Protocol Engineer: ", bold: true }), new TextRun("Solana Core \u2192 Smart Contracts \u2192 Security (20 modules)")]),
      bullet([new TextRun({ text: "dApp Developer: ", bold: true }), new TextRun("Solana Core \u2192 Frontend \u2192 DeFi or NFTs (19\u201321 modules)")]),
      bullet([new TextRun({ text: "Security Auditor: ", bold: true }), new TextRun("Smart Contracts \u2192 Security \u2192 Backend (17 modules)")]),
      p("A skill-by-track prerequisite matrix ensures learners have the required skills before advancing to higher-level modules."),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 5. STATE MANAGEMENT
      // ══════════════════════════════════════════════════════════
      h1("5. State Management"),
      spacer(),

      h2("5.1 GraphContext Architecture"),
      p("All application state lives in a single GraphContext provider wrapping the app root. The context exposes a state object (containing nodes[] and edges[] arrays) and a dispatch function. Components subscribe to the context to read graph data and dispatch actions to mutate it."),
      spacer(),

      h2("5.2 Reducer Actions"),
      p("The graph reducer handles 9 action types, each representing a discrete graph mutation:"),
      spacer(),
      makeTable(
        ["Action", "Payload", "Behavior"],
        [2800, 2800, 3760],
        [
          ["ADD_NODE", "{ node }", "Appends a new node to the graph. Used during onboarding and seed data hydration."],
          ["ADD_EDGE", "{ edge }", "Creates a new edge between two existing nodes. Validates source/target existence."],
          ["UPDATE_NODE", "{ id, data }", "Merges new data into an existing node's data payload. Preserves unmodified fields."],
          ["ADD_TEAM", "{ team }", "Convenience action: creates a TEAM node + LOCATED_IN edge to the team's country."],
          ["ADD_BUILDER", "{ builder, teamId }", "Creates BUILDER node + MEMBER_OF edge to team + HAS_SKILL edges + LOCATED_IN edge."],
          ["ADD_PROJECT", "{ project, builderId }", "Creates PROJECT node + BUILT edge from the builder who created it."],
          ["ADD_EVENT", "{ event }", "Creates EVENT node. ATTENDED edges are added separately per builder."],
          ["UPDATE_BUILDER", "{ id, data, skills }", "Updates builder data. Performs HAS_SKILL edge cleanup: removes old skill edges, creates new ones matching the updated skill set."],
          ["ADD_MEMBERS_TO_TEAM", "{ teamId, members[] }", "Batch operation: creates multiple BUILDER nodes and their associated edges in a single dispatch."],
        ]
      ),
      spacer(),

      h2("5.3 HAS_SKILL Edge Cleanup"),
      p("When a builder updates their skill set via UPDATE_BUILDER, the reducer performs a three-step edge cleanup:"),
      numberedItem("Remove all existing edges where source = builder ID and type = HAS_SKILL."),
      numberedItem("Create new HAS_SKILL edges for each skill in the updated skill set."),
      numberedItem("Return the updated state with the rebuilt edge array."),
      p("This ensures the graph never contains stale skill associations, which is critical for accurate skill distribution metrics and network visualization."),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 6. DESIGN SYSTEM
      // ══════════════════════════════════════════════════════════
      h1("6. Design System"),
      spacer(),

      h2("6.1 Color Palette"),
      makeTable(
        ["Token", "Hex", "Usage"],
        [2400, 1600, 5360],
        [
          ["bg", "#030014", "App background\u2014deep space black"],
          ["bgCard", "#0a0a1a", "Card and panel backgrounds"],
          ["bgHover", "#141428", "Hover states for interactive elements"],
          ["accent", "#14F195", "Primary accent\u2014Superteam mint green. Used for CTAs, active states, highlights"],
          ["accentAlt", "#9945FF", "Secondary accent\u2014Solana purple. Used for secondary actions, headings"],
          ["text", "#E0E0FF", "Primary text color"],
          ["textMuted", "#6B7280", "Secondary/muted text"],
          ["border", "#1e1e3a", "Default border color for cards and dividers"],
          ["success", "#14F195", "Success states (same as accent)"],
          ["warning", "#FFD740", "Warning indicators"],
          ["error", "#FF6B6B", "Error states and destructive actions"],
        ]
      ),
      spacer(),

      h2("6.2 Typography"),
      makeTable(
        ["Font", "Usage", "Weights"],
        [2400, 4200, 2760],
        [
          ["Inter", "All UI text: headings, body, labels, navigation", "400 (regular), 500 (medium), 600 (semibold), 700 (bold)"],
          ["JetBrains Mono", "Monospace: code snippets, IDs, addresses, technical data", "400 (regular), 500 (medium)"],
        ]
      ),
      spacer(),

      h2("6.3 Core Components"),
      bullet([new TextRun({ text: "NavBar: ", bold: true }), new TextRun("Persistent left sidebar with route links, app logo, and active route highlighting. Collapsed/expanded state. Uses Lucide icons for each route.")]),
      bullet([new TextRun({ text: "KPICard: ", bold: true }), new TextRun("Glassmorphism stat card displaying a metric label, value, icon, and optional trend indicator. Used on the Dashboard for entity counts.")]),
      bullet([new TextRun({ text: "SearchBox: ", bold: true }), new TextRun("Filterable search input with debounced query, used across Members, Grants, Perks, and Learning pages.")]),
      bullet([new TextRun({ text: "StatusBadge: ", bold: true }), new TextRun("Color-coded pill badge for entity status (Active, Pending, Completed, Expired). Background color derived from status type.")]),
      bullet([new TextRun({ text: "TeamCard: ", bold: true }), new TextRun("Team summary card showing team name, country flag, member count, project count, and a mini-graph preview of connections.")]),
      spacer(),

      h2("6.4 Visual Aesthetic"),
      p("SuperNetwork follows a cyberpunk design language with glassmorphism surface treatments:"),
      bullet("Cards use semi-transparent backgrounds (rgba with low alpha) with backdrop-filter blur."),
      bullet("Borders use subtle glow effects matching the accent color on hover/focus."),
      bullet("Text renders in high-contrast light-on-dark with the Inter typeface for readability."),
      bullet("The 3D network graph uses bloom post-processing for node glow effects."),
      bullet("Transitions are smooth (200\u2013300ms ease) for hover states and route changes."),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 7. SEED DATA INVENTORY
      // ══════════════════════════════════════════════════════════
      h1("7. Seed Data Inventory"),
      spacer(),
      p("All seed data is bundled into the client-side build. No external API calls are made. The following datasets are pre-loaded at app initialization:"),
      spacer(),

      makeTable(
        ["Dataset", "Count", "Source", "Details"],
        [2000, 1000, 2000, 4360],
        [
          ["Superteams", "22", "seedTeams.js", "Real Superteam chapters with country, region, founding date, member capacity, and focus areas"],
          ["Builders", "176", "seedBuilders.js", "8 builders per team, each with name, role, bio, skills, social links, join date, and agent swarm (AI tools used)"],
          ["Projects", "8", "seedProjects.js", "Ecosystem projects with tech stack, status, team associations, and descriptions"],
          ["Events", "15", "seedEvents.js", "Hackathons, meetups, and conferences with dates, locations, attendee counts, and prize pools"],
          ["Grants", "15", "seedGrants.js", "Touching Grass Fund ($100K), dev grants ($5K\u2013$50K each), content grants, with deadlines and requirements"],
          ["Bounties", "10", "seedBounties.js", "Development ($1K\u2013$5K), design ($500\u2013$3K), and content ($200\u2013$2K) bounties with skill requirements"],
          ["Perks", "30+", "seedPerks.js", "SaaS discounts, co-working passes, learning credits, cloud credits across 13 categories"],
          ["Skills", "17", "seedSkills.js", "Technical skills (Rust, TypeScript, Solidity, React, etc.) and non-technical (Design, Marketing, Community)"],
        ]
      ),
      spacer(),

      h2("7.1 Superteam Distribution"),
      p("The 22 Superteam chapters span 6 continents, with representation in key crypto-forward regions:"),
      bullet("Asia-Pacific: India, Vietnam, Philippines, Japan, South Korea, Thailand, Indonesia, Australia"),
      bullet("Europe: Germany, UK, Turkey, Ukraine, Poland"),
      bullet("Americas: USA, Mexico, Brazil, Argentina, Colombia"),
      bullet("Middle East & Africa: Nigeria, UAE, Israel"),
      bullet("Each team has a unique country code, region tag, and 8 pre-assigned builders"),
      spacer(),

      h2("7.2 Builder Agent Swarms"),
      p("Each of the 176 builders has an associated agent swarm\u2014a list of AI development tools they use. This data enables analysis of tool adoption across the ecosystem. Common agents include Claude, Cursor, GitHub Copilot, ChatGPT, Midjourney, Replit AI, and Perplexity."),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 8. USER FLOWS
      // ══════════════════════════════════════════════════════════
      h1("8. User Flows"),
      spacer(),

      h2("8.1 New Builder Onboarding (Sign Up)"),
      p("The primary user flow transforms a visitor into a graph-connected builder:"),
      spacer(),
      numberedItem([new TextRun({ text: "Select Action: ", bold: true }), new TextRun("User chooses \"Sign Up\" from three options (Sign Up / Sign In / Update).")]),
      numberedItem([new TextRun({ text: "Select Team: ", bold: true }), new TextRun("Browse 22 Superteam chapters displayed as cards with country flags and member counts. Select one to join.")]),
      numberedItem([new TextRun({ text: "Profile Info: ", bold: true }), new TextRun("Enter name, email, role/title, bio, and upload avatar. All fields validated in real-time.")]),
      numberedItem([new TextRun({ text: "Skills Selection: ", bold: true }), new TextRun("Choose from 17 available skills via toggle chips. Minimum 1, maximum 8 skills required.")]),
      numberedItem([new TextRun({ text: "Social Links: ", bold: true }), new TextRun("Add Twitter/X handle, GitHub username, LinkedIn URL, and personal website. At least one link required.")]),
      numberedItem([new TextRun({ text: "Review & Confirm: ", bold: true }), new TextRun("Full profile summary with a graph mutation preview showing the nodes (BUILDER, SKILL nodes) and edges (MEMBER_OF, HAS_SKILL, LOCATED_IN) that will be created. Confirm triggers dispatch of ADD_BUILDER action.")]),
      spacer(),
      p("Post-confirmation, the user is redirected to the Members page where their new profile card appears, and the Dashboard KPIs update to reflect the new builder count."),
      spacer(),

      h2("8.2 Returning Builder (Sign In)"),
      numberedItem("Select \"Sign In\" from the onboarding page."),
      numberedItem("Search for existing profile by name, builder ID, or @handle."),
      numberedItem("Matching profiles displayed as selectable cards."),
      numberedItem("Select profile to load\u2014redirected to profile view with edit capabilities."),
      numberedItem("Edit mode triggers UPDATE_BUILDER with HAS_SKILL edge cleanup on save."),
      spacer(),

      h2("8.3 Learning Journey"),
      numberedItem("Navigate to Learning Academy from NavBar."),
      numberedItem("Browse 8 learning tracks displayed as cards with module counts and difficulty indicators."),
      numberedItem("Filter tracks by level (Beginner, Intermediate, Advanced)."),
      numberedItem("Select a track to view its curriculum\u2014ordered list of modules with descriptions, estimated time, and prerequisites."),
      numberedItem("Choose a career path to see the recommended track sequence and total module count."),
      numberedItem("Skill-by-track matrix shows which skills are prerequisites for which tracks, enabling self-assessment."),
      spacer(),

      h2("8.4 Grant & Bounty Discovery"),
      numberedItem("Navigate to the Earn page."),
      numberedItem("Toggle between Grants and Bounties tabs."),
      numberedItem("Use category filters to narrow by type (Development, Design, Content, Community)."),
      numberedItem("Sort by value, deadline, or recency."),
      numberedItem("Click a grant/bounty card to view full details: description, requirements, amount, deadline, and application link."),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 9. DEPLOYMENT
      // ══════════════════════════════════════════════════════════
      h1("9. Deployment"),
      spacer(),

      h2("9.1 Build Process"),
      p("SuperNetwork builds to a static SPA with zero environment variables required:"),
      spacer(),
      makeTable(
        ["Command", "Output", "Size"],
        [3000, 3600, 2760],
        [
          ["npm run dev", "Local dev server with HMR at localhost:5173", "\u2014"],
          ["npm run build", "Optimized production build in dist/", "~928 KB total"],
          ["npm run preview", "Local preview of production build", "\u2014"],
        ]
      ),
      spacer(),

      h2("9.2 Hosting Requirements"),
      bullet("Static file hosting only\u2014no server runtime, no database, no API server."),
      bullet("Hash routing eliminates the need for server-side redirect/rewrite rules."),
      bullet("No environment variables to configure\u2014all data is bundled in the build."),
      bullet("HTTPS recommended but not required for functionality."),
      spacer(),

      h2("9.3 Compatible Platforms"),
      makeTable(
        ["Platform", "Configuration", "Notes"],
        [2400, 4200, 2760],
        [
          ["Vercel", "Zero config\u2014auto-detects Vite", "Recommended. Free tier sufficient."],
          ["Netlify", "Zero config\u2014auto-detects Vite", "Free tier sufficient."],
          ["Cloudflare Pages", "Build command: npm run build, output: dist", "Edge-deployed globally."],
          ["GitHub Pages", "Deploy dist/ folder to gh-pages branch", "Free for public repos."],
          ["Any Static Host", "Upload contents of dist/ to web root", "S3, Firebase Hosting, Surge, etc."],
        ]
      ),
      spacer(),

      h2("9.4 Performance Budget"),
      bullet("Initial JS bundle (lazy-loaded entry): < 200 KB gzipped"),
      bullet("Three.js chunk (loaded on /network navigation): ~ 400 KB gzipped"),
      bullet("Total build output: ~928 KB uncompressed"),
      bullet("First Contentful Paint target: < 1.5 seconds on 4G"),
      bullet("Time to Interactive target: < 3 seconds on 4G"),

      pb(),

      // ══════════════════════════════════════════════════════════
      // 10. FUTURE ROADMAP
      // ══════════════════════════════════════════════════════════
      h1("10. Future Roadmap"),
      spacer(),
      p("The following enhancements are planned for future iterations, prioritized by ecosystem impact and technical feasibility:"),
      spacer(),

      h2("10.1 Phase 1: Authentication & Identity (Q2 2026)"),
      bullet("Solana wallet authentication via Phantom, Backpack, and Solflare wallet adapters."),
      bullet("On-chain identity linking\u2014associate builder profiles with wallet addresses."),
      bullet("Signature-based profile verification to prevent impersonation."),
      bullet("Session management with wallet-signed JWT tokens."),
      spacer(),

      h2("10.2 Phase 2: On-Chain Reputation (Q3 2026)"),
      bullet("On-chain reputation scores derived from contribution history (grants won, bounties completed, events attended)."),
      bullet("Soul-bound token (SBT) issuance for verified achievements."),
      bullet("Reputation decay model\u2014scores diminish over time without active contribution."),
      bullet("Leaderboard rankings computed from on-chain data."),
      spacer(),

      h2("10.3 Phase 3: Live Data Integration (Q3\u2013Q4 2026)"),
      bullet("Real-time data ingestion from Superteam APIs for member, project, and event data."),
      bullet("WebSocket connections for live graph updates\u2014new members appear in the 3D graph instantly."),
      bullet("Historical data import for trend analysis and growth metrics."),
      bullet("Integration with Solana RPC for on-chain activity monitoring."),
      spacer(),

      h2("10.4 Phase 4: Mobile & Internationalization (Q4 2026)"),
      bullet("Fully responsive mobile layout with touch-optimized 3D graph controls."),
      bullet("Progressive Web App (PWA) support with offline-first data caching."),
      bullet("Multi-language support starting with English, Spanish, Portuguese, Hindi, and Bahasa Indonesia."),
      bullet("RTL layout support for Arabic and Hebrew."),
      spacer(),

      h2("10.5 Phase 5: Advanced Analytics (Q1 2027)"),
      bullet("Network analysis metrics: betweenness centrality, clustering coefficient, community detection."),
      bullet("Predictive modeling for churn risk and engagement scoring."),
      bullet("Exportable reports for Superteam leadership\u2014PDF and CSV formats."),
      bullet("Custom dashboard builder for team leads to track their chapter's metrics."),

      spacer(), spacer(),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 400 },
        children: [new TextRun({ text: "\u2014 End of Document \u2014", italics: true, color: "666666", font: "Inter", size: 20 })],
      }),
    ],
  }],
});

// ── Generate ────────────────────────────────────────────────────────

Packer.toBuffer(doc).then(buf => {
  const outPath = __dirname + "/SuperNetwork_PRD_v2.docx";
  fs.writeFileSync(outPath, buf);
  console.log("Generated:", outPath, `(${(buf.length / 1024).toFixed(1)} KB)`);
}).catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
