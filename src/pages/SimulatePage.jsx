import { useState, useCallback, useEffect, useRef } from "react";
import { useGraph } from "../context/GraphContext";
import { useSimBus } from "../context/SimEventBus";
import { T } from "../data/schema";
import { colors, fonts, cardStyle, cardInnerStyle, sectionHeader, badgeStyle, glowBox } from "../styles/theme";

// ── Random data pools ──
const COUNTRY_POOL = [
  { country: "CO", label: "Superteam Colombia", lat: 4.57, lng: -74.29 },
  { country: "EG", label: "Superteam Egypt", lat: 26.82, lng: 30.80 },
  { country: "RO", label: "Superteam Romania", lat: 45.94, lng: 24.96 },
  { country: "CL", label: "Superteam Chile", lat: -35.67, lng: -71.54 },
  { country: "PK", label: "Superteam Pakistan", lat: 30.37, lng: 69.34 },
  { country: "GH", label: "Superteam Ghana", lat: 7.94, lng: -1.02 },
  { country: "BD", label: "Superteam Bangladesh", lat: 23.68, lng: 90.35 },
  { country: "NZ", label: "Superteam New Zealand", lat: -40.90, lng: 174.88 },
  { country: "UA", label: "Superteam Ukraine", lat: 48.38, lng: 31.16 },
  { country: "ZA", label: "Superteam South Africa", lat: -30.56, lng: 22.93 },
];

const BUILDER_NAMES = [
  "Aria", "Ravi", "Mei", "Kwame", "Elena", "Tariq", "Isla", "Dmitri", "Ines", "Jiro",
  "Lina", "Oscar", "Pia", "Rohan", "Thea", "Viktor", "Wren", "Xander", "Yara", "Zain",
];

const SKILL_POOL = ["Rust", "Anchor", "TypeScript", "React", "Solidity", "Move", "Full Stack",
  "Smart Contracts", "DeFi", "NFT", "Gaming", "Infrastructure", "DevOps", "UI/UX"];

const ROLES = ["Smart Contract Engineer", "Full Stack Developer", "Protocol Engineer",
  "Frontend Developer", "Backend Engineer", "Community Lead", "Security Researcher",
  "Data Engineer", "Mobile Developer", "Blockchain Architect"];

const PROJECT_NAMES = [
  "SolPay", "ChainForge", "MintLab", "VaultOS", "TokenBridge", "DexFlow",
  "StakeHouse", "NFTVault", "GovDAO", "LiquidPool", "OracleNet", "SwapEngine",
  "AnchorKit", "RustSDK", "SolAuth", "BridgeX", "YieldMax", "MetaGuild",
  "DataNode", "IndexPro", "GameFi Studio", "ArtChain", "SolSocial", "PayStream",
];

const PROJECT_DESCS = [
  "Decentralized payment infrastructure for Solana merchants and users.",
  "Open-source developer toolkit for building on-chain applications faster.",
  "Automated market maker with concentrated liquidity on Solana.",
  "Cross-chain bridge enabling seamless asset transfers to Solana.",
  "NFT marketplace with AI-powered curation and discovery features.",
  "On-chain governance framework for DAOs with delegation support.",
  "Yield optimization protocol auto-compounding across Solana DeFi.",
  "Real-time blockchain analytics and monitoring dashboard.",
  "Gaming SDK for building multiplayer games on Solana.",
  "Identity verification layer for Solana ecosystem builders.",
  "Liquid staking protocol offering tokenized stake positions.",
  "Social graph protocol connecting builders across Superteams.",
];

const PROJECT_TAGS_POOL = [
  ["DeFi", "Payments"], ["SDK", "Developer Tools"], ["AMM", "DeFi", "Liquidity"],
  ["Bridge", "Cross-chain"], ["NFT", "Marketplace", "AI"], ["DAO", "Governance"],
  ["Yield", "DeFi", "Auto-compound"], ["Analytics", "Data"], ["Gaming", "SDK", "Multiplayer"],
  ["Identity", "DID"], ["Staking", "Liquid"], ["Social", "Graph"],
];

const EVENT_TYPES = ["hackathon", "meetup", "workshop", "conference", "sprint", "bootcamp", "social", "launch"];

