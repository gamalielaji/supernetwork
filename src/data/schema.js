/*
═══════════════════════════════════════════════════════════════════════════════
  SUPERNETWORK — SCHEMA & TYPES
  Entity types, relationships, and visual metadata for the Superteam graph
═══════════════════════════════════════════════════════════════════════════════
*/

// Entity type enum
export const T = {
  TEAM: 0,
  BUILDER: 1,
  PROJECT: 2,
  EVENT: 3,
  SKILL: 4,
  COUNTRY: 5,
  GRANT: 6,
  BOUNTY: 7,
  PERK: 8,
};

// Relationship type enum
export const R = {
  MEMBER_OF: 0,
  BUILT: 1,
  ATTENDED: 2,
  HAS_SKILL: 3,
  COLLABORATES: 4,
  LOCATED_IN: 5,
  FUNDED_BY: 6,
  WON_GRANT: 7,
  COMPLETED_BOUNTY: 8,
  LEADS: 9,
  MENTORS: 10,
  PARTNERS_WITH: 11,
};

// Node statuses
export const STATUS = {
  ACTIVE: "active",
  GROWING: "growing",
  NEW: "new",
  INACTIVE: "inactive",
  ARCHIVED: "archived",
};

// Builder verification states
export const VERIFY = {
  VERIFIED: "verified",
  PENDING: "pending",
  UNVERIFIED: "unverified",
};

// Skill categories
export const SKILL_CATS = [
  "Smart Contracts", "Frontend", "Backend", "Full Stack",
  "Design", "Community", "Marketing", "Content",
  "DeFi", "NFT", "Gaming", "Infrastructure",
];

// Visual metadata per entity type
export const TYPE_META = [
  { key: "team",    label: "Superteam",  icon: "◆", color: "#14F195", glow: "#14F195", zone: [0, 0, 0],       zoneR: 200, size: 2.2 },
  { key: "builder", label: "Builder",    icon: "◉", color: "#9945FF", glow: "#b388ff", zone: [0, 100, 0],     zoneR: 500, size: 0.8 },
  { key: "project", label: "Project",    icon: "▲", color: "#00D1FF", glow: "#80d8ff", zone: [200, -100, 0],  zoneR: 350, size: 1.2 },
  { key: "event",   label: "Event",      icon: "★", color: "#ffd740", glow: "#ffe57f", zone: [-200, -100, 0], zoneR: 300, size: 1.0 },
  { key: "skill",   label: "Skill",      icon: "◎", color: "#ff80ab", glow: "#ff4081", zone: [0, -200, 0],    zoneR: 400, size: 0.6 },
  { key: "country", label: "Country",    icon: "◇", color: "#78909c", glow: "#b0bec5", zone: [0, 0, 200],     zoneR: 250, size: 1.5 },
  { key: "grant",   label: "Grant",      icon: "$", color: "#69f0ae", glow: "#b9f6ca", zone: [100, 200, 0],   zoneR: 200, size: 0.9 },
  { key: "bounty",  label: "Bounty",     icon: "⬡", color: "#ff6d00", glow: "#ff9e40", zone: [-100, 200, 0],  zoneR: 200, size: 0.7 },
  { key: "perk",    label: "Perk",       icon: "♦", color: "#e040fb", glow: "#ea80fc", zone: [200, 200, 0],   zoneR: 200, size: 0.7 },
];

// Visual metadata per relationship type
export const REL_META = [
  { key: "member_of",  label: "Member Of",      color: "#14F195", dash: false, directed: true },
  { key: "built",      label: "Built",          color: "#00D1FF", dash: false, directed: true },
  { key: "attended",   label: "Attended",        color: "#ffd740", dash: true,  directed: true },
  { key: "has_skill",  label: "Has Skill",      color: "#ff80ab", dash: true,  directed: true },
  { key: "collab",     label: "Collaborates",   color: "#9945FF", dash: true,  directed: false },
  { key: "located_in", label: "Located In",     color: "#78909c", dash: false, directed: true },
  { key: "funded_by",  label: "Funded By",      color: "#69f0ae", dash: false, directed: true },
  { key: "won_grant",  label: "Won Grant",      color: "#69f0ae", dash: true,  directed: true },
  { key: "completed",  label: "Completed",      color: "#ff6d00", dash: true,  directed: true },
  { key: "leads",      label: "Leads",          color: "#14F195", dash: false, directed: true },
  { key: "mentors",    label: "Mentors",        color: "#9945FF", dash: true,  directed: true },
  { key: "partners",   label: "Partners With",  color: "#14F195", dash: true,  directed: false },
];
