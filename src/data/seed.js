/*
═══════════════════════════════════════════════════════════════════════════════
  SUPERNETWORK — SEED DATA
  22 Superteams, builders, projects, events, skills
═══════════════════════════════════════════════════════════════════════════════
*/
import { T, R, STATUS, VERIFY } from "./schema";

// ── Superteam Data ──
export const TEAMS = [
  { id: "t_india",      label: "Superteam India",       country: "IN", lat: 20.59,  lng: 78.96,  members: 190, builders: 45, rank: 1,  status: STATUS.ACTIVE,  founded: "2021-06" },
  { id: "t_germany",    label: "Superteam Germany",     country: "DE", lat: 51.16,  lng: 10.45,  members: 140, builders: 32, rank: 2,  status: STATUS.ACTIVE,  founded: "2022-01" },
  { id: "t_nigeria",    label: "Superteam Nigeria",     country: "NG", lat: 9.08,   lng: 8.67,   members: 120, builders: 28, rank: 3,  status: STATUS.ACTIVE,  founded: "2022-03" },
  { id: "t_turkey",     label: "Superteam Turkey",      country: "TR", lat: 38.96,  lng: 35.24,  members: 115, builders: 24, rank: 4,  status: STATUS.ACTIVE,  founded: "2022-02" },
  { id: "t_vietnam",    label: "Superteam Vietnam",     country: "VN", lat: 14.05,  lng: 108.27, members: 110, builders: 22, rank: 5,  status: STATUS.ACTIVE,  founded: "2022-04" },
  { id: "t_brazil",     label: "Superteam Brazil",      country: "BR", lat: -14.23, lng: -51.92, members: 105, builders: 20, rank: 6,  status: STATUS.ACTIVE,  founded: "2022-02" },
  { id: "t_uk",         label: "Superteam UK",          country: "GB", lat: 55.37,  lng: -3.43,  members: 98,  builders: 18, rank: 7,  status: STATUS.ACTIVE,  founded: "2022-05" },
  { id: "t_uae",        label: "Superteam UAE",         country: "AE", lat: 23.42,  lng: 53.84,  members: 92,  builders: 17, rank: 8,  status: STATUS.ACTIVE,  founded: "2022-06" },
  { id: "t_mexico",     label: "Superteam Mexico",      country: "MX", lat: 23.63,  lng: -102.55,members: 85,  builders: 16, rank: 9,  status: STATUS.ACTIVE,  founded: "2022-07" },
  { id: "t_philippines",label: "Superteam Philippines",  country: "PH", lat: 12.87,  lng: 121.77, members: 82,  builders: 15, rank: 10, status: STATUS.ACTIVE,  founded: "2022-08" },
  { id: "t_indonesia",  label: "Superteam Indonesia",   country: "ID", lat: -0.78,  lng: 113.92, members: 78,  builders: 14, rank: 11, status: STATUS.ACTIVE,  founded: "2022-04" },
  { id: "t_france",     label: "Superteam France",      country: "FR", lat: 46.22,  lng: 2.21,   members: 72,  builders: 13, rank: 12, status: STATUS.ACTIVE,  founded: "2022-09" },
  { id: "t_southkorea", label: "Superteam South Korea", country: "KR", lat: 35.90,  lng: 127.76, members: 68,  builders: 12, rank: 13, status: STATUS.ACTIVE,  founded: "2022-10" },
  { id: "t_canada",     label: "Superteam Canada",      country: "CA", lat: 56.13,  lng: -106.34,members: 65,  builders: 11, rank: 14, status: STATUS.GROWING, founded: "2023-01" },
  { id: "t_japan",      label: "Superteam Japan",       country: "JP", lat: 36.20,  lng: 138.25, members: 60,  builders: 10, rank: 15, status: STATUS.GROWING, founded: "2023-02" },
  { id: "t_singapore",  label: "Superteam Singapore",   country: "SG", lat: 1.35,   lng: 103.81, members: 55,  builders: 9,  rank: 16, status: STATUS.GROWING, founded: "2023-03" },
  { id: "t_kenya",      label: "Superteam Kenya",       country: "KE", lat: -0.02,  lng: 37.90,  members: 48,  builders: 8,  rank: 17, status: STATUS.GROWING, founded: "2023-04" },
  { id: "t_poland",     label: "Superteam Poland",      country: "PL", lat: 51.91,  lng: 19.14,  members: 42,  builders: 7,  rank: 18, status: STATUS.GROWING, founded: "2023-05" },
  { id: "t_argentina",  label: "Superteam Argentina",   country: "AR", lat: -38.41, lng: -63.61, members: 38,  builders: 6,  rank: 19, status: STATUS.NEW,     founded: "2023-08" },
  { id: "t_thailand",   label: "Superteam Thailand",    country: "TH", lat: 15.87,  lng: 100.99, members: 35,  builders: 5,  rank: 20, status: STATUS.NEW,     founded: "2023-09" },
  { id: "t_spain",      label: "Superteam Spain",       country: "ES", lat: 40.46,  lng: -3.74,  members: 30,  builders: 4,  rank: 21, status: STATUS.NEW,     founded: "2024-01" },
  { id: "t_australia",  label: "Superteam Australia",    country: "AU", lat: -25.27, lng: 133.77, members: 25,  builders: 3,  rank: 22, status: STATUS.NEW,     founded: "2024-03" },
];

