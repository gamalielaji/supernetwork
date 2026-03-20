import { useState, useMemo } from "react";
import { useGraph } from "../context/GraphContext";
import { colors, fonts, cardStyle, badgeStyle, sectionHeader, glowText, glowBox, inputStyle, buttonSecondary } from "../styles/theme";

const PAGE = { padding: "24px 32px", maxWidth: 1400, margin: "0 auto", fontFamily: fonts.ui };

const CATEGORIES = [
  { key: "all",            label: "All Perks",        icon: "♦" },
  { key: "onboarding",     label: "Onboarding",       icon: "🎓" },
  { key: "learning",       label: "Learning",         icon: "📚" },
  { key: "tech-stack",     label: "Tech Stack",       icon: "🔧" },
  { key: "infrastructure", label: "Infrastructure",   icon: "⚡" },
  { key: "security",       label: "Security",         icon: "🛡" },
  { key: "dev-tools",      label: "Dev Tools",        icon: "🔧" },
  { key: "finance",        label: "Finance",          icon: "💳" },
  { key: "analytics",      label: "Analytics",        icon: "📊" },
  { key: "growth",         label: "Growth",           icon: "📈" },
  { key: "career",         label: "Career",           icon: "🎯" },
  { key: "legal",          label: "Legal",            icon: "⚖" },
  { key: "networking",     label: "Networking",       icon: "🤝" },
];

const TIER_COLORS = { all: "#14F195", builder: "#9945FF", project: "#ff6d00" };
const CATEGORY_COLORS = {
  onboarding: "#14F195", learning: "#448aff", "tech-stack": "#9945FF",
  infrastructure: "#00D1FF", security: "#ff5252", "dev-tools": "#ffd740",
  finance: "#69f0ae", analytics: "#e040fb", growth: "#ff6d00",
  career: "#14F195", legal: "#78909c", networking: "#ffd740",
};

const JOURNEY_STEPS = [
  { step: 1, title: "Join Superteam", desc: "Apply to your regional Superteam. Get verified and join the community of builders.", icon: "🚪", color: "#14F195" },
  { step: 2, title: "Onboard & Learn", desc: "Access structured bootcamps, courses, and mentorship from experienced Solana developers.", icon: "🎓", color: "#448aff" },
  { step: 3, title: "Get Your Stack", desc: "Unlock 75+ perks: free RPC, dev tools, security audits, hosting, and domains.", icon: "🔧", color: "#9945FF" },
  { step: 4, title: "Build & Earn", desc: "Complete bounties, win grants, ship projects. Get paid in USDC/USDG.", icon: "⚡", color: "#ff6d00" },
  { step: 5, title: "Network & Grow", desc: "Attend Breakpoint, organize meetups, co-work with builders worldwide.", icon: "🌐", color: "#e040fb" },
  { step: 6, title: "Lead & Mentor", desc: "Become a regional lead. Access VC fast-track, advisory roles, and exclusive RFPs.", icon: "🏆", color: "#ffd740" },
];

