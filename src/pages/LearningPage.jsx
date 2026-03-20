import { useState, useMemo } from "react";
import { useGraph } from "../context/GraphContext";
import { colors, fonts, cardStyle, badgeStyle, sectionHeader, glowText, glowBox, inputStyle, buttonPrimary, buttonSecondary, cardInnerStyle } from "../styles/theme";

const PAGE = { padding: "24px 32px", maxWidth: 1400, margin: "0 auto", fontFamily: fonts.ui };

const TRACKS = [
  {
    id: "tr_solana_101",
    title: "Solana 101",
    level: "beginner",
    duration: "2 weeks",
    icon: "◆",
    color: "#14F195",
    description: "Foundation course covering Solana architecture, accounts model, programs, and basic transaction flow.",
    modules: [
      { title: "What is Solana?", type: "video", duration: "15 min", status: "available" },
      { title: "Accounts & Programs Model", type: "article", duration: "20 min", status: "available" },
      { title: "Transaction Lifecycle", type: "interactive", duration: "30 min", status: "available" },
      { title: "Setting Up Dev Environment", type: "lab", duration: "45 min", status: "available" },
      { title: "Your First Transaction", type: "lab", duration: "30 min", status: "available" },
      { title: "Quiz: Solana Fundamentals", type: "quiz", duration: "15 min", status: "available" },
    ],
    skills: ["Solana Basics"],
    prerequisites: [],
    certification: "Solana Fundamentals Certificate",
  },
  {
    id: "tr_rust_solana",
    title: "Rust for Solana",
    level: "beginner",
    duration: "4 weeks",
    icon: "⚙",
    color: "#ff6d00",
    description: "Learn Rust programming tailored for Solana smart contract development — ownership, borrows, traits, and serialization.",
    modules: [
      { title: "Rust Ownership & Borrowing", type: "video", duration: "25 min", status: "available" },
      { title: "Structs, Enums & Pattern Matching", type: "article", duration: "20 min", status: "available" },
      { title: "Error Handling in Rust", type: "interactive", duration: "30 min", status: "available" },
      { title: "Serialization with Borsh", type: "lab", duration: "40 min", status: "available" },
      { title: "Build a Token Counter Program", type: "project", duration: "2 hrs", status: "available" },
      { title: "Rust for Solana Assessment", type: "quiz", duration: "20 min", status: "available" },
    ],
    skills: ["Rust"],
    prerequisites: [],
    certification: "Rust Professional",
  },
  {
    id: "tr_anchor",
    title: "Anchor Framework",
    level: "intermediate",
    duration: "3 weeks",
    icon: "⚓",
    color: "#9945FF",
    description: "Master the Anchor framework for building Solana programs — IDL, accounts, instructions, and testing.",
    modules: [
      { title: "Anchor Architecture", type: "video", duration: "20 min", status: "available" },
      { title: "Account Constraints & Validation", type: "article", duration: "25 min", status: "available" },
      { title: "Building a CRUD Program", type: "lab", duration: "1 hr", status: "available" },
      { title: "Cross-Program Invocations (CPI)", type: "lab", duration: "45 min", status: "available" },
      { title: "Testing with Bankrun", type: "interactive", duration: "30 min", status: "available" },
      { title: "Deploy to Devnet", type: "lab", duration: "20 min", status: "available" },
      { title: "Build a Voting dApp", type: "project", duration: "4 hrs", status: "available" },
    ],
    skills: ["Anchor", "Smart Contracts"],
    prerequisites: ["tr_rust_solana"],
    certification: "Anchor Framework Expert",
  },
  {
    id: "tr_defi",
    title: "DeFi on Solana",
    level: "advanced",
    duration: "4 weeks",
    icon: "💎",
    color: "#00D1FF",
    description: "Deep dive into DeFi primitives — AMMs, lending protocols, oracles, and composable finance on Solana.",
    modules: [
      { title: "DeFi Architecture Patterns", type: "video", duration: "30 min", status: "available" },
      { title: "Building an AMM", type: "lab", duration: "2 hrs", status: "available" },
      { title: "Oracle Integration (Pyth/Switchboard)", type: "lab", duration: "1 hr", status: "available" },
      { title: "Lending Protocol Design", type: "article", duration: "35 min", status: "available" },
      { title: "Flash Loans & Composability", type: "interactive", duration: "45 min", status: "available" },
      { title: "Security Audit Checklist", type: "article", duration: "20 min", status: "available" },
      { title: "Build a Yield Vault", type: "project", duration: "6 hrs", status: "available" },
    ],
    skills: ["DeFi", "Smart Contracts"],
    prerequisites: ["tr_anchor"],
    certification: "Solana DeFi Developer",
  },
  {
    id: "tr_frontend",
    title: "Full Stack Solana dApps",
    level: "intermediate",
    duration: "3 weeks",
    icon: "▲",
    color: "#ffd740",
    description: "Build complete dApps — wallet adapters, transaction building, state management, and production deployment.",
    modules: [
      { title: "Wallet Adapter Setup", type: "lab", duration: "30 min", status: "available" },
      { title: "Building Transactions with web3.js", type: "lab", duration: "45 min", status: "available" },
      { title: "Reading On-Chain State", type: "interactive", duration: "30 min", status: "available" },
      { title: "Real-Time Subscriptions", type: "lab", duration: "40 min", status: "available" },
      { title: "Production Deployment", type: "article", duration: "20 min", status: "available" },
      { title: "Build an NFT Minting dApp", type: "project", duration: "4 hrs", status: "available" },
    ],
    skills: ["React", "TypeScript", "Full Stack"],
    prerequisites: ["tr_solana_101"],
    certification: "Full Stack Solana Developer",
  },
  {
    id: "tr_token22",
    title: "Token-2022 Extensions",
    level: "advanced",
    duration: "2 weeks",
    icon: "✦",
    color: "#e040fb",
    description: "Master Token-2022 program extensions — transfer hooks, confidential transfers, metadata, and group pointers.",
    modules: [
      { title: "Token-2022 vs SPL Token", type: "video", duration: "20 min", status: "available" },
      { title: "Transfer Hooks Deep Dive", type: "lab", duration: "1 hr", status: "available" },
      { title: "Confidential Transfers", type: "article", duration: "30 min", status: "available" },
      { title: "Metadata & Group Extensions", type: "lab", duration: "45 min", status: "available" },
      { title: "Build a Token with Custom Hook", type: "project", duration: "3 hrs", status: "available" },
    ],
    skills: ["Smart Contracts", "Infrastructure"],
    prerequisites: ["tr_anchor"],
    certification: "Token-2022 Specialist",
  },
  {
    id: "tr_security",
    title: "Smart Contract Security",
    level: "advanced",
    duration: "3 weeks",
    icon: "🛡",
    color: "#ff5252",
    description: "Security-focused track — common vulnerabilities, audit methodology, fuzzing, and formal verification for Solana programs.",
    modules: [
      { title: "Common Solana Vulnerabilities", type: "video", duration: "30 min", status: "available" },
      { title: "Reentrancy & Integer Overflow", type: "interactive", duration: "40 min", status: "available" },
      { title: "Privilege Escalation Patterns", type: "article", duration: "25 min", status: "available" },
      { title: "Fuzz Testing with Trident", type: "lab", duration: "1 hr", status: "available" },
      { title: "Audit a Real Program", type: "project", duration: "4 hrs", status: "available" },
      { title: "Security Assessment Report", type: "project", duration: "2 hrs", status: "available" },
    ],
    skills: ["Smart Contracts", "Infrastructure"],
    prerequisites: ["tr_anchor"],
    certification: "Solana Security Auditor",
  },
  {
    id: "tr_community",
    title: "Community & Growth",
    level: "beginner",
    duration: "2 weeks",
    icon: "📡",
    color: "#69f0ae",
    description: "Non-technical track for community builders — event organizing, content creation, growth strategies, and Superteam operations.",
    modules: [
      { title: "Superteam Operating Model", type: "video", duration: "20 min", status: "available" },
      { title: "Organizing Meetups & Events", type: "article", duration: "15 min", status: "available" },
      { title: "Content Strategy for Web3", type: "interactive", duration: "30 min", status: "available" },
      { title: "Community Metrics & KPIs", type: "article", duration: "20 min", status: "available" },
      { title: "Applying for Grants", type: "lab", duration: "30 min", status: "available" },
      { title: "Plan a Regional Event", type: "project", duration: "2 hrs", status: "available" },
    ],
    skills: ["Community", "Marketing", "Content"],
    prerequisites: [],
    certification: "Superteam Community Lead",
  },
];