// ── Builders (sample per team) ──
const SKILL_POOL = ["Rust", "Anchor", "TypeScript", "React", "Solidity", "Move", "Full Stack", "Smart Contracts", "DeFi", "NFT", "Gaming", "Infrastructure", "DevOps", "UI/UX", "Community", "Marketing", "Content"];

const INDUSTRIES = [
  "DeFi & Finance", "Gaming & Metaverse", "Infrastructure", "NFT & Digital Art",
  "Social & Community", "DAO Tooling", "Developer Tools", "Data & Analytics",
  "Identity & Privacy", "Payments", "Supply Chain", "Education",
  "Healthcare", "Real Estate", "Media & Content", "IoT & Hardware",
];

const ROLES = [
  "Smart Contract Engineer", "Full Stack Developer", "Protocol Engineer",
  "Frontend Developer", "Backend Engineer", "DevOps Engineer",
  "Product Designer", "Community Lead", "Growth Lead",
  "Technical Writer", "Security Researcher", "Data Engineer",
  "Mobile Developer", "Blockchain Architect", "DeFi Strategist",
  "NFT Artist & Developer",
];

const BIOS = [
  "Building the future of decentralized finance on Solana. Previously at a top Web2 company.",
  "Passionate about open-source tooling and developer experience. 5+ years in Web3.",
  "Former fintech engineer turned Solana builder. Focused on scalable protocols.",
  "Full-stack developer with deep expertise in Rust and TypeScript. Hackathon winner.",
  "Community-first builder. Organizing meetups and onboarding new developers.",
  "Security-focused engineer. Auditing smart contracts and building safer DeFi.",
  "Creative technologist bridging art and blockchain. NFT collector and creator.",
  "Data engineer building analytics infrastructure for the Solana ecosystem.",
  "Mobile-first developer. Building the next generation of Solana dApps.",
  "DevOps specialist ensuring 99.9% uptime for critical DeFi infrastructure.",
  "Product designer crafting intuitive interfaces for complex blockchain interactions.",
  "Growth hacker scaling Web3 communities from 0 to 10K members.",
  "Protocol researcher exploring novel consensus mechanisms and MEV.",
  "Educator and content creator. Making blockchain accessible to everyone.",
  "Cross-chain builder. Bridging Solana with other ecosystems.",
  "Tokenomics designer. Crafting sustainable economic models for protocols.",
];

const EDUCATION = [
  "MIT — Computer Science", "Stanford — Electrical Engineering",
  "IIT Bombay — Computer Science", "ETH Zurich — Distributed Systems",
  "University of Lagos — Software Engineering", "USP — Computer Engineering",
  "Oxford — Mathematics", "NUS — Information Systems",
  "UNAM — Computer Science", "UP Diliman — Electronics Engineering",
  "ITB Bandung — Informatics", "Ecole Polytechnique — Applied Math",
  "KAIST — Computer Science", "University of Toronto — AI & ML",
  "University of Tokyo — Information Science", "TU Berlin — Computer Science",
];

const EXPERIENCE_YEARS = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12];

const LANGUAGES = [
  ["English", "Hindi"], ["English", "German"], ["English", "Yoruba"],
  ["English", "Turkish"], ["English", "Vietnamese"], ["English", "Portuguese"],
  ["English", "French"], ["English", "Arabic"], ["English", "Spanish"],
  ["English", "Filipino"], ["English", "Indonesian"], ["English", "French"],
  ["English", "Korean"], ["English", "French"], ["English", "Japanese"],
  ["English", "Mandarin"], ["English", "Swahili"], ["English", "Polish"],
  ["English", "Spanish"], ["English", "Thai"], ["English", "Spanish"],
  ["English", "Mandarin"],
];

