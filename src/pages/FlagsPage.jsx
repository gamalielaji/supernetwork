import { useState } from "react";
import { colors, fonts, cardStyle, cardInnerStyle, sectionHeader, badgeStyle, glowBox } from "../styles/theme";

const INITIAL_FLAGS = [
  { id: "f1", name: "globe_heatmap", label: "Globe Heat Map", desc: "Show builder density heatmap on the 3D globe", enabled: true, category: "visualization" },
  { id: "f2", name: "realtime_stream", label: "Real-time Stream", desc: "Enable live data streaming for ecosystem events", enabled: true, category: "data" },
  { id: "f3", name: "team_rankings", label: "Team Rankings", desc: "Display competitive rankings between Superteams", enabled: true, category: "gamification" },
  { id: "f4", name: "builder_profiles", label: "Builder Profiles", desc: "Enhanced builder profile cards with skills and badges", enabled: false, category: "profiles" },
  { id: "f5", name: "event_calendar", label: "Event Calendar", desc: "Integrated calendar view for upcoming Superteam events", enabled: false, category: "events" },
  { id: "f6", name: "skill_matching", label: "Skill Matching", desc: "AI-powered builder-to-project skill matching engine", enabled: false, category: "ai" },
  { id: "f7", name: "grant_tracker", label: "Grant Tracker", desc: "Track and display grant allocations across teams", enabled: true, category: "finance" },
  { id: "f8", name: "cross_team_collab", label: "Cross-Team Collab", desc: "Enable cross-team collaboration features and proposals", enabled: false, category: "collaboration" },
  { id: "f9", name: "bounty_board", label: "Bounty Board", desc: "Public bounty board for ecosystem-wide tasks", enabled: false, category: "gamification" },
  { id: "f10", name: "network_analytics", label: "Network Analytics", desc: "Advanced analytics for network graph patterns and trends", enabled: true, category: "data" },
  { id: "f11", name: "dark_mode_v2", label: "Dark Mode V2", desc: "Enhanced dark mode with customizable accent colors", enabled: false, category: "ui" },
  { id: "f12", name: "mobile_responsive", label: "Mobile Responsive", desc: "Fully responsive layout for mobile devices", enabled: false, category: "ui" },
  { id: "f13", name: "notification_system", label: "Notifications", desc: "Push notifications for ecosystem events and milestones", enabled: false, category: "engagement" },
  { id: "f14", name: "builder_verification", label: "Builder Verification", desc: "On-chain verification for builder profiles", enabled: true, category: "profiles" },
  { id: "f15", name: "simulation_engine", label: "Simulation Engine", desc: "What-if scenario simulator for ecosystem planning", enabled: true, category: "data" },
];

const CATEGORY_COLORS = {
  visualization: "#14F195",
  data: "#448aff",
  gamification: "#ff6d00",
  profiles: "#9945FF",
  events: "#ffd740",
  ai: "#e040fb",
  finance: "#69f0ae",
  collaboration: "#00D1FF",
  ui: "#78909c",
  engagement: "#ff80ab",
};

export default function FlagsPage() {
  const [flags, setFlags] = useState(INITIAL_FLAGS);
  const [filterCat, setFilterCat] = useState(null);

  const categories = [...new Set(flags.map((f) => f.category))];
  const filtered = filterCat ? flags.filter((f) => f.category === filterCat) : flags;
  const enabledCount = flags.filter((f) => f.enabled).length;

  const toggle = (id) => {
    setFlags((prev) => prev.map((f) => f.id === id ? { ...f, enabled: !f.enabled } : f));
  };

  return (
    <div style={{ padding: "24px 32px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: colors.text.primary, fontFamily: fonts.mono }}>
            ⚑ Feature Flags
          </div>
          <div style={{ fontSize: 11, color: colors.text.muted }}>
            Control ecosystem features and experiments · {enabledCount}/{flags.length} active
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <span style={badgeStyle(colors.accent)}>{enabledCount} ON</span>
          <span style={badgeStyle(colors.text.muted)}>{flags.length - enabledCount} OFF</span>
        </div>
      </div>

      {/* Category filters */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        <button onClick={() => setFilterCat(null)} style={{
          padding: "4px 12px", fontSize: 10, fontFamily: fonts.mono, borderRadius: 4, cursor: "pointer",
          border: `1px solid ${!filterCat ? colors.accent : colors.border}`,
          background: !filterCat ? `${colors.accent}15` : "transparent",
          color: !filterCat ? colors.accent : colors.text.muted,
        }}>All ({flags.length})</button>
        {categories.map((cat) => (
          <button key={cat} onClick={() => setFilterCat(filterCat === cat ? null : cat)} style={{
            padding: "4px 12px", fontSize: 10, fontFamily: fonts.mono, borderRadius: 4, cursor: "pointer",
            border: `1px solid ${filterCat === cat ? CATEGORY_COLORS[cat] : colors.border}`,
            background: filterCat === cat ? `${CATEGORY_COLORS[cat]}15` : "transparent",
            color: filterCat === cat ? CATEGORY_COLORS[cat] : colors.text.muted,
            textTransform: "capitalize",
          }}>{cat}</button>
        ))}
      </div>

      {/* Flag grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {filtered.map((flag) => {
          const catColor = CATEGORY_COLORS[flag.category] || colors.text.muted;
          return (
            <div key={flag.id} style={{
              ...cardStyle, display: "flex", alignItems: "flex-start", gap: 12,
              transition: "all 0.2s",
              borderColor: flag.enabled ? `${catColor}40` : colors.border,
              ...(flag.enabled ? glowBox(catColor) : {}),
            }}>
              {/* Toggle */}
              <button onClick={() => toggle(flag.id)} style={{
                width: 40, height: 22, borderRadius: 11, cursor: "pointer",
                background: flag.enabled ? `${catColor}40` : colors.cardInner,
                border: `1px solid ${flag.enabled ? catColor : colors.border}`,
                position: "relative", flexShrink: 0, marginTop: 2, padding: 0,
                transition: "all 0.2s",
              }}>
                <div style={{
                  width: 16, height: 16, borderRadius: "50%",
                  background: flag.enabled ? catColor : colors.text.dim,
                  position: "absolute", top: 2,
                  left: flag.enabled ? 20 : 2,
                  transition: "all 0.2s",
                  boxShadow: flag.enabled ? `0 0 8px ${catColor}60` : "none",
                }} />
              </button>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: flag.enabled ? colors.text.primary : colors.text.muted }}>{flag.label}</span>
                  <span style={badgeStyle(catColor)}>{flag.category}</span>
                </div>
                <div style={{ fontSize: 11, color: colors.text.secondary, lineHeight: 1.5 }}>{flag.desc}</div>
                <div style={{ fontSize: 9, color: colors.text.dim, fontFamily: fonts.mono, marginTop: 4 }}>
                  {flag.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