const LEVEL_COLORS = { beginner: "#14F195", intermediate: "#ffd740", advanced: "#ff5252" };
const MODULE_ICONS = { video: "▶", article: "◻", interactive: "⚡", lab: "⚙", project: "▲", quiz: "✦" };

const RESOURCES = [
  { title: "Solana Cookbook", url: "https://solanacookbook.com", type: "docs", desc: "Practical recipes for Solana development" },
  { title: "Anchor Book", url: "https://www.anchor-lang.com", type: "docs", desc: "Official Anchor framework documentation" },
  { title: "Solana Playground", url: "https://beta.solpg.io", type: "tool", desc: "Browser-based Solana IDE for quick prototyping" },
  { title: "Helius Blog", url: "https://www.helius.dev/blog", type: "blog", desc: "Deep technical articles on Solana internals" },
  { title: "Solana Stack Exchange", url: "https://solana.stackexchange.com", type: "community", desc: "Q&A for Solana developers" },
  { title: "Program Examples", url: "https://github.com/solana-developers/program-examples", type: "code", desc: "Official example programs for learning" },
];

export default function LearningPage() {
  const { builders, skills } = useGraph();
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [view, setView] = useState("tracks"); // "tracks" | "paths" | "resources"
  const [levelFilter, setLevelFilter] = useState("all");

  const filteredTracks = useMemo(() => {
    if (levelFilter === "all") return TRACKS;
    return TRACKS.filter((t) => t.level === levelFilter);
  }, [levelFilter]);

  const totalModules = TRACKS.reduce((s, t) => s + t.modules.length, 0);
  const totalHours = Math.round(TRACKS.reduce((s, t) => s + t.modules.reduce((ms, m) => {
    const match = m.duration.match(/(\d+)/);
    const num = match ? parseInt(match[1]) : 0;
    return ms + (m.duration.includes("hr") ? num * 60 : num);
  }, 0), 0) / 60);

  return (
    <div style={PAGE}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <span style={{ fontSize: 24, ...glowText("#448aff") }}>◎</span>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: colors.text.primary, margin: 0 }}>Learning Center</h1>
          <span style={{ fontSize: 12, color: colors.text.muted, fontFamily: fonts.mono }}>Bio-Augmentation Academy</span>
        </div>
        <p style={{ fontSize: 13, color: colors.text.secondary, margin: 0, maxWidth: 700 }}>
          Structured learning paths from zero to Solana expert. Each completed track unlocks certifications and enriches your builder node with verified skills.
        </p>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Learning Tracks", value: TRACKS.length, color: "#448aff" },
          { label: "Total Modules", value: totalModules, color: "#9945FF" },
          { label: "Content Hours", value: `${totalHours}+`, color: "#14F195" },
          { label: "Certifications", value: TRACKS.filter((t) => t.certification).length, color: "#ffd740" },
        ].map((kpi, i) => (
          <div key={i} style={{ ...cardStyle, ...glowBox(kpi.color), textAlign: "center", padding: "14px 12px" }}>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: fonts.mono, color: kpi.color }}>{kpi.value}</div>
            <div style={{ fontSize: 10, color: colors.text.muted, marginTop: 4, fontFamily: fonts.mono, textTransform: "uppercase", letterSpacing: "0.1em" }}>{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* View Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {[
          { key: "tracks", label: "◎ Tracks", color: "#448aff" },
          { key: "paths", label: "→ Learning Paths", color: "#14F195" },
          { key: "resources", label: "◻ Resources", color: "#9945FF" },
        ].map((v) => (
          <button
            key={v.key}
            onClick={() => setView(v.key)}
            style={{ ...buttonSecondary, ...(view === v.key ? { borderColor: v.color, color: v.color, background: `${v.color}10` } : {}) }}
          >
            {v.label}
          </button>
        ))}
      </div>

      {view === "tracks" && (
        <>
          {/* Level filters */}
          <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
            {["all", "beginner", "intermediate", "advanced"].map((lv) => (
              <button
                key={lv}
                onClick={() => setLevelFilter(lv)}
                style={{
                  ...buttonSecondary, padding: "4px 12px", fontSize: 10,
                  ...(levelFilter === lv ? { borderColor: LEVEL_COLORS[lv] || colors.accent, color: LEVEL_COLORS[lv] || colors.accent, background: `${LEVEL_COLORS[lv] || colors.accent}10` } : {}),
                }}
              >
                {lv}
              </button>
            ))}
          </div>

          {/* Track Grid + Detail */}
          <div style={{ display: "grid", gridTemplateColumns: selectedTrack ? "1fr 420px" : "1fr", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12, alignContent: "start" }}>
              {filteredTracks.map((track) => (
                <div
                  key={track.id}
                  onClick={() => setSelectedTrack(track)}
                  style={{
                    ...cardStyle, cursor: "pointer", padding: "18px 20px", transition: "all 0.2s",
                    borderColor: selectedTrack?.id === track.id ? track.color : colors.border,
                    ...(selectedTrack?.id === track.id ? glowBox(track.color) : {}),
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 22, ...glowText(track.color) }}>{track.icon}</span>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: colors.text.primary }}>{track.title}</div>
                        <div style={{ fontSize: 10, fontFamily: fonts.mono, color: colors.text.muted }}>{track.duration} · {track.modules.length} modules</div>
                      </div>
                    </div>
                    <span style={badgeStyle(LEVEL_COLORS[track.level])}>{track.level}</span>
                  </div>
                  <p style={{ fontSize: 11, color: colors.text.secondary, margin: "0 0 10px", lineHeight: 1.5 }}>{track.description}</p>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {track.skills.map((sk) => <span key={sk} style={{ ...badgeStyle("#9945FF"), fontSize: 9 }}>{sk}</span>)}
                    {track.certification && <span style={{ ...badgeStyle("#ffd740"), fontSize: 9 }}>🏆 {track.certification}</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* Track Detail Panel */}
            {selectedTrack && (
              <div style={{ ...cardStyle, ...glowBox(selectedTrack.color), padding: 20, alignSelf: "start", position: "sticky", top: 80 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 20, ...glowText(selectedTrack.color) }}>{selectedTrack.icon}</span>
                    <span style={{ ...sectionHeader, color: selectedTrack.color }}>{selectedTrack.title}</span>
                  </div>
                  <button onClick={() => setSelectedTrack(null)} style={{ background: "none", border: "none", color: colors.text.muted, cursor: "pointer", fontSize: 16 }}>✕</button>
                </div>

                <p style={{ fontSize: 12, color: colors.text.secondary, lineHeight: 1.6, marginBottom: 16 }}>{selectedTrack.description}</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
                  <div style={cardInnerStyle}>
                    <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", fontFamily: fonts.mono }}>Level</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: LEVEL_COLORS[selectedTrack.level] }}>{selectedTrack.level}</div>
                  </div>
                  <div style={cardInnerStyle}>
                    <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", fontFamily: fonts.mono }}>Duration</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: colors.text.primary }}>{selectedTrack.duration}</div>
                  </div>
                  <div style={cardInnerStyle}>
                    <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", fontFamily: fonts.mono }}>Modules</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: colors.text.primary }}>{selectedTrack.modules.length}</div>
                  </div>
                </div>

                {selectedTrack.prerequisites.length > 0 && (
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ ...sectionHeader, marginBottom: 4 }}>Prerequisites</div>
                    <div style={{ display: "flex", gap: 4 }}>
                      {selectedTrack.prerequisites.map((p) => {
                        const pre = TRACKS.find((t) => t.id === p);
                        return <span key={p} style={badgeStyle("#ff6d00")}>{pre?.title || p}</span>;
                      })}
                    </div>
                  </div>
                )}

                {/* Modules */}
                <div style={{ ...sectionHeader, marginBottom: 8 }}>Curriculum</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {selectedTrack.modules.map((mod, i) => (
                    <div key={i} style={{ ...cardInnerStyle, display: "flex", alignItems: "center", gap: 10, padding: "8px 12px" }}>
                      <span style={{ fontSize: 12, color: selectedTrack.color, width: 16, textAlign: "center" }}>{MODULE_ICONS[mod.type] || "·"}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12, color: colors.text.primary }}>{mod.title}</div>
                        <div style={{ fontSize: 9, color: colors.text.dim, fontFamily: fonts.mono }}>{mod.type} · {mod.duration}</div>
                      </div>
                      <span style={badgeStyle(mod.status === "available" ? "#14F195" : colors.text.dim)}>{mod.status}</span>
                    </div>
                  ))}
                </div>

                {/* Skills unlocked */}
                <div style={{ marginTop: 14 }}>
                  <div style={{ ...sectionHeader, marginBottom: 6 }}>Skills Unlocked</div>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {selectedTrack.skills.map((sk) => <span key={sk} style={badgeStyle("#9945FF")}>{sk}</span>)}
                  </div>
                </div>

                {selectedTrack.certification && (
                  <div style={{ marginTop: 14, padding: 12, background: "rgba(255,215,64,0.05)", borderRadius: 8, border: "1px solid rgba(255,215,64,0.15)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 16 }}>🏆</span>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#ffd740" }}>{selectedTrack.certification}</div>
                        <div style={{ fontSize: 10, color: colors.text.muted }}>Awarded on track completion. Added to your builder profile.</div>
                      </div>
                    </div>
                  </div>
                )}

                <button style={{ ...buttonPrimary, width: "100%", marginTop: 16, textAlign: "center" }}>
                  Start Track →
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {view === "paths" && (
        /* Learning Paths — visual prerequisite flow */
        <div>
          <p style={{ fontSize: 12, color: colors.text.muted, marginBottom: 20 }}>Recommended progression paths from beginner to expert. Follow the arrows.</p>

          {/* Path: Smart Contract Developer */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ ...sectionHeader, color: "#9945FF", marginBottom: 12 }}>Smart Contract Developer Path</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {["tr_solana_101", "tr_rust_solana", "tr_anchor", "tr_defi", "tr_security"].map((id, i, arr) => {
                const t = TRACKS.find((tr) => tr.id === id);
                return (
                  <div key={id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div
                      onClick={() => { setView("tracks"); setSelectedTrack(t); }}
                      style={{ ...cardStyle, ...glowBox(t.color), cursor: "pointer", padding: "12px 16px", minWidth: 160, textAlign: "center" }}
                    >
                      <div style={{ fontSize: 18, ...glowText(t.color), marginBottom: 4 }}>{t.icon}</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: colors.text.primary }}>{t.title}</div>
                      <div style={{ fontSize: 9, fontFamily: fonts.mono, color: colors.text.muted }}>{t.level} · {t.duration}</div>
                    </div>
                    {i < arr.length - 1 && <span style={{ fontSize: 18, color: colors.text.dim }}>→</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Path: Full Stack dApp Developer */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ ...sectionHeader, color: "#ffd740", marginBottom: 12 }}>Full Stack dApp Developer Path</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {["tr_solana_101", "tr_frontend", "tr_anchor", "tr_token22"].map((id, i, arr) => {
                const t = TRACKS.find((tr) => tr.id === id);
                return (
                  <div key={id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div
                      onClick={() => { setView("tracks"); setSelectedTrack(t); }}
                      style={{ ...cardStyle, ...glowBox(t.color), cursor: "pointer", padding: "12px 16px", minWidth: 160, textAlign: "center" }}
                    >
                      <div style={{ fontSize: 18, ...glowText(t.color), marginBottom: 4 }}>{t.icon}</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: colors.text.primary }}>{t.title}</div>
                      <div style={{ fontSize: 9, fontFamily: fonts.mono, color: colors.text.muted }}>{t.level} · {t.duration}</div>
                    </div>
                    {i < arr.length - 1 && <span style={{ fontSize: 18, color: colors.text.dim }}>→</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Path: Community Builder */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ ...sectionHeader, color: "#69f0ae", marginBottom: 12 }}>Community Builder Path</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {["tr_solana_101", "tr_community"].map((id, i, arr) => {
                const t = TRACKS.find((tr) => tr.id === id);
                return (
                  <div key={id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div
                      onClick={() => { setView("tracks"); setSelectedTrack(t); }}
                      style={{ ...cardStyle, ...glowBox(t.color), cursor: "pointer", padding: "12px 16px", minWidth: 160, textAlign: "center" }}
                    >
                      <div style={{ fontSize: 18, ...glowText(t.color), marginBottom: 4 }}>{t.icon}</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: colors.text.primary }}>{t.title}</div>
                      <div style={{ fontSize: 9, fontFamily: fonts.mono, color: colors.text.muted }}>{t.level} · {t.duration}</div>
                    </div>
                    {i < arr.length - 1 && <span style={{ fontSize: 18, color: colors.text.dim }}>→</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Skill-Track Matrix */}
          <div style={{ marginTop: 24 }}>
            <div style={{ ...sectionHeader, marginBottom: 12 }}>Skill ↔ Track Matrix</div>
            <div style={{ ...cardStyle, padding: 16, overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11, fontFamily: fonts.mono }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", padding: "6px 8px", color: colors.text.muted, borderBottom: `1px solid ${colors.border}` }}>Skill</th>
                    {TRACKS.map((t) => (
                      <th key={t.id} style={{ padding: "6px 4px", color: t.color, borderBottom: `1px solid ${colors.border}`, fontSize: 9, textAlign: "center", maxWidth: 80 }}>{t.title}</th>
                    ))}
                    <th style={{ textAlign: "center", padding: "6px 8px", color: colors.text.muted, borderBottom: `1px solid ${colors.border}` }}>Builders</th>
                  </tr>
                </thead>
                <tbody>
                  {(skills || []).slice(0, 12).map((sk) => (
                    <tr key={sk.id}>
                      <td style={{ padding: "5px 8px", color: colors.text.secondary, borderBottom: `1px solid ${colors.borderDark}` }}>{sk.label}</td>
                      {TRACKS.map((t) => (
                        <td key={t.id} style={{ textAlign: "center", padding: "5px 4px", borderBottom: `1px solid ${colors.borderDark}` }}>
                          {t.skills.includes(sk.label) ? <span style={{ color: t.color }}>●</span> : <span style={{ color: colors.text.dim }}>·</span>}
                        </td>
                      ))}
                      <td style={{ textAlign: "center", padding: "5px 8px", color: colors.accent, borderBottom: `1px solid ${colors.borderDark}` }}>{sk.builderCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {view === "resources" && (
        <div>
          <p style={{ fontSize: 12, color: colors.text.muted, marginBottom: 20 }}>Essential resources for Solana development.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 12 }}>
            {RESOURCES.map((res, i) => (
              <a
                key={i}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <div style={{ ...cardStyle, padding: "16px 20px", transition: "border-color 0.2s" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: colors.text.primary }}>{res.title}</span>
                    <span style={badgeStyle("#448aff")}>{res.type}</span>
                  </div>
                  <div style={{ fontSize: 11, color: colors.text.secondary, marginBottom: 6 }}>{res.desc}</div>
                  <div style={{ fontSize: 10, fontFamily: fonts.mono, color: colors.accent }}>{res.url} →</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