// ── Agent Swarm Templates ──
const AGENT_TEMPLATES = [
  { name: "CodePilot", type: "coding", icon: "⚡", desc: "Autonomous code generation and review agent", capabilities: ["Code generation", "PR review", "Bug detection", "Refactoring"] },
  { name: "AuditBot", type: "security", icon: "🛡", desc: "Smart contract security auditing agent", capabilities: ["Vulnerability scanning", "Gas optimization", "Reentrancy detection", "Formal verification"] },
  { name: "DeployAgent", type: "devops", icon: "🚀", desc: "Automated deployment and infrastructure agent", capabilities: ["CI/CD pipelines", "Container orchestration", "Monitoring setup", "Rollback automation"] },
  { name: "DataMiner", type: "analytics", icon: "📊", desc: "On-chain data analysis and reporting agent", capabilities: ["TVL tracking", "Whale monitoring", "APY calculation", "Trend analysis"] },
  { name: "DocWriter", type: "documentation", icon: "📝", desc: "Automated documentation and spec generation", capabilities: ["API docs", "README generation", "Changelog updates", "Tutorial creation"] },
  { name: "TestRunner", type: "testing", icon: "🧪", desc: "Automated testing and fuzzing agent", capabilities: ["Unit tests", "Integration tests", "Fuzz testing", "Coverage reports"] },
  { name: "BridgeBot", type: "interop", icon: "🌉", desc: "Cross-chain bridging and interoperability agent", capabilities: ["Bridge monitoring", "Token mapping", "Liquidity routing", "Error recovery"] },
  { name: "GovBot", type: "governance", icon: "🏛", desc: "DAO governance participation and voting agent", capabilities: ["Proposal tracking", "Vote delegation", "Quorum alerts", "Treasury monitoring"] },
  { name: "NFTForge", type: "creative", icon: "🎨", desc: "NFT minting, metadata, and collection management", capabilities: ["Metadata generation", "Trait randomization", "Reveal automation", "Royalty tracking"] },
  { name: "YieldHunter", type: "defi", icon: "💰", desc: "DeFi yield optimization and auto-compounding", capabilities: ["APY comparison", "Auto-compound", "Risk scoring", "Position rebalancing"] },
  { name: "SocialPulse", type: "social", icon: "📡", desc: "Social media monitoring and community engagement", capabilities: ["Sentiment analysis", "Trend detection", "Auto-replies", "Report generation"] },
  { name: "ResearchBot", type: "research", icon: "🔬", desc: "Protocol research and competitive analysis agent", capabilities: ["Whitepaper analysis", "Competitor tracking", "Market sizing", "Tech comparison"] },
];

const AGENT_STATUSES = ["online", "busy", "idle", "offline"];
const AGENT_STATUS_COLORS = { online: "#69f0ae", busy: "#ffd740", idle: "#78909c", offline: "#616161" };

function makeAgentSwarm(globalIdx, numAgents) {
  const swarm = [];
  for (let a = 0; a < numAgents; a++) {
    const template = AGENT_TEMPLATES[(globalIdx + a * 3) % AGENT_TEMPLATES.length];
    const statusIdx = (globalIdx + a) % AGENT_STATUSES.length;
    swarm.push({
      id: `agent_${globalIdx}_${a}`,
      name: `${template.name}-${String(globalIdx).padStart(2, "0")}`,
      type: template.type,
      icon: template.icon,
      desc: template.desc,
      capabilities: template.capabilities,
      status: AGENT_STATUSES[statusIdx],
      tasksCompleted: Math.floor(20 + ((globalIdx + a) * 31) % 500),
      uptime: `${Math.floor(85 + ((globalIdx + a) * 7) % 15)}%`,
      lastActive: `${Math.floor(1 + ((globalIdx + a) * 3) % 24)}h ago`,
      model: ["Claude", "GPT-4", "Llama 3", "Mixtral", "Gemini"][(globalIdx + a) % 5],
      framework: ["LangChain", "CrewAI", "AutoGen", "Semantic Kernel", "Custom"][(globalIdx + a * 2) % 5],
    });
  }
  return swarm;
}

function makeBuilders(team, count) {
  const names = [
    "Alex", "Priya", "Chen", "Fatima", "Kofi", "Sofia", "Yuki", "Amir", "Luna", "Dev",
    "Zara", "Leo", "Mia", "Omar", "Kai", "Nina", "Raj", "Ava", "Sam", "Nia",
    "Tao", "Eli", "Ada", "Rio", "Ivy", "Max", "Zoe", "Ash", "Sky", "Jay",
  ];
  const teamIdx = TEAMS.indexOf(team);
  return Array.from({ length: Math.min(count, 8) }, (_, i) => {
    const globalIdx = teamIdx * 8 + i;
    const numAgents = 1 + (globalIdx % 4); // 1-4 agents per builder
    return {
      id: `b_${team.id}_${i}`,
      label: `${names[i % names.length]} #${team.country}`,
      teamId: team.id,
      type: T.BUILDER,
      skills: [SKILL_POOL[i % SKILL_POOL.length], SKILL_POOL[(i + 3) % SKILL_POOL.length], SKILL_POOL[(i + 7) % SKILL_POOL.length]],
      verified: i < count / 2 ? VERIFY.VERIFIED : VERIFY.PENDING,
      xHandle: `@${names[i % names.length].toLowerCase()}_${team.country.toLowerCase()}`,
      joinedAt: `2024-${String((i % 12) + 1).padStart(2, "0")}-01`,
      // Rich profile data
      role: ROLES[globalIdx % ROLES.length],
      industry: INDUSTRIES[globalIdx % INDUSTRIES.length],
      bio: BIOS[globalIdx % BIOS.length],
      education: EDUCATION[teamIdx % EDUCATION.length],
      experience: EXPERIENCE_YEARS[globalIdx % EXPERIENCE_YEARS.length],
      languages: LANGUAGES[teamIdx % LANGUAGES.length],
      github: `github.com/${names[i % names.length].toLowerCase()}-${team.country.toLowerCase()}`,
      linkedin: `linkedin.com/in/${names[i % names.length].toLowerCase()}-${team.country.toLowerCase()}`,
      website: i % 3 === 0 ? `${names[i % names.length].toLowerCase()}.dev` : null,
      availableForHire: i % 4 === 0,
      contributions: Math.floor(50 + (globalIdx * 17) % 500),
      reputation: Math.floor(60 + (globalIdx * 13) % 40),
      endorsements: Math.floor(3 + (globalIdx * 7) % 25),
      certifications: i % 3 === 0 ? ["Solana Developer Certified", "Anchor Framework Expert"] : i % 3 === 1 ? ["Rust Professional"] : [],
      // Agent Swarm
      agents: makeAgentSwarm(globalIdx, numAgents),
    };
  });
}