const EVENT_NAMES = [
  "Solana Hacker House", "Builder Night", "DeFi Deep Dive Workshop",
  "Superteam Summit", "Anchor Bootcamp", "NFT Art Exhibition",
  "Web3 Gaming Jam", "Protocol Sprint", "Community Launch Party",
  "Security Audit Workshop", "Tokenomics Masterclass", "Cross-Chain Conf",
];

// ── Scenario definitions with real entity generation ──
const SCENARIOS = [
  {
    id: "s_new_team", label: "New Country Joins", quality: "good", icon: "🌍",
    desc: "A new Superteam chapter launches in a previously unrepresented country.",
    generate: (state) => {
      const used = new Set(state.teams.map((t) => t.country));
      const available = COUNTRY_POOL.filter((c) => !used.has(c.country));
      const pick = available.length > 0 ? available[Math.floor(Math.random() * available.length)] : COUNTRY_POOL[Math.floor(Math.random() * COUNTRY_POOL.length)];
      const members = 15 + Math.floor(Math.random() * 30);
      const builders = 3 + Math.floor(Math.random() * 8);
      const team = {
        id: `t_sim_${Date.now()}`, label: pick.label, country: pick.country,
        lat: pick.lat, lng: pick.lng, members, builders,
        rank: state.teams.length + 1, status: "new",
        founded: new Date().toISOString().slice(0, 7), type: T.TEAM,
      };
      return { actions: [{ type: "ADD_TEAM", payload: team }], summary: `${pick.label} launched with ${members} members and ${builders} builders` };
    },
  },
  {
    id: "s_new_builders", label: "Builder Recruitment", quality: "good", icon: "👷",
    desc: "New developers join existing Superteams after a hackathon or campaign.",
    generate: (state) => {
      const count = 2 + Math.floor(Math.random() * 4);
      const actions = [];
      const names = [];
      for (let i = 0; i < count; i++) {
        const team = state.teams[Math.floor(Math.random() * state.teams.length)];
        const name = BUILDER_NAMES[Math.floor(Math.random() * BUILDER_NAMES.length)];
        const builder = {
          id: `b_sim_${Date.now()}_${i}`, label: `${name} #${team.country}`,
          teamId: team.id, type: T.BUILDER,
          skills: [SKILL_POOL[Math.floor(Math.random() * SKILL_POOL.length)], SKILL_POOL[Math.floor(Math.random() * SKILL_POOL.length)]],
          verified: "pending", xHandle: `@${name.toLowerCase()}_new`,
          joinedAt: new Date().toISOString().slice(0, 10),
          role: ROLES[Math.floor(Math.random() * ROLES.length)],
          industry: ["DeFi & Finance", "Gaming & Metaverse", "Infrastructure", "Developer Tools"][Math.floor(Math.random() * 4)],
          bio: "New builder joining the Solana ecosystem.",
          experience: 1 + Math.floor(Math.random() * 3),
          contributions: Math.floor(Math.random() * 50),
          reputation: 60 + Math.floor(Math.random() * 15),
          endorsements: Math.floor(Math.random() * 5),
          agents: [],
        };
        actions.push({ type: "ADD_BUILDER", payload: builder });
        names.push(`${name} → ${team.label.replace("Superteam ", "")}`);
      }
      return { actions, summary: `${count} builders joined: ${names.join(", ")}` };
    },
  },
  {
    id: "s_new_project", label: "Project Shipped", quality: "good", icon: "🚀",
    desc: "A team ships a new project to the Solana ecosystem.",
    generate: (state) => {
      const team = state.teams[Math.floor(Math.random() * state.teams.length)];
      const nameIdx = Math.floor(Math.random() * PROJECT_NAMES.length);
      const project = {
        id: `p_sim_${Date.now()}`, label: PROJECT_NAMES[nameIdx], teamId: team.id,
        description: PROJECT_DESCS[nameIdx % PROJECT_DESCS.length],
        tags: PROJECT_TAGS_POOL[nameIdx % PROJECT_TAGS_POOL.length],
        status: "active", type: T.PROJECT,
        links: {}, likes: Math.floor(Math.random() * 20), grants: [],
      };
      return { actions: [{ type: "ADD_PROJECT", payload: project }], summary: `${project.label} shipped by ${team.label}` };
    },
  },
  {
    id: "s_new_event", label: "Event Announced", quality: "good", icon: "📅",
    desc: "A Superteam announces a new community event.",
    generate: (state) => {
      const team = state.teams[Math.floor(Math.random() * state.teams.length)];
      const evtName = EVENT_NAMES[Math.floor(Math.random() * EVENT_NAMES.length)];
      const evtType = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)];
      const daysAhead = 3 + Math.floor(Math.random() * 30);
      const date = new Date(Date.now() + daysAhead * 86400000).toISOString().slice(0, 10);
      const event = {
        id: `e_sim_${Date.now()}`, label: `${evtName} ${team.country}`, teamId: team.id,
        date, time: `${9 + Math.floor(Math.random() * 10)}:00`,
        location: `${team.label.replace("Superteam ", "")}, ${team.country}`,
        type: evtType,
      };
      return { actions: [{ type: "ADD_EVENT", payload: event }], summary: `${event.label} on ${date} (${evtType})` };
    },
  },
  {
    id: "s_member_surge", label: "Member Surge", quality: "good", icon: "📈",
    desc: "Viral campaign drives a surge of new members to multiple teams.",
    generate: (state) => {
      const count = 3 + Math.floor(Math.random() * 5);
      const actions = [];
      const details = [];
      const shuffled = [...state.teams].sort(() => Math.random() - 0.5).slice(0, count);
      shuffled.forEach((team) => {
        const newMembers = 10 + Math.floor(Math.random() * 40);
        actions.push({ type: "ADD_MEMBERS_TO_TEAM", payload: { teamId: team.id, count: newMembers } });
        details.push(`${team.label.replace("Superteam ", "")}: +${newMembers}`);
      });
      return { actions, summary: `Member surge across ${count} teams — ${details.join(", ")}` };
    },
  },
  {
    id: "s_hackathon", label: "Hackathon Boom", quality: "good", icon: "⚡",
    desc: "Major hackathon produces multiple new projects and attracts new builders.",
    generate: (state) => {
      const actions = [];
      const numProjects = 2 + Math.floor(Math.random() * 3);
      const numBuilders = 3 + Math.floor(Math.random() * 5);
      const projNames = [];

      for (let i = 0; i < numProjects; i++) {
        const team = state.teams[Math.floor(Math.random() * state.teams.length)];
        const nameIdx = Math.floor(Math.random() * PROJECT_NAMES.length);
        actions.push({
          type: "ADD_PROJECT", payload: {
            id: `p_hack_${Date.now()}_${i}`, label: `${PROJECT_NAMES[nameIdx]}`, teamId: team.id,
            description: PROJECT_DESCS[nameIdx % PROJECT_DESCS.length],
            tags: [...PROJECT_TAGS_POOL[nameIdx % PROJECT_TAGS_POOL.length], "Hackathon"],
            status: "active", type: T.PROJECT, links: {}, likes: 0, grants: ["Hackathon Prize"],
          },
        });
        projNames.push(PROJECT_NAMES[nameIdx]);
      }

      for (let i = 0; i < numBuilders; i++) {
        const team = state.teams[Math.floor(Math.random() * state.teams.length)];
        const name = BUILDER_NAMES[Math.floor(Math.random() * BUILDER_NAMES.length)];
        actions.push({
          type: "ADD_BUILDER", payload: {
            id: `b_hack_${Date.now()}_${i}`, label: `${name} #${team.country}`,
            teamId: team.id, type: T.BUILDER,
            skills: [SKILL_POOL[Math.floor(Math.random() * SKILL_POOL.length)]],
            verified: "pending", xHandle: `@${name.toLowerCase()}_hack`,
            joinedAt: new Date().toISOString().slice(0, 10),
            role: ROLES[Math.floor(Math.random() * ROLES.length)],
            experience: 1, contributions: 0, reputation: 65, endorsements: 0, agents: [],
          },
        });
      }

      return { actions, summary: `Hackathon: ${numProjects} projects (${projNames.join(", ")}) + ${numBuilders} new builders` };
    },
  },
  {
    id: "s_grant_round", label: "Grant Round", quality: "good", icon: "💰",
    desc: "Solana Foundation awards grants, boosting multiple projects and teams.",
    generate: (state) => {
      const actions = [];
      const count = 2 + Math.floor(Math.random() * 3);
      const details = [];
      for (let i = 0; i < count; i++) {
        const team = state.teams[Math.floor(Math.random() * state.teams.length)];
        const nameIdx = Math.floor(Math.random() * PROJECT_NAMES.length);
        actions.push({
          type: "ADD_PROJECT", payload: {
            id: `p_grant_${Date.now()}_${i}`, label: PROJECT_NAMES[nameIdx], teamId: team.id,
            description: PROJECT_DESCS[nameIdx % PROJECT_DESCS.length],
            tags: PROJECT_TAGS_POOL[nameIdx % PROJECT_TAGS_POOL.length],
            status: "active", type: T.PROJECT, links: {}, likes: 0,
            grants: [`Solana Foundation Grant S${6 + Math.floor(Math.random() * 3)}`],
          },
        });
        details.push(`${PROJECT_NAMES[nameIdx]} (${team.label.replace("Superteam ", "")})`);
      }
      return { actions, summary: `Grant round: ${count} projects funded — ${details.join(", ")}` };
    },
  },
  {
    id: "s_conference", label: "Conference Season", quality: "good", icon: "🎤",
    desc: "Major conferences generate events and attract new members.",
    generate: (state) => {
      const actions = [];
      const numEvents = 2 + Math.floor(Math.random() * 4);
      const details = [];
      for (let i = 0; i < numEvents; i++) {
        const team = state.teams[Math.floor(Math.random() * state.teams.length)];
        const evtName = EVENT_NAMES[Math.floor(Math.random() * EVENT_NAMES.length)];
        const daysAhead = 5 + Math.floor(Math.random() * 45);
        const date = new Date(Date.now() + daysAhead * 86400000).toISOString().slice(0, 10);
        actions.push({
          type: "ADD_EVENT", payload: {
            id: `e_conf_${Date.now()}_${i}`, label: `${evtName} ${team.country}`, teamId: team.id,
            date, time: `${9 + Math.floor(Math.random() * 8)}:00`,
            location: team.label.replace("Superteam ", ""), type: "conference",
          },
        });
        details.push(`${evtName} (${team.country})`);
      }
      // Also add members
      const surgeTeam = state.teams[Math.floor(Math.random() * state.teams.length)];
      const newMembers = 20 + Math.floor(Math.random() * 50);
      actions.push({ type: "ADD_MEMBERS_TO_TEAM", payload: { teamId: surgeTeam.id, count: newMembers } });

      return { actions, summary: `Conference season: ${numEvents} events + ${newMembers} new members to ${surgeTeam.label.replace("Superteam ", "")}` };
    },
  },
  {
    id: "s_builder_exodus", label: "Builder Exodus", quality: "bad", icon: "📉",
    desc: "Market downturn causes builders to go inactive.",
    generate: () => ({ actions: [], summary: "Market downturn — some builders went inactive (no permanent data loss in sim)" }),
  },
  {
    id: "s_infra_fail", label: "Infrastructure Failure", quality: "bad", icon: "🔥",
    desc: "Critical infrastructure goes down, affecting projects.",
    generate: () => ({ actions: [], summary: "Infrastructure failure event logged — projects temporarily affected" }),
  },
  {
    id: "s_regulatory", label: "Regulatory Pressure", quality: "bad", icon: "⚖",
    desc: "New regulations force teams to restructure operations.",
    generate: () => ({ actions: [], summary: "Regulatory pressure event logged — teams adapting to new rules" }),
  },
  {
    id: "s_community_split", label: "Community Split", quality: "bad", icon: "💔",
    desc: "Governance disagreement causes a team to fork.",
    generate: () => ({ actions: [], summary: "Community split event logged — governance tensions recorded" }),
  },
  {
    id: "s_education", label: "Education Initiative", quality: "medium", icon: "🎓",
    desc: "University partnership brings student builders.",
    generate: (state) => {
      const actions = [];
      const team = state.teams[Math.floor(Math.random() * state.teams.length)];
      const count = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        const name = BUILDER_NAMES[Math.floor(Math.random() * BUILDER_NAMES.length)];
        actions.push({
          type: "ADD_BUILDER", payload: {
            id: `b_edu_${Date.now()}_${i}`, label: `${name} #${team.country}`,
            teamId: team.id, type: T.BUILDER,
            skills: [SKILL_POOL[Math.floor(Math.random() * SKILL_POOL.length)]],
            verified: "pending", xHandle: `@${name.toLowerCase()}_student`,
            joinedAt: new Date().toISOString().slice(0, 10),
            role: "Student Builder", experience: 0, contributions: 0,
            reputation: 50, endorsements: 0, agents: [],
          },
        });
      }
      actions.push({ type: "ADD_MEMBERS_TO_TEAM", payload: { teamId: team.id, count: 15 + Math.floor(Math.random() * 20) } });
      return { actions, summary: `Education initiative: ${count} student builders joined ${team.label}` };
    },
  },
  {
    id: "s_team_merger", label: "Team Merger", quality: "medium", icon: "🤝",
    desc: "Two smaller teams merge resources for a stronger chapter.",
    generate: (state) => {
      const team = state.teams[Math.floor(Math.random() * state.teams.length)];
      const boost = 15 + Math.floor(Math.random() * 25);
      return {
        actions: [{ type: "ADD_MEMBERS_TO_TEAM", payload: { teamId: team.id, count: boost } }],
        summary: `Team merger boosted ${team.label} by +${boost} members`,
      };
    },
  },
  {
    id: "s_crossteam", label: "Cross-Team Collab", quality: "good", icon: "🔗",
    desc: "Multiple teams collaborate on a shared protocol.",
    generate: (state) => {
      const actions = [];
      const nameIdx = Math.floor(Math.random() * PROJECT_NAMES.length);
      const team = state.teams[Math.floor(Math.random() * state.teams.length)];
      actions.push({
        type: "ADD_PROJECT", payload: {
          id: `p_collab_${Date.now()}`, label: `${PROJECT_NAMES[nameIdx]} (Collab)`, teamId: team.id,
          description: "Cross-team collaborative protocol built by multiple Superteams.",
          tags: ["Collaboration", "Protocol", "Multi-team"],
          status: "active", type: T.PROJECT, links: {}, likes: 0, grants: [],
        },
      });
      const evtTeam = state.teams[Math.floor(Math.random() * state.teams.length)];
      actions.push({
        type: "ADD_EVENT", payload: {
          id: `e_collab_${Date.now()}`, label: `Cross-Team Sprint ${evtTeam.country}`, teamId: evtTeam.id,
          date: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
          time: "10:00", location: evtTeam.label.replace("Superteam ", ""), type: "sprint",
        },
      });
      return { actions, summary: `Cross-team collab: ${PROJECT_NAMES[nameIdx]} project + sprint event` };
    },
  },
];

