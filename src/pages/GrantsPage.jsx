import { useState, useMemo } from "react";
import { useGraph } from "../context/GraphContext";
import { colors, fonts, cardStyle, badgeStyle, sectionHeader, glowText, glowBox, inputStyle, buttonPrimary, buttonSecondary } from "../styles/theme";

const PAGE = { padding: "24px 32px", maxWidth: 1400, margin: "0 auto", fontFamily: fonts.ui };

const GRANT_CATS = ["all", "meetup", "development", "defi", "community", "mobile", "rapid"];
const BOUNTY_CATS = ["all", "dev", "design", "content"];
const DIFFICULTY_COLORS = { beginner: "#14F195", intermediate: "#ffd740", advanced: "#ff5252" };

const TAB_STYLE = (active) => ({
  padding: "8px 20px", fontSize: 13, fontWeight: 600, fontFamily: fonts.mono,
  cursor: "pointer", borderRadius: 8, border: "none",
  background: active ? `${colors.accent}20` : "transparent",
  color: active ? colors.accent : colors.text.muted,
  transition: "all 0.2s",
});

export default function GrantsPage() {
  const { grants, bounties, teams } = useGraph();
  const [tab, setTab] = useState("grants");
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const teamMap = useMemo(() => {
    const m = {};
    teams.forEach((t) => (m[t.id] = t));
    return m;
  }, [teams]);

  const filteredGrants = useMemo(() => {
    let list = grants || [];
    if (catFilter !== "all") list = list.filter((g) => g.category === catFilter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((g) => g.label.toLowerCase().includes(q) || g.description.toLowerCase().includes(q));
    }
    return list;
  }, [grants, catFilter, search]);

  const filteredBounties = useMemo(() => {
    let list = bounties || [];
    if (catFilter !== "all") list = list.filter((b) => b.category === catFilter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((b) => b.label.toLowerCase().includes(q) || b.description.toLowerCase().includes(q));
    }
    return list;
  }, [bounties, catFilter, search]);

  const totalGrantFunding = useMemo(() => (grants || []).reduce((s, g) => s + g.amount, 0), [grants]);
  const totalBountyFunding = useMemo(() => (bounties || []).reduce((s, b) => s + b.amount, 0), [bounties]);
  const cats = tab === "grants" ? GRANT_CATS : BOUNTY_CATS;
  const items = tab === "grants" ? filteredGrants : filteredBounties;

  return (
    <div style={PAGE}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <span style={{ fontSize: 24, ...glowText("#69f0ae") }}>$</span>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: colors.text.primary, margin: 0 }}>Earn</h1>
          <span style={{ fontSize: 12, color: colors.text.muted, fontFamily: fonts.mono }}>Grants & Bounties</span>
        </div>
        <p style={{ fontSize: 13, color: colors.text.secondary, margin: 0, maxWidth: 600 }}>
          Equity-free funding for builders. No bullshit, fast AF. Build on Solana and get paid.
        </p>
      </div>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Active Grants", value: (grants || []).filter((g) => g.status === "active").length, color: "#69f0ae" },
          { label: "Grant Funding", value: `$${(totalGrantFunding / 1000).toFixed(1)}K`, color: "#14F195" },
          { label: "Open Bounties", value: (bounties || []).filter((b) => b.status === "active").length, color: "#ff6d00" },
          { label: "Bounty Pool", value: `$${(totalBountyFunding / 1000).toFixed(1)}K`, color: "#ffd740" },
        ].map((kpi, i) => (
          <div key={i} style={{ ...cardStyle, ...glowBox(kpi.color), textAlign: "center", padding: "16px 12px" }}>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: fonts.mono, color: kpi.color }}>{kpi.value}</div>
            <div style={{ fontSize: 10, color: colors.text.muted, marginTop: 4, fontFamily: fonts.mono, textTransform: "uppercase", letterSpacing: "0.1em" }}>{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button style={TAB_STYLE(tab === "grants")} onClick={() => { setTab("grants"); setCatFilter("all"); setSelected(null); }}>
          $ Grants ({(grants || []).length})
        </button>
        <button style={TAB_STYLE(tab === "bounties")} onClick={() => { setTab("bounties"); setCatFilter("all"); setSelected(null); }}>
          ⬡ Bounties ({(bounties || []).length})
        </button>
      </div>

      {/* Search + Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, alignItems: "center", flexWrap: "wrap" }}>
        <input
          style={{ ...inputStyle, maxWidth: 280 }}
          placeholder={`Search ${tab}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div style={{ display: "flex", gap: 4 }}>
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCatFilter(c)}
              style={{
                ...buttonSecondary,
                padding: "5px 12px", fontSize: 11,
                ...(catFilter === c ? { borderColor: colors.accent, color: colors.accent, background: `${colors.accent}10` } : {}),
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Main content grid */}
      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 400px" : "1fr", gap: 20 }}>
        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 12, alignContent: "start" }}>
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item)}
              style={{
                ...cardStyle,
                cursor: "pointer",
                transition: "all 0.2s",
                borderColor: selected?.id === item.id ? (tab === "grants" ? "#69f0ae" : "#ff6d00") : colors.border,
                ...(selected?.id === item.id ? glowBox(tab === "grants" ? "#69f0ae" : "#ff6d00") : {}),
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: colors.text.primary, flex: 1 }}>{item.label}</div>
                <span style={badgeStyle(item.status === "active" ? "#14F195" : item.status === "growing" ? "#ffd740" : "#448aff")}>
                  {item.status}
                </span>
              </div>
              <div style={{ fontSize: 11, color: colors.text.secondary, marginBottom: 10, lineHeight: 1.5 }}>
                {item.description}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 18, fontWeight: 700, fontFamily: fonts.mono, color: tab === "grants" ? "#69f0ae" : "#ff6d00" }}>
                  ${item.amount.toLocaleString()}
                </span>
                <span style={{ fontSize: 10, fontFamily: fonts.mono, color: colors.text.dim }}>
                  {item.currency}
                </span>
              </div>
              {tab === "grants" && item.teamId && (
                <div style={{ marginTop: 8, fontSize: 10, color: colors.text.muted, fontFamily: fonts.mono }}>
                  ◆ {teamMap[item.teamId]?.label || item.teamId}
                </div>
              )}
              {tab === "bounties" && item.difficulty && (
                <div style={{ marginTop: 8, display: "flex", gap: 6, alignItems: "center" }}>
                  <span style={badgeStyle(DIFFICULTY_COLORS[item.difficulty])}>{item.difficulty}</span>
                  <span style={{ fontSize: 10, color: colors.text.dim }}>Due {item.deadline}</span>
                </div>
              )}
              {tab === "bounties" && item.skills && (
                <div style={{ marginTop: 6, display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {item.skills.map((sk) => (
                    <span key={sk} style={{ ...badgeStyle("#9945FF"), fontSize: 9 }}>{sk}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
          {items.length === 0 && (
            <div style={{ ...cardStyle, textAlign: "center", padding: 40, color: colors.text.muted }}>
              No {tab} found matching your filters.
            </div>
          )}
        </div>

        {/* Detail Panel */}
        {selected && (
          <div style={{ ...cardStyle, ...glowBox(tab === "grants" ? "#69f0ae" : "#ff6d00"), padding: 20, alignSelf: "start", position: "sticky", top: 80 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ ...sectionHeader, color: tab === "grants" ? "#69f0ae" : "#ff6d00" }}>
                {tab === "grants" ? "$ Grant Detail" : "⬡ Bounty Detail"}
              </span>
              <button
                onClick={() => setSelected(null)}
                style={{ background: "none", border: "none", color: colors.text.muted, cursor: "pointer", fontSize: 16 }}
              >
                ✕
              </button>
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 700, color: colors.text.primary, margin: "0 0 8px" }}>{selected.label}</h3>
            <p style={{ fontSize: 12, color: colors.text.secondary, lineHeight: 1.6, marginBottom: 16 }}>{selected.description}</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
              <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", fontFamily: fonts.mono }}>Amount</div>
                <div style={{ fontSize: 18, fontWeight: 700, fontFamily: fonts.mono, color: tab === "grants" ? "#69f0ae" : "#ff6d00" }}>
                  ${selected.amount.toLocaleString()}
                </div>
              </div>
              <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", fontFamily: fonts.mono }}>Currency</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: colors.text.primary }}>{selected.currency}</div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {selected.category && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                  <span style={{ color: colors.text.muted }}>Category</span>
                  <span style={badgeStyle("#9945FF")}>{selected.category}</span>
                </div>
              )}
              {selected.deadline && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                  <span style={{ color: colors.text.muted }}>Deadline</span>
                  <span style={{ color: colors.text.primary, fontFamily: fonts.mono }}>{selected.deadline}</span>
                </div>
              )}
              {selected.recipients != null && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                  <span style={{ color: colors.text.muted }}>Recipients</span>
                  <span style={{ color: colors.accent, fontFamily: fonts.mono }}>{selected.recipients}</span>
                </div>
              )}
              {selected.difficulty && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                  <span style={{ color: colors.text.muted }}>Difficulty</span>
                  <span style={badgeStyle(DIFFICULTY_COLORS[selected.difficulty])}>{selected.difficulty}</span>
                </div>
              )}
              {selected.teamId && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                  <span style={{ color: colors.text.muted }}>Superteam</span>
                  <span style={{ color: colors.accent }}>{teamMap[selected.teamId]?.label || selected.teamId}</span>
                </div>
              )}
            </div>

            {selected.skills && (
              <div style={{ marginTop: 12 }}>
                <div style={{ ...sectionHeader, marginBottom: 6 }}>Required Skills</div>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {selected.skills.map((sk) => (
                    <span key={sk} style={badgeStyle("#9945FF")}>{sk}</span>
                  ))}
                </div>
              </div>
            )}

            {/* How it works section */}
            {tab === "grants" && (
              <div style={{ marginTop: 16, padding: 12, background: "rgba(105,240,174,0.05)", borderRadius: 8, border: "1px solid rgba(105,240,174,0.15)" }}>
                <div style={{ ...sectionHeader, color: "#69f0ae", marginBottom: 8 }}>How to Apply</div>
                <ol style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: colors.text.secondary, lineHeight: 1.8 }}>
                  <li>Create your Superteam Earn profile</li>
                  <li>Submit application with project details</li>
                  <li>Await sponsor approval (~7 days)</li>
                  <li>Complete KYC for 50% upfront payment</li>
                  <li>Deliver & submit proof for remaining 50%</li>
                </ol>
              </div>
            )}
            {tab === "bounties" && (
              <div style={{ marginTop: 16, padding: 12, background: "rgba(255,109,0,0.05)", borderRadius: 8, border: "1px solid rgba(255,109,0,0.15)" }}>
                <div style={{ ...sectionHeader, color: "#ff6d00", marginBottom: 8 }}>How to Earn</div>
                <ol style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: colors.text.secondary, lineHeight: 1.8 }}>
                  <li>Pick a bounty that matches your skills</li>
                  <li>Submit your work before the deadline</li>
                  <li>Get reviewed by the sponsor</li>
                  <li>Get paid in USDC upon approval</li>
                </ol>
              </div>
            )}

            <a
              href="https://superteam.fun/earn/grants"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...buttonPrimary, display: "block", textAlign: "center", marginTop: 16, textDecoration: "none" }}
            >
              Apply on Superteam Earn →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