export const BUILDERS = TEAMS.flatMap((t) => makeBuilders(t, t.builders));

// ── Projects ──
export const PROJECTS = [
  {
    id: "p_superwhere", label: "Superwhere", teamId: "t_indonesia",
    description: "Interactive 3D globe mapping every Superteam, builder, and project across the Solana ecosystem.",
    tags: ["Globe", "Directory", "Three.js"], status: STATUS.ACTIVE,
    links: { website: "https://superwhere.belac.dev", github: "https://github.com/obelisk-protocol/superwhere" },
    likes: 12, grants: ["Superteam Grant S5"],
  },
  {
    id: "p_symbal", label: "Symbal", teamId: "t_india",
    description: "Game creation platform on Solana allowing anyone to build and publish blockchain games.",
    tags: ["Gaming", "SDK", "Creator Tools"], status: STATUS.ACTIVE,
    links: { website: "https://symbal.io" }, likes: 8, grants: [],
  },
  {
    id: "p_seeker", label: "Seeker Tracker", teamId: "t_germany",
    description: "Solana Mobile device tracking and management application for the Seeker phone.",
    tags: ["Mobile", "Hardware", "Tracker"], status: STATUS.ACTIVE,
    links: { website: "https://seekertracker.app" }, likes: 5, grants: ["Solana Mobile Grant"],
  },
  {
    id: "p_bluehouse", label: "bluehouse", teamId: "t_uk",
    description: "High-performance CPI library for Solana HFT and DeFi applications.",
    tags: ["DeFi", "HFT", "Rust", "Library"], status: STATUS.ACTIVE,
    links: { github: "https://github.com/bluehouse-sol/cpi" }, likes: 15, grants: [],
  },
  {
    id: "p_solfarm", label: "SolFarm", teamId: "t_brazil",
    description: "Yield aggregation protocol optimizing returns across Solana DeFi.",
    tags: ["DeFi", "Yield", "Smart Contracts"], status: STATUS.ACTIVE,
    links: { website: "https://solfarm.io" }, likes: 22, grants: ["Solana Foundation Grant"],
  },
  {
    id: "p_nftgallery", label: "NFT Gallery", teamId: "t_nigeria",
    description: "Curated NFT showcase and social platform for African digital artists.",
    tags: ["NFT", "Art", "Social"], status: STATUS.GROWING,
    links: { website: "https://nftgallery.ng" }, likes: 9, grants: [],
  },
  {
    id: "p_solanaid", label: "SolanaID", teamId: "t_turkey",
    description: "Decentralized identity verification for Solana ecosystem builders.",
    tags: ["Identity", "DID", "Infrastructure"], status: STATUS.ACTIVE,
    links: { website: "https://solanaid.dev" }, likes: 18, grants: ["Superteam Grant S4"],
  },
  {
    id: "p_defikit", label: "DeFi Kit", teamId: "t_vietnam",
    description: "Open-source DeFi building blocks and composable primitives for Solana.",
    tags: ["DeFi", "SDK", "Open Source"], status: STATUS.GROWING,
    links: { github: "https://github.com/defikit-sol" }, likes: 7, grants: [],
  },
];