export default function PerksPage() {
  const { perks } = useGraph();
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");
  const [view, setView] = useState("perks"); // "perks" | "journey"

  const filtered = useMemo(() => {
    let list = perks || [];
    if (catFilter !== "all") list = list.filter((p) => p.category === catFilter);
    if (tierFilter !== "all") list = list.filter((p) => p.tier === tierFilter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) =>
        p.label.toLowerCase().includes(q) || p.provider.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [perks, catFilter, tierFilter, search]);

  const grouped = useMemo(() => {
    const g = {};
    filtered.forEach((p) => {
      if (!g[p.category]) g[p.category] = [];
      g[p.category].push(p);
    });
    return g;
  }, [filtered]);

  return (
    <div style={PAGE}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <span style={{ fontSize: 24, ...glowText("#e040fb") }}>♦</span>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: colors.text.primary, margin: 0 }}>Member Perks</h1>
          <span style={{ fontSize: 12, color: colors.text.muted, fontFamily: fonts.mono }}>{(perks || []).length}+ perks</span>
        </div>
        <p style={{ fontSize: 13, color: colors.text.secondary, margin: 0, maxWidth: 700 }}>
          Everything you get as a Superteam member — from onboarding and learning resources to production-grade infrastructure,
          security audits, and networking access. The talent layer of Solana.
        </p>
      </div>

      {/* View Toggle */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <button
          style={{ ...buttonSecondary, ...(view === "perks" ? { borderColor: "#e040fb", color: "#e040fb", background: "rgba(224,64,251,0.1)" } : {}) }}
          onClick={() => setView("perks")}
        >
          ♦ All Perks
        </button>
        <button
          style={{ ...buttonSecondary, ...(view === "journey" ? { borderColor: "#14F195", color: "#14F195", background: "rgba(20,241,149,0.1)" } : {}) }}
          onClick={() => setView("journey")}
        >
          → Member Journey
        </button>
      </div>

      {view === "journey" ? (
        /* ── Member Journey View ── */
        <div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {JOURNEY_STEPS.map((step, i) => (
              <div key={step.step} style={{ display: "flex", gap: 20, position: "relative" }}>
                {/* Timeline line */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 40, flexShrink: 0 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                    background: `${step.color}15`, border: `2px solid ${step.color}`, fontSize: 18,
                    boxShadow: `0 0 20px ${step.color}30`,
                  }}>
                    {step.icon}
                  </div>
                  {i < JOURNEY_STEPS.length - 1 && (
                    <div style={{ width: 2, flex: 1, minHeight: 20, background: `linear-gradient(${step.color}40, ${JOURNEY_STEPS[i + 1].color}40)` }} />
                  )}
                </div>
                {/* Content */}
                <div style={{ ...cardStyle, ...glowBox(step.color), flex: 1, marginBottom: 12, padding: "16px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 10, fontFamily: fonts.mono, color: step.color, fontWeight: 700 }}>STEP {step.step}</span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: colors.text.primary }}>{step.title}</span>
                  </div>
                  <p style={{ fontSize: 12, color: colors.text.secondary, margin: 0, lineHeight: 1.6 }}>{step.desc}</p>

                  {/* Show relevant perks per step */}
                  {step.step === 2 && (
                    <div style={{ marginTop: 10, display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {(perks || []).filter((p) => p.category === "onboarding" || p.category === "learning").map((p) => (
                        <span key={p.id} style={{ ...badgeStyle("#448aff"), fontSize: 9 }}>{p.icon} {p.label}</span>
                      ))}
                    </div>
                  )}
                  {step.step === 3 && (
                    <div style={{ marginTop: 10, display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {(perks || []).filter((p) => ["infrastructure", "tech-stack", "security", "dev-tools"].includes(p.category)).slice(0, 8).map((p) => (
                        <span key={p.id} style={{ ...badgeStyle("#9945FF"), fontSize: 9 }}>{p.icon} {p.label}</span>
                      ))}
                      <span style={{ fontSize: 9, color: colors.text.dim, alignSelf: "center" }}>+more</span>
                    </div>
                  )}
                  {step.step === 4 && (
                    <div style={{ marginTop: 10, display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {(perks || []).filter((p) => p.category === "career" || p.category === "finance").map((p) => (
                        <span key={p.id} style={{ ...badgeStyle("#ff6d00"), fontSize: 9 }}>{p.icon} {p.label}</span>
                      ))}
                    </div>
                  )}
                  {step.step === 5 && (
                    <div style={{ marginTop: 10, display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {(perks || []).filter((p) => p.category === "networking").map((p) => (
                        <span key={p.id} style={{ ...badgeStyle("#e040fb"), fontSize: 9 }}>{p.icon} {p.label}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* ── Perks Directory View ── */
        <>
          {/* Filters */}
          <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
            <input
              style={{ ...inputStyle, maxWidth: 240 }}
              placeholder="Search perks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {["all", "builder", "project"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTierFilter(t === tierFilter ? "all" : t)}
                  style={{
                    ...buttonSecondary, padding: "4px 10px", fontSize: 10,
                    ...(tierFilter === t ? { borderColor: TIER_COLORS[t], color: TIER_COLORS[t], background: `${TIER_COLORS[t]}10` } : {}),
                  }}
                >
                  {t === "all" ? "All Tiers" : t}
                </button>
              ))}
            </div>
          </div>

          {/* Category sidebar + grid */}
          <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 }}>
            {/* Sidebar */}
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setCatFilter(c.key)}
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "8px 12px", fontSize: 12, fontFamily: fonts.ui,
                    cursor: "pointer", borderRadius: 8, border: "none", textAlign: "left",
                    background: catFilter === c.key ? "rgba(255,255,255,0.04)" : "transparent",
                    color: catFilter === c.key ? colors.text.primary : colors.text.muted,
                    transition: "all 0.15s",
                  }}
                >
                  <span>{c.icon}</span>
                  <span>{c.label}</span>
                  {c.key !== "all" && (
                    <span style={{ marginLeft: "auto", fontSize: 10, fontFamily: fonts.mono, color: colors.text.dim }}>
                      {(perks || []).filter((p) => p.category === c.key).length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Perks Grid */}
            <div>
              {catFilter === "all" ? (
                // Grouped by category
                Object.entries(grouped).map(([cat, items]) => (
                  <div key={cat} style={{ marginBottom: 24 }}>
                    <div style={{ ...sectionHeader, marginBottom: 10, color: CATEGORY_COLORS[cat] || colors.text.muted }}>
                      {CATEGORIES.find((c) => c.key === cat)?.icon || "♦"} {cat.replace("-", " ")}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
                      {items.map((perk) => <PerkCard key={perk.id} perk={perk} />)}
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
                  {filtered.map((perk) => <PerkCard key={perk.id} perk={perk} />)}
                </div>
              )}
              {filtered.length === 0 && (
                <div style={{ ...cardStyle, textAlign: "center", padding: 40, color: colors.text.muted }}>
                  No perks match your filters.
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function PerkCard({ perk }) {
  const catColor = CATEGORY_COLORS[perk.category] || "#e040fb";
  return (
    <div style={{ ...cardStyle, padding: "14px 16px", transition: "border-color 0.2s", position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 16 }}>{perk.icon}</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: colors.text.primary }}>{perk.label}</span>
        </div>
        <span style={badgeStyle(TIER_COLORS[perk.tier] || "#14F195")}>{perk.tier}</span>
      </div>
      <div style={{ fontSize: 11, color: colors.text.secondary, marginBottom: 8, lineHeight: 1.5 }}>{perk.description}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 14, fontWeight: 700, fontFamily: fonts.mono, color: catColor }}>{perk.value}</span>
        <span style={{ fontSize: 10, color: colors.text.dim, fontFamily: fonts.mono }}>{perk.provider}</span>
      </div>
    </div>
  );
}
