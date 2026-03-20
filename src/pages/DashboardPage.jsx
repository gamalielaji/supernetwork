import { useState, useMemo } from "react";
import { useGraph } from "../context/GraphContext";
import { colors, fonts, cardStyle, cardInnerStyle, sectionHeader, glowBox } from "../styles/theme";
import KPICard from "../components/KPICard";
import TeamCard from "../components/TeamCard";
import StatusBadge from "../components/StatusBadge";

const PAGE = { padding: "24px 32px", maxWidth: 1400, margin: "0 auto" };

export default function DashboardPage() {
  const { stats, teams, builders, projects, events } = useGraph();
  const [selectedTeam, setSelectedTeam] = useState(null);

  const topTeams = useMemo(() => [...teams].sort((a, b) => b.members - a.members).slice(0, 10), [teams]);
  const upcomingEvents = useMemo(() =>
    [...events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6),
    [events]
  );
  const recentBuilders = useMemo(() => builders.slice(0, 8), [builders]);

  // Skill distribution
  const skillDist = useMemo(() => {
    const map = {};
    builders.forEach((b) => b.skills?.forEach((s) => { map[s] = (map[s] || 0) + 1; }));
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 10);
  }, [builders]);

  // Status distribution
  const statusDist = useMemo(() => {
    const map = {};
    teams.forEach((t) => { map[t.status] = (map[t.status] || 0) + 1; });
    return Object.entries(map);
  }, [teams]);

  return (
    <div style={PAGE}>
      {/* KPI Row */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <KPICard label="Teams" value={stats.totalTeams} icon="◆" color={colors.accent} sub="across 22 countries" />
        <KPICard label="Members" value={stats.totalMembers} icon="◉" color={colors.accent} sub="global community" />
        <KPICard label="Builders" value={stats.totalBuilders} icon="▲" color={colors.purple} sub="verified developers" />
        <KPICard label="Projects" value={stats.totalProjects} icon="★" color="#00D1FF" sub="shipped on Solana" />
        <KPICard label="Events" value={stats.totalEvents} icon="⬡" color={colors.warning} sub="upcoming activities" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Top Teams */}
        <div style={{ ...cardStyle, ...glowBox(colors.accent) }}>
          <div style={{ ...sectionHeader, marginBottom: 12 }}>Top Teams by Members</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {topTeams.map((t, i) => (
              <div key={t.id} style={{
                ...cardInnerStyle, display: "flex", alignItems: "center", gap: 10,
                cursor: "pointer",
              }}
                onClick={() => setSelectedTeam(t)}
              >
                <span style={{ fontSize: 10, color: colors.text.dim, fontFamily: fonts.mono, width: 20 }}>#{i + 1}</span>
                <img
                  src={`https://flagcdn.com/w40/${t.country.toLowerCase()}.png`}
                  alt={t.country} style={{ width: 24, height: 16, borderRadius: 2 }}
                  onError={(e) => { e.target.style.display = "none"; }}
                />
                <span style={{ flex: 1, fontSize: 12, color: colors.text.primary }}>{t.label}</span>
                <span style={{ fontSize: 11, fontFamily: fonts.mono, color: colors.accent }}>{t.members}</span>
                <StatusBadge status={t.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div style={{ ...cardStyle, ...glowBox(colors.warning) }}>
          <div style={{ ...sectionHeader, marginBottom: 12 }}>Upcoming Events</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {upcomingEvents.map((e) => {
              const team = teams.find((t) => t.id === e.teamId);
              return (
                <div key={e.id} style={{ ...cardInnerStyle, display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: colors.text.primary, fontWeight: 500 }}>{e.label}</div>
                    <div style={{ fontSize: 10, color: colors.text.muted, marginTop: 2 }}>
                      {e.date} · {e.time} · {e.location}
                    </div>
                  </div>
                  <StatusBadge status={e.type} />
                  {team && (
                    <img
                      src={`https://flagcdn.com/w40/${team.country.toLowerCase()}.png`}
                      alt={team.country} style={{ width: 20, height: 14, borderRadius: 2 }}
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Skill Distribution */}
        <div style={{ ...cardStyle, ...glowBox(colors.purple) }}>
          <div style={{ ...sectionHeader, marginBottom: 12 }}>Skill Distribution</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {skillDist.map(([skill, count]) => {
              const max = skillDist[0][1];
              return (
                <div key={skill} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 11, color: colors.text.secondary, width: 120, flexShrink: 0 }}>{skill}</span>
                  <div style={{ flex: 1, height: 6, background: colors.cardInner, borderRadius: 3, overflow: "hidden" }}>
                    <div style={{
                      width: `${(count / max) * 100}%`, height: "100%", borderRadius: 3,
                      background: `linear-gradient(90deg, ${colors.accent}, ${colors.purple})`,
                    }} />
                  </div>
                  <span style={{ fontSize: 10, fontFamily: fonts.mono, color: colors.text.muted, width: 24, textAlign: "right" }}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Status Breakdown + Recent Builders */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Status Breakdown */}
          <div style={{ ...cardStyle }}>
            <div style={{ ...sectionHeader, marginBottom: 12 }}>Team Status</div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {statusDist.map(([status, count]) => (
                <div key={status} style={{ ...cardInnerStyle, textAlign: "center", minWidth: 80, flex: 1 }}>
                  <div style={{ fontSize: 20, fontWeight: 700, fontFamily: fonts.mono, color: colors.accent }}>{count}</div>
                  <StatusBadge status={status} />
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div style={{ ...cardStyle, ...glowBox("#00D1FF") }}>
            <div style={{ ...sectionHeader, marginBottom: 12 }}>Projects</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {projects.map((p) => (
                <div key={p.id} style={{ ...cardInnerStyle, display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: colors.text.primary }}>{p.label}</div>
                    <div style={{ fontSize: 10, color: colors.text.muted, marginTop: 2 }}>{p.description.slice(0, 80)}...</div>
                  </div>
                  <div style={{ display: "flex", gap: 4 }}>
                    {p.tags.slice(0, 2).map((tag) => (
                      <span key={tag} style={{
                        fontSize: 9, padding: "1px 6px", borderRadius: 3,
                        background: `${colors.info}18`, color: colors.info, fontFamily: fonts.mono,
                      }}>{tag}</span>
                    ))}
                  </div>
                  <span style={{ fontSize: 10, color: colors.text.muted, fontFamily: fonts.mono }}>♥ {p.likes}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Team Detail */}
      {selectedTeam && (
        <div style={{
          position: "fixed", top: 0, right: 0, bottom: 0, width: 380,
          background: "rgba(3,0,20,0.95)", backdropFilter: "blur(16px)",
          borderLeft: `1px solid ${colors.border}`, zIndex: 200, padding: 24,
          overflowY: "auto",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: colors.text.primary }}>{selectedTeam.label}</div>
            <button
              onClick={() => setSelectedTeam(null)}
              style={{ background: "none", border: "none", color: colors.text.muted, cursor: "pointer", fontSize: 18 }}
            >×</button>
          </div>
          <img
            src={`https://flagcdn.com/w160/${selectedTeam.country.toLowerCase()}.png`}
            alt={selectedTeam.country}
            style={{ width: "100%", height: 80, objectFit: "cover", borderRadius: 8, marginBottom: 16 }}
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
            {[
              ["Members", selectedTeam.members, colors.accent],
              ["Builders", selectedTeam.builders, colors.purple],
              ["Rank", `#${selectedTeam.rank}`, colors.warning],
            ].map(([l, v, c]) => (
              <div key={l} style={{ ...cardInnerStyle, textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: c, fontFamily: fonts.mono }}>{v}</div>
                <div style={{ fontSize: 9, color: colors.text.muted, textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ ...sectionHeader, marginBottom: 8 }}>Builders</div>
          {builders.filter((b) => b.teamId === selectedTeam.id).map((b) => (
            <div key={b.id} style={{ ...cardInnerStyle, marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, color: colors.text.primary }}>{b.label}</span>
              <StatusBadge status={b.verified} />
              <span style={{ fontSize: 9, color: colors.text.dim, marginLeft: "auto" }}>{b.xHandle}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