// ── Events ──
export const EVENTS = [
  { id: "e_1", label: "Solana Hacker House Mumbai", teamId: "t_india",    date: "2026-03-22", time: "10:00", location: "Mumbai, India",    type: "hackathon" },
  { id: "e_2", label: "Berlin Web3 Meetup",         teamId: "t_germany",  date: "2026-03-20", time: "18:00", location: "Berlin, Germany",   type: "meetup" },
  { id: "e_3", label: "Lagos Builder Sprint",        teamId: "t_nigeria",  date: "2026-03-25", time: "09:00", location: "Lagos, Nigeria",    type: "sprint" },
  { id: "e_4", label: "Superteam Brasil Meetup",     teamId: "t_brazil",   date: "2026-03-21", time: "19:00", location: "Sao Paulo, Brazil", type: "meetup" },
  { id: "e_5", label: "Solana Istanbul Workshop",    teamId: "t_turkey",   date: "2026-03-23", time: "14:00", location: "Istanbul, Turkey",  type: "workshop" },
  { id: "e_6", label: "Dubai DeFi Summit",           teamId: "t_uae",      date: "2026-03-28", time: "09:00", location: "Dubai, UAE",        type: "conference" },
  { id: "e_7", label: "Hanoi Anchor Bootcamp",       teamId: "t_vietnam",  date: "2026-03-24", time: "10:00", location: "Hanoi, Vietnam",    type: "bootcamp" },
  { id: "e_8", label: "London Solana Social",        teamId: "t_uk",       date: "2026-03-26", time: "18:30", location: "London, UK",        type: "social" },
  { id: "e_9", label: "Jakarta Superteam Launch",    teamId: "t_indonesia", date: "2026-03-27", time: "16:00", location: "Jakarta, Indonesia",type: "launch" },
  { id: "e_10",label: "Mexico City Hackathon",       teamId: "t_mexico",   date: "2026-03-29", time: "09:00", location: "Mexico City, MX",   type: "hackathon" },
  { id: "e_11",label: "Manila Builder Night",        teamId: "t_philippines",date:"2026-03-30", time: "19:00", location: "Manila, PH",        type: "meetup" },
  { id: "e_12",label: "Paris DeFi Workshop",         teamId: "t_france",   date: "2026-04-01", time: "14:00", location: "Paris, France",     type: "workshop" },
  { id: "e_13",label: "Seoul NFT Exhibition",        teamId: "t_southkorea",date:"2026-04-03", time: "11:00", location: "Seoul, South Korea",type: "exhibition" },
  { id: "e_14",label: "Toronto Builder Sprint",      teamId: "t_canada",   date: "2026-04-05", time: "10:00", location: "Toronto, Canada",   type: "sprint" },
  { id: "e_15",label: "Singapore DePIN Conf",        teamId: "t_singapore",date: "2026-04-07", time: "09:00", location: "Singapore",         type: "conference" },
];

// ── Grants ──
export const GRANTS = [
  { id: "gr_1",  label: "Touching Grass Fund — Nigeria",    teamId: "t_nigeria",    type: T.GRANT, amount: 22000, currency: "USDG", recipients: 43, status: STATUS.ACTIVE,  category: "meetup",     deadline: "2026-06-30", description: "Microgrants up to $500 for community meetups and events in Nigeria." },
  { id: "gr_2",  label: "Touching Grass Fund — India",      teamId: "t_india",      type: T.GRANT, amount: 1708,  currency: "USDG", recipients: 1,  status: STATUS.ACTIVE,  category: "meetup",     deadline: "2026-06-30", description: "Microgrants up to $500 for Solana meetups across India." },
  { id: "gr_3",  label: "Touching Grass Fund — Germany",    teamId: "t_germany",    type: T.GRANT, amount: 1370,  currency: "USDG", recipients: 4,  status: STATUS.ACTIVE,  category: "meetup",     deadline: "2026-06-30", description: "Microgrants for community events and builder sessions in Germany." },
  { id: "gr_4",  label: "Touching Grass Fund — UK",         teamId: "t_uk",         type: T.GRANT, amount: 1500,  currency: "USDG", recipients: 3,  status: STATUS.ACTIVE,  category: "meetup",     deadline: "2026-06-30", description: "Microgrants for Solana community gatherings in the UK." },
  { id: "gr_5",  label: "Touching Grass Fund — Spain",      teamId: "t_spain",      type: T.GRANT, amount: 1400,  currency: "USDG", recipients: 3,  status: STATUS.ACTIVE,  category: "meetup",     deadline: "2026-06-30", description: "La Familia community meetup grants in Spain." },
  { id: "gr_6",  label: "Touching Grass Fund — Canada",     teamId: "t_canada",     type: T.GRANT, amount: 1500,  currency: "USDG", recipients: 3,  status: STATUS.ACTIVE,  category: "meetup",     deadline: "2026-06-30", description: "Microgrants for Solana builder meetups in Canada." },
  { id: "gr_7",  label: "Touching Grass Fund — Singapore",  teamId: "t_singapore",  type: T.GRANT, amount: 1000,  currency: "USDG", recipients: 2,  status: STATUS.ACTIVE,  category: "meetup",     deadline: "2026-06-30", description: "Microgrants for community events in Singapore." },
  { id: "gr_8",  label: "Touching Grass Fund — Indonesia",  teamId: "t_indonesia",  type: T.GRANT, amount: 800,   currency: "USDG", recipients: 2,  status: STATUS.ACTIVE,  category: "meetup",     deadline: "2026-06-30", description: "Microgrants for Solana meetups across Indonesia." },
  { id: "gr_9",  label: "Touching Grass Fund — Poland",     teamId: "t_poland",     type: T.GRANT, amount: 800,   currency: "USDG", recipients: 2,  status: STATUS.ACTIVE,  category: "meetup",     deadline: "2026-06-30", description: "Microgrants for builder events in Poland." },
  { id: "gr_10", label: "Superteam Grant Season 5",         teamId: "t_india",      type: T.GRANT, amount: 50000, currency: "USDC", recipients: 12, status: STATUS.ACTIVE,  category: "development", deadline: "2026-04-30", description: "Equity-free grants for building Solana tools, dApps, and infrastructure." },
  { id: "gr_11", label: "Solana Foundation Dev Grant",       teamId: "t_brazil",     type: T.GRANT, amount: 100000,currency: "USDC", recipients: 8,  status: STATUS.ACTIVE,  category: "development", deadline: "2026-05-15", description: "Foundation grants for core infrastructure and developer tooling." },
  { id: "gr_12", label: "DeFi Innovation Grant",            teamId: "t_turkey",     type: T.GRANT, amount: 25000, currency: "USDC", recipients: 5,  status: STATUS.GROWING, category: "defi",        deadline: "2026-04-15", description: "Grants for novel DeFi protocols and financial primitives on Solana." },
  { id: "gr_13", label: "Community Builder Grant",           teamId: "t_nigeria",    type: T.GRANT, amount: 15000, currency: "USDC", recipients: 20, status: STATUS.ACTIVE,  category: "community",   deadline: "2026-05-30", description: "Supporting community leaders organizing local Solana ecosystems." },
  { id: "gr_14", label: "Solana Mobile Dev Grant",           teamId: "t_germany",    type: T.GRANT, amount: 30000, currency: "USDC", recipients: 6,  status: STATUS.ACTIVE,  category: "mobile",      deadline: "2026-06-01", description: "Grants for mobile-first dApps on Saga and Seeker devices." },
  { id: "gr_15", label: "Instagrant Fast Track",             teamId: "t_uk",         type: T.GRANT, amount: 5000,  currency: "USDC", recipients: 30, status: STATUS.ACTIVE,  category: "rapid",       deadline: "2026-12-31", description: "Fast-tracked small grants for proven builders. Apply and get funded in 48 hours." },
];