const QUALITY_COLORS = { good: colors.accent, medium: colors.warning, bad: colors.danger };

const SPEED_PRESETS = [
  { label: "Slow", ms: 4000 },
  { label: "Normal", ms: 2000 },
  { label: "Fast", ms: 800 },
  { label: "Blitz", ms: 300 },
];

const AGENTS = [
  { id: "balanced", label: "Balanced Agent", icon: "◎", desc: "Picks scenarios randomly — mix of good, bad, medium", color: colors.accent, weights: { good: 1, medium: 1, bad: 1 } },
  { id: "optimist", label: "Growth Agent", icon: "▲", desc: "Focuses on growth — new teams, builders, projects", color: "#69f0ae", weights: { good: 3, medium: 1, bad: 0.2 } },
  { id: "stress", label: "Stress Test Agent", icon: "⚠", desc: "Maximizes bad events — tests resilience", color: colors.danger, weights: { good: 0.2, medium: 0.5, bad: 3 } },
  { id: "realistic", label: "Realistic Agent", icon: "◆", desc: "Real-world distribution — mostly growth, some setbacks", color: colors.purple, weights: { good: 2, medium: 1.5, bad: 0.8 } },
];

function weightedRandomScenario(agent) {
  const weighted = SCENARIOS.map((s) => ({ scenario: s, weight: agent.weights[s.quality] || 1 }));
  const total = weighted.reduce((sum, w) => sum + w.weight, 0);
  let rand = Math.random() * total;
  for (const w of weighted) { rand -= w.weight; if (rand <= 0) return w.scenario; }
  return SCENARIOS[0];
}