// ── Bounties ──
export const BOUNTIES = [
  { id: "bo_1",  label: "Build Solana Pay Integration",       type: T.BOUNTY, amount: 2000,  currency: "USDC", category: "dev",     difficulty: "intermediate", status: STATUS.ACTIVE,  deadline: "2026-04-10", description: "Integrate Solana Pay into an existing e-commerce platform.", skills: ["TypeScript", "React", "Solana Pay"] },
  { id: "bo_2",  label: "Anchor Program Audit",               type: T.BOUNTY, amount: 5000,  currency: "USDC", category: "dev",     difficulty: "advanced",     status: STATUS.ACTIVE,  deadline: "2026-04-15", description: "Security audit for an Anchor-based lending protocol.", skills: ["Rust", "Anchor", "Security"] },
  { id: "bo_3",  label: "Superteam Landing Page Redesign",    type: T.BOUNTY, amount: 1500,  currency: "USDC", category: "design",  difficulty: "intermediate", status: STATUS.ACTIVE,  deadline: "2026-04-08", description: "Modern redesign of a regional Superteam landing page.", skills: ["UI/UX", "Figma", "React"] },
  { id: "bo_4",  label: "Write Solana Developer Tutorial",    type: T.BOUNTY, amount: 800,   currency: "USDC", category: "content", difficulty: "beginner",     status: STATUS.ACTIVE,  deadline: "2026-04-20", description: "Create a beginner-friendly tutorial for building on Solana.", skills: ["Content", "Technical Writing"] },
  { id: "bo_5",  label: "Token-2022 Extension Explorer",      type: T.BOUNTY, amount: 3000,  currency: "USDC", category: "dev",     difficulty: "advanced",     status: STATUS.ACTIVE,  deadline: "2026-04-25", description: "Build a UI for exploring Token-2022 extensions and metadata.", skills: ["TypeScript", "React", "Token-2022"] },
  { id: "bo_6",  label: "NFT Collection Generator Tool",      type: T.BOUNTY, amount: 2500,  currency: "USDC", category: "dev",     difficulty: "intermediate", status: STATUS.GROWING, deadline: "2026-05-01", description: "CLI tool for generating NFT collections with trait randomization.", skills: ["Rust", "Metaplex", "CLI"] },
  { id: "bo_7",  label: "Community Onboarding Video Series",  type: T.BOUNTY, amount: 1200,  currency: "USDC", category: "content", difficulty: "beginner",     status: STATUS.ACTIVE,  deadline: "2026-04-30", description: "Create a 5-part video series onboarding new Solana developers.", skills: ["Content", "Video", "Education"] },
  { id: "bo_8",  label: "DeFi Dashboard Analytics",           type: T.BOUNTY, amount: 4000,  currency: "USDC", category: "dev",     difficulty: "advanced",     status: STATUS.ACTIVE,  deadline: "2026-05-10", description: "Build a real-time analytics dashboard for Solana DeFi protocols.", skills: ["TypeScript", "React", "Data"] },
  { id: "bo_9",  label: "Superteam Brand Kit Templates",      type: T.BOUNTY, amount: 1000,  currency: "USDC", category: "design",  difficulty: "beginner",     status: STATUS.ACTIVE,  deadline: "2026-04-12", description: "Create reusable brand kit templates for new Superteam regions.", skills: ["Design", "Figma", "Branding"] },
  { id: "bo_10", label: "Cross-Chain Bridge Monitor",          type: T.BOUNTY, amount: 6000,  currency: "USDC", category: "dev",     difficulty: "advanced",     status: STATUS.NEW,     deadline: "2026-05-20", description: "Real-time monitoring dashboard for Solana bridge transactions.", skills: ["Rust", "TypeScript", "Infrastructure"] },
];

// ── Perks ──
export const PERKS = [
  // Infrastructure & Dev
  { id: "pk_1",  label: "Helius RPC",           type: T.PERK, category: "infrastructure", provider: "Helius",         value: "30% off",           description: "30% off RPC nodes and API access for Solana development.", icon: "⚡", tier: "all" },
  { id: "pk_2",  label: "Ironforge Pro",         type: T.PERK, category: "infrastructure", provider: "Ironforge",      value: "2 months free",     description: "2 months free Pro Tier for Solana RPC infrastructure.", icon: "⚡", tier: "all" },
  { id: "pk_3",  label: "Chainstack Growth",     type: T.PERK, category: "infrastructure", provider: "Chainstack",     value: "3 months free",     description: "3-month free Growth Plan for blockchain infrastructure.", icon: "⚡", tier: "all" },
  { id: "pk_4",  label: "FluxRPC Discount",      type: T.PERK, category: "infrastructure", provider: "FluxRPC",        value: "20% off forever",   description: "Permanent 20% discount on high-performance RPC.", icon: "⚡", tier: "all" },
  // Security & Auditing
  { id: "pk_5",  label: "Hacken Audits",         type: T.PERK, category: "security",       provider: "Hacken",         value: "10% off + free bounty", description: "10% off security audits plus free bug bounty hosting.", icon: "🛡", tier: "builder" },
  { id: "pk_6",  label: "Cantina Security",      type: T.PERK, category: "security",       provider: "Cantina",        value: "15% off + 1yr free",description: "15% off audits plus 1 year free hosting.", icon: "🛡", tier: "builder" },
  { id: "pk_7",  label: "FYEO Audits",           type: T.PERK, category: "security",       provider: "FYEO",           value: "40% off",           description: "40% off comprehensive smart contract security audits.", icon: "🛡", tier: "builder" },
  // Finance & Payments
  { id: "pk_8",  label: "CopperX Card",          type: T.PERK, category: "finance",        provider: "CopperX",        value: "Free card ($100)",  description: "Free physical crypto card with 0% off-ramping fees.", icon: "💳", tier: "all" },
  { id: "pk_9",  label: "KAST Premium",          type: T.PERK, category: "finance",        provider: "KAST",           value: "Free premium card", description: "Free premium card with Apple Pay & Google Pay for crypto.", icon: "💳", tier: "all" },
  // Analytics
  { id: "pk_10", label: "Nansen Pro",            type: T.PERK, category: "analytics",      provider: "Nansen",         value: "1 month free Pro",  description: "1 month free Pro access plus 100K API credits.", icon: "📊", tier: "builder" },
  { id: "pk_11", label: "CoinStats Premium",     type: T.PERK, category: "analytics",      provider: "CoinStats",      value: "3 months free",     description: "3-month free Premium portfolio tracking.", icon: "📊", tier: "all" },
  // Dev Tools
  { id: "pk_12", label: "Privy Auth",            type: T.PERK, category: "dev-tools",      provider: "Privy",          value: "25% off 3 months",  description: "25% off embedded wallet and auth infrastructure.", icon: "🔧", tier: "builder" },
  { id: "pk_13", label: "Civic Verification",    type: T.PERK, category: "dev-tools",      provider: "Civic",          value: "12 months free",    description: "No SaaS fee for 12 months plus 1,000 free verifications.", icon: "🔧", tier: "builder" },
  // Growth & Community
  { id: "pk_14", label: "Bandit Growth Package",  type: T.PERK, category: "growth",         provider: "Bandit Network", value: "$15K package",      description: "$15K growth package for community and user acquisition.", icon: "📈", tier: "project" },
  { id: "pk_15", label: "Holaplex NFT Credits",   type: T.PERK, category: "growth",         provider: "Holaplex",       value: "5,000 NFT credits", description: "5,000 NFT minting credits for community rewards.", icon: "📈", tier: "project" },
  // Legal & Ops
  { id: "pk_16", label: "NeosLegal UAE",          type: T.PERK, category: "legal",          provider: "NeosLegal",      value: "Free assessment ($10K+)", description: "Free UAE regulatory assessment valued at $10K+.", icon: "⚖", tier: "project" },
  { id: "pk_17", label: "OVHcloud Hosting",       type: T.PERK, category: "infrastructure", provider: "OVHcloud",       value: "Up to 40% off",     description: "Up to 40% off monthly cloud hosting and compute.", icon: "☁", tier: "all" },
  // Career & Earning
  { id: "pk_18", label: "Solana Job Priority",    type: T.PERK, category: "career",         provider: "Superteam",      value: "Priority access",   description: "Priority access to Solana ecosystem job placements.", icon: "🎯", tier: "all" },
  { id: "pk_19", label: "Instagrant Fast Track",  type: T.PERK, category: "career",         provider: "Superteam",      value: "Preferential access", description: "Preferential access to Instagrants for proven builders.", icon: "🎯", tier: "builder" },
  { id: "pk_20", label: "Superteam Fast Track",   type: T.PERK, category: "career",         provider: "Superteam",      value: "VC perks + accelerator", description: "VC perks, accelerator feedback, and advisory for projects.", icon: "🚀", tier: "project" },
  // Onboarding & Learning
  { id: "pk_21", label: "Builder Onboarding",     type: T.PERK, category: "onboarding",     provider: "Superteam",      value: "Free program",      description: "Structured onboarding program with mentorship, resources, and community access.", icon: "🎓", tier: "all" },
  { id: "pk_22", label: "Solana Bootcamp Access",  type: T.PERK, category: "learning",       provider: "Superteam",      value: "Free access",       description: "Free access to Solana development bootcamps and workshops.", icon: "📚", tier: "all" },
  { id: "pk_23", label: "Anchor Framework Course", type: T.PERK, category: "learning",       provider: "Superteam",      value: "Free course",       description: "Complete Anchor framework course from basics to advanced patterns.", icon: "📚", tier: "all" },
  { id: "pk_24", label: "Rust for Solana Path",    type: T.PERK, category: "learning",       provider: "Superteam",      value: "Free curriculum",   description: "Curated Rust learning path tailored for Solana development.", icon: "📚", tier: "all" },
  // Networking
  { id: "pk_25", label: "Breakpoint Tickets",     type: T.PERK, category: "networking",     provider: "Solana Foundation", value: "Discounted access", description: "Discounted or free tickets to Solana Breakpoint conference.", icon: "🎪", tier: "all" },
  { id: "pk_26", label: "Regional Meetup Fund",   type: T.PERK, category: "networking",     provider: "Superteam",      value: "Up to $200 USDC",   description: "Microgrants up to $200 USDC for organizing local meetups.", icon: "🤝", tier: "all" },
  { id: "pk_27", label: "Co-working Access",      type: T.PERK, category: "networking",     provider: "w3.hub",         value: "15% off 3 months",  description: "15% off co-working spaces at w3.hub locations worldwide.", icon: "🏢", tier: "all" },
  { id: "pk_28", label: "Sleap Hotel Discount",   type: T.PERK, category: "networking",     provider: "Sleap",          value: "10% off hotels",    description: "10% off hotel bookings for travel to Solana events.", icon: "🏨", tier: "all" },
  // Tech Stack
  { id: "pk_29", label: ".superteam Domain",      type: T.PERK, category: "tech-stack",     provider: "AllDomains",     value: "Free domain",       description: "Free .superteam domain for your project or personal brand.", icon: "🌐", tier: "all" },
  { id: "pk_30", label: "Carbium Dev Platform",   type: T.PERK, category: "tech-stack",     provider: "Carbium",        value: "6 months free + 10% off", description: "6 months free plus 10% lifetime discount on dev platform.", icon: "🔧", tier: "builder" },
];