export default function SimulatePage() {
  const graph = useGraph();
  const { dispatch } = graph;
  const { emit } = useSimBus();
  const [log, setLog] = useState([]);
  const [running, setRunning] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState(null);

  const [autoRunning, setAutoRunning] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(AGENTS[0]);
  const [speed, setSpeed] = useState(SPEED_PRESETS[1]);
  const [autoCount, setAutoCount] = useState(0);
  const [autoStats, setAutoStats] = useState({ good: 0, medium: 0, bad: 0 });
  const [entityStats, setEntityStats] = useState({ teams: 0, builders: 0, projects: 0, events: 0, members: 0 });
  const autoRef = useRef(null);
  const graphRef = useRef(graph);
  graphRef.current = graph;

  const runScenario = useCallback((scenario) => {
    setRunning(true);
    setSelectedScenario(scenario);

    const result = scenario.generate(graphRef.current);
    result.actions.forEach((a) => dispatch(a));

    // Track entity stats
    setEntityStats((prev) => {
      const next = { ...prev };
      result.actions.forEach((a) => {
        if (a.type === "ADD_TEAM") next.teams++;
        if (a.type === "ADD_BUILDER") next.builders++;
        if (a.type === "ADD_PROJECT") next.projects++;
        if (a.type === "ADD_EVENT") next.events++;
        if (a.type === "ADD_MEMBERS_TO_TEAM") next.members += a.payload.count;
      });
      return next;
    });

    emit({ type: "SCENARIO_RUN", payload: scenario });

    const entry = {
      id: `${Date.now()}_${Math.random()}`,
      time: new Date().toLocaleTimeString(),
      scenario: scenario.label,
      icon: scenario.icon,
      quality: scenario.quality,
      summary: result.summary,
      actionsCount: result.actions.length,
    };
    setLog((prev) => [entry, ...prev].slice(0, 100));

    setTimeout(() => setRunning(false), Math.min(speed.ms * 0.6, 1200));
  }, [dispatch, emit, speed]);

  useEffect(() => {
    if (!autoRunning) { if (autoRef.current) clearInterval(autoRef.current); return; }
    autoRef.current = setInterval(() => {
      const scenario = weightedRandomScenario(selectedAgent);
      runScenario(scenario);
      setAutoCount((c) => c + 1);
      setAutoStats((prev) => ({ ...prev, [scenario.quality]: (prev[scenario.quality] || 0) + 1 }));
    }, speed.ms);
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, [autoRunning, selectedAgent, speed, runScenario]);

  const startAutoSim = () => { setAutoCount(0); setAutoStats({ good: 0, medium: 0, bad: 0 }); setEntityStats({ teams: 0, builders: 0, projects: 0, events: 0, members: 0 }); setAutoRunning(true); };
  const stopAutoSim = () => setAutoRunning(false);

  const goodCount = SCENARIOS.filter((s) => s.quality === "good").length;
  const badCount = SCENARIOS.filter((s) => s.quality === "bad").length;
  const medCount = SCENARIOS.filter((s) => s.quality === "medium").length;

  return (
    <div style={{ padding: "24px 32px", maxWidth: 1400, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: colors.text.primary, fontFamily: fonts.mono }}>⚡ Ecosystem Simulator</div>
          <div style={{ fontSize: 11, color: colors.text.muted }}>
            Real entity generation — teams, builders, projects & events are added to the live graph
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span style={badgeStyle(colors.accent)}>Good: {goodCount}</span>
          <span style={badgeStyle(colors.warning)}>Medium: {medCount}</span>
          <span style={badgeStyle(colors.danger)}>Bad: {badCount}</span>
        </div>
      </div>

      {/* Live Network Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 20 }}>
        {[
          ["Teams", graph.stats.totalTeams, colors.accent, "◆"],
          ["Members", graph.stats.totalMembers, colors.accent, "◉"],
          ["Builders", graph.stats.totalBuilders, colors.purple, "▲"],
          ["Projects", graph.stats.totalProjects, "#00D1FF", "★"],
          ["Events", graph.stats.totalEvents, colors.warning, "⬡"],
        ].map(([label, val, color, icon]) => (
          <div key={label} style={{ ...cardStyle, textAlign: "center", ...glowBox(color) }}>
            <div style={{ fontSize: 10, color: colors.text.muted, marginBottom: 4, fontFamily: fonts.mono }}>{icon} {label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color, fontFamily: fonts.mono }}>{val.toLocaleString()}</div>
            {entityStats[label.toLowerCase()] > 0 && (
              <div style={{ fontSize: 9, color, fontFamily: fonts.mono, marginTop: 2 }}>+{entityStats[label.toLowerCase()]} this session</div>
            )}
          </div>
        ))}
      </div>

      {/* Agent Panel */}
      <div style={{
        ...cardStyle, marginBottom: 20, padding: 20,
        ...glowBox(autoRunning ? selectedAgent.color : colors.border),
        borderColor: autoRunning ? selectedAgent.color + "50" : colors.border,
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{
              fontSize: 20, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: "50%", background: `${selectedAgent.color}15`,
              ...(autoRunning ? { animation: "pulseGlow 1.5s ease-in-out infinite" } : {}),
            }}>{selectedAgent.icon}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: colors.text.primary, fontFamily: fonts.mono }}>Simulation Agent</div>
              <div style={{ fontSize: 10, color: colors.text.muted }}>
                {autoRunning ? `Running · ${autoCount} scenarios · ${speed.label} speed` : "Select agent & speed, then hit Auto Simulate"}
              </div>
            </div>
          </div>
          <button onClick={autoRunning ? stopAutoSim : startAutoSim} style={{
            padding: "10px 24px", fontSize: 13, fontFamily: fonts.mono, fontWeight: 700,
            borderRadius: 8, cursor: "pointer", transition: "all 0.2s",
            borderWidth: 1, borderStyle: "solid",
            borderColor: autoRunning ? colors.danger : colors.accent,
            background: autoRunning ? `${colors.danger}20` : `${colors.accent}20`,
            color: autoRunning ? colors.danger : colors.accent,
          }}>
            {autoRunning ? "■ Stop Agent" : "▶ Auto Simulate"}
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <div style={{ ...sectionHeader, marginBottom: 8 }}>Agent Personality</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              {AGENTS.map((agent) => (
                <div key={agent.id} onClick={() => !autoRunning && setSelectedAgent(agent)} style={{
                  ...cardInnerStyle, cursor: autoRunning ? "not-allowed" : "pointer", transition: "all 0.2s",
                  borderColor: selectedAgent.id === agent.id ? agent.color + "60" : undefined,
                  opacity: autoRunning && selectedAgent.id !== agent.id ? 0.4 : 1,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <span style={{ fontSize: 14, color: agent.color }}>{agent.icon}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: selectedAgent.id === agent.id ? agent.color : colors.text.primary }}>{agent.label}</span>
                  </div>
                  <div style={{ fontSize: 9, color: colors.text.dim, lineHeight: 1.4 }}>{agent.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ ...sectionHeader, marginBottom: 8 }}>Speed</div>
            <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
              {SPEED_PRESETS.map((sp) => (
                <button key={sp.label} onClick={() => !autoRunning && setSpeed(sp)} style={{
                  flex: 1, padding: "6px 10px", fontSize: 10, fontFamily: fonts.mono, fontWeight: 600,
                  borderRadius: 6, cursor: autoRunning ? "not-allowed" : "pointer",
                  borderWidth: 1, borderStyle: "solid",
                  borderColor: speed.label === sp.label ? colors.accent : colors.border,
                  background: speed.label === sp.label ? `${colors.accent}15` : "transparent",
                  color: speed.label === sp.label ? colors.accent : colors.text.muted,
                  opacity: autoRunning && speed.label !== sp.label ? 0.4 : 1,
                }}>{sp.label}</button>
              ))}
            </div>
            {(autoRunning || autoCount > 0) && (
              <>
                <div style={{ ...sectionHeader, marginBottom: 8 }}>Session Stats</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 6 }}>
                  {[["Total", autoCount, colors.text.primary], ["Good", autoStats.good, colors.accent], ["Med", autoStats.medium, colors.warning], ["Bad", autoStats.bad, colors.danger]].map(([l, v, c]) => (
                    <div key={l} style={{ ...cardInnerStyle, textAlign: "center" }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: c, fontFamily: fonts.mono }}>{v}</div>
                      <div style={{ fontSize: 8, color: colors.text.dim, textTransform: "uppercase" }}>{l}</div>
                    </div>
                  ))}
                </div>
                {autoCount > 0 && (
                  <div style={{ marginTop: 8, height: 6, background: colors.cardInner, borderRadius: 3, overflow: "hidden", display: "flex" }}>
                    <div style={{ width: `${(autoStats.good / autoCount) * 100}%`, height: "100%", background: colors.accent, transition: "width 0.3s" }} />
                    <div style={{ width: `${(autoStats.medium / autoCount) * 100}%`, height: "100%", background: colors.warning, transition: "width 0.3s" }} />
                    <div style={{ width: `${(autoStats.bad / autoCount) * 100}%`, height: "100%", background: colors.danger, transition: "width 0.3s" }} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main: Scenario cards + Log */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, alignContent: "start" }}>
          {SCENARIOS.map((s) => (
            <div key={s.id} onClick={() => !running && !autoRunning && runScenario(s)} style={{
              ...cardStyle, cursor: running || autoRunning ? "not-allowed" : "pointer", transition: "all 0.2s",
              borderColor: selectedScenario?.id === s.id ? QUALITY_COLORS[s.quality] + "60" : colors.border,
              ...(selectedScenario?.id === s.id ? glowBox(QUALITY_COLORS[s.quality]) : {}),
              opacity: autoRunning ? 0.6 : 1,
            }}
              onMouseEnter={(e) => { if (!running && !autoRunning) e.currentTarget.style.borderColor = QUALITY_COLORS[s.quality] + "40"; }}
              onMouseLeave={(e) => { if (selectedScenario?.id !== s.id) e.currentTarget.style.borderColor = colors.border; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 16 }}>{s.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: colors.text.primary, flex: 1 }}>{s.label}</span>
                <span style={badgeStyle(QUALITY_COLORS[s.quality])}>{s.quality}</span>
              </div>
              <div style={{ fontSize: 11, color: colors.text.secondary, lineHeight: 1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Log panel */}
        <div style={{ ...cardStyle, position: "sticky", top: 80, maxHeight: "calc(100vh - 140px)", overflowY: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={sectionHeader}>Simulation Log ({log.length})</div>
            {log.length > 0 && (
              <button onClick={() => { setLog([]); setAutoCount(0); setAutoStats({ good: 0, medium: 0, bad: 0 }); setEntityStats({ teams: 0, builders: 0, projects: 0, events: 0, members: 0 }); }}
                style={{
                  padding: "2px 8px", fontSize: 9, fontFamily: fonts.mono, borderRadius: 3, cursor: "pointer",
                  borderWidth: 1, borderStyle: "solid", borderColor: colors.border,
                  background: "transparent", color: colors.text.dim,
                }}>Clear</button>
            )}
          </div>
          {log.length === 0 ? (
            <div style={{ fontSize: 11, color: colors.text.dim, textAlign: "center", padding: 20, lineHeight: 1.8 }}>
              Click a scenario to run manually<br />or use <span style={{ color: colors.accent }}>Auto Simulate</span> above
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {log.map((entry, i) => (
                <div key={entry.id} style={{ ...cardInnerStyle, animation: i === 0 ? "fadeIn 0.3s ease-out" : undefined }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <span style={{ fontSize: 14 }}>{entry.icon}</span>
                    <span style={{ fontSize: 9, color: colors.text.dim, fontFamily: fonts.mono }}>{entry.time}</span>
                    <span style={badgeStyle(QUALITY_COLORS[entry.quality])}>{entry.quality}</span>
                    {entry.actionsCount > 0 && (
                      <span style={{ fontSize: 8, color: colors.accent, fontFamily: fonts.mono, marginLeft: "auto" }}>
                        {entry.actionsCount} actions
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: colors.text.primary }}>{entry.scenario}</div>
                  <div style={{ fontSize: 9, color: colors.text.muted, marginTop: 2, lineHeight: 1.4 }}>{entry.summary}</div>
                </div>
              ))}
            </div>
          )}
          {running && (
            <div style={{
              display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", marginTop: 8,
              background: `${colors.accent}10`, borderRadius: 6,
              borderWidth: 1, borderStyle: "solid", borderColor: `${colors.accent}30`,
            }}>
              <span style={{ animation: "spin 1s linear infinite", display: "inline-block", color: colors.accent }}>◆</span>
              <span style={{ fontSize: 10, color: colors.accent }}>Executing scenario...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