// ── Skills as nodes ──
export const SKILLS = SKILL_POOL.map((s, i) => ({
  id: `s_${i}`,
  label: s,
  type: T.SKILL,
  builderCount: BUILDERS.filter((b) => b.skills.includes(s)).length,
}));

// ── Aggregate Stats ──
export const STATS = {
  totalTeams: TEAMS.length,
  totalMembers: TEAMS.reduce((s, t) => s + t.members, 0),
  totalBuilders: TEAMS.reduce((s, t) => s + t.builders, 0),
  totalProjects: PROJECTS.length,
  totalEvents: EVENTS.length,
  totalSkills: SKILLS.length,
  totalGrants: GRANTS.length,
  totalBounties: BOUNTIES.length,
  totalPerks: PERKS.length,
};

// ── Build graph nodes + edges ──
export function buildInitialGraph() {
  const nodes = [];
  const edges = [];
  let ni = 0;

  // Teams
  TEAMS.forEach((t) => {
    nodes.push({ ...t, type: T.TEAM, _i: ni++ });
  });

  // Builders
  BUILDERS.forEach((b) => {
    nodes.push({ ...b, _i: ni++ });
    edges.push({ src: b.id, tgt: b.teamId, rel: R.MEMBER_OF });
    b.skills.forEach((sk) => {
      const skillNode = SKILLS.find((s) => s.label === sk);
      if (skillNode) edges.push({ src: b.id, tgt: skillNode.id, rel: R.HAS_SKILL });
    });
  });

  // Projects
  PROJECTS.forEach((p) => {
    nodes.push({ ...p, type: T.PROJECT, _i: ni++ });
    edges.push({ src: p.id, tgt: p.teamId, rel: R.BUILT });
  });

  // Events
  EVENTS.forEach((e) => {
    nodes.push({ ...e, type: T.EVENT, _i: ni++ });
    edges.push({ src: e.id, tgt: e.teamId, rel: R.ATTENDED });
  });

  // Skills
  SKILLS.forEach((s) => {
    nodes.push({ ...s, _i: ni++ });
  });

  // Grants
  GRANTS.forEach((g) => {
    nodes.push({ ...g, _i: ni++ });
    if (g.teamId) edges.push({ src: g.id, tgt: g.teamId, rel: R.FUNDED_BY });
  });

  // Bounties
  BOUNTIES.forEach((b) => {
    nodes.push({ ...b, _i: ni++ });
  });

  return { nodes, edges };
}
