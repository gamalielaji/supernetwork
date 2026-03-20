import { useState, useMemo } from "react";
import { useGraph } from "../context/GraphContext";
import { colors, fonts, cardStyle, cardInnerStyle, sectionHeader, badgeStyle, glowBox } from "../styles/theme";
import SearchBox from "../components/SearchBox";
import StatusBadge from "../components/StatusBadge";

const TABS = ["directory", "projects", "skills", "industry"];

export default function MembersPage() {
  const { builders, teams, projects } = useGraph();
  const [search, setSearch] = useState("");
  const [filterTeam, setFilterTeam] = useState(null);
  const [filterSkill, setFilterSkill] = useState(null);
  const [filterIndustry, setFilterIndustry] = useState(null);
  const [filterVerified, setFilterVerified] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [activeTab, setActiveTab] = useState("directory");
  const [sortBy, setSortBy] = useState("reputation"); // reputation, contributions, experience

  // All unique skills/industries
  const allSkills = useMemo(() => [...new Set(builders.flatMap((b) => b.skills || []))].sort(), [builders]);
  const allIndustries = useMemo(() => [...new Set(builders.map((b) => b.industry).filter(Boolean))].sort(), [builders]);

  // Filtered builders
  const filtered = useMemo(() => {
    let result = builders;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((b) =>
        b.label.toLowerCase().includes(q) ||
        b.role?.toLowerCase().includes(q) ||
        b.industry?.toLowerCase().includes(q) ||
        b.skills?.some((s) => s.toLowerCase().includes(q))
      );
    }
    if (filterTeam) result = result.filter((b) => b.teamId === filterTeam);
    if (filterSkill) result = result.filter((b) => b.skills?.includes(filterSkill));
    if (filterIndustry) result = result.filter((b) => b.industry === filterIndustry);
    if (filterVerified) result = result.filter((b) => b.verified === filterVerified);

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === "reputation") return (b.reputation || 0) - (a.reputation || 0);
      if (sortBy === "contributions") return (b.contributions || 0) - (a.contributions || 0);
      if (sortBy === "experience") return (b.experience || 0) - (a.experience || 0);
      return 0;
    });
    return result;
  }, [builders, search, filterTeam, filterSkill, filterIndustry, filterVerified, sortBy]);

  // Member's network connections (shared skills)
  const memberNetwork = useMemo(() => {
    if (!selectedMember) return [];
    const mySkills = new Set(selectedMember.skills || []);
    return builders
      .filter((b) => b.id !== selectedMember.id && b.skills?.some((s) => mySkills.has(s)))
      .map((b) => {
        const shared = b.skills.filter((s) => mySkills.has(s));
        const team = teams.find((t) => t.id === b.teamId);
        return { ...b, sharedSkills: shared, teamLabel: team?.label || "", teamCountry: team?.country || "" };
      })
      .sort((a, b) => b.sharedSkills.length - a.sharedSkills.length)
      .slice(0, 15);
  }, [selectedMember, builders, teams]);

  // Member's projects
  const memberProjects = useMemo(() => {
    if (!selectedMember) return [];
    return projects.filter((p) => p.teamId === selectedMember.teamId);
  }, [selectedMember, projects]);

  const getTeam = (teamId) => teams.find((t) => t.id === teamId);

  // Skill leaderboard
  const skillLeaderboard = useMemo(() => {
    const map = {};
    builders.forEach((b) => {
      b.skills?.forEach((s) => {
        if (!map[s]) map[s] = { skill: s, count: 0, topBuilders: [] };
        map[s].count++;
        if (map[s].topBuilders.length < 5) map[s].topBuilders.push(b);
      });
    });
    return Object.values(map).sort((a, b) => b.count - a.count);
  }, [builders]);

  // Industry breakdown
  const industryBreakdown = useMemo(() => {
    const map = {};
    builders.forEach((b) => {
      if (!b.industry) return;
      if (!map[b.industry]) map[b.industry] = { industry: b.industry, count: 0, builders: [] };
      map[b.industry].count++;
      if (map[b.industry].builders.length < 6) map[b.industry].builders.push(b);
    });
    return Object.values(map).sort((a, b) => b.count - a.count);
  }, [builders]);

  // Project contributions by builders
  const projectContributions = useMemo(() => {
    return projects.map((p) => {
      const team = teams.find((t) => t.id === p.teamId);
      const teamBuilders = builders.filter((b) => b.teamId === p.teamId);
      return { ...p, team, teamBuilders };
    });
  }, [projects, teams, builders]);

  return (
    <div style={{ padding: "24px 32px", maxWidth: 1400, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: colors.text.primary, fontFamily: fonts.mono }}>
            ◈ Members
          </div>
          <div style={{ fontSize: 11, color: colors.text.muted }}>
            {builders.length} builders across {teams.length} Superteams · Profiles, skills, industry, and network
          </div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {TABS.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: "6px 14px", fontSize: 11, fontFamily: fonts.mono, borderRadius: 6, cursor: "pointer",
              borderWidth: 1, borderStyle: "solid",
              borderColor: activeTab === tab ? colors.accent : colors.border,
              background: activeTab === tab ? `${colors.accent}15` : "transparent",
              color: activeTab === tab ? colors.accent : colors.text.muted,
              textTransform: "capitalize",
            }}>{tab}</button>
          ))}
        </div>
      </div>

      {/* ─── Directory Tab ─── */}
      {activeTab === "directory" && (
        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 20 }}>
          {/* Filters sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <SearchBox value={search} onChange={setSearch} placeholder="Search name, role, skill..." />

            {/* Sort */}
            <div style={cardStyle}>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>Sort By</div>
              <div style={{ display: "flex", gap: 4 }}>
                {["reputation", "contributions", "experience"].map((s) => (
                  <button key={s} onClick={() => setSortBy(s)} style={{
                    flex: 1, padding: "4px 6px", fontSize: 9, fontFamily: fonts.mono, borderRadius: 4, cursor: "pointer",
                    borderWidth: 1, borderStyle: "solid",
                    borderColor: sortBy === s ? colors.accent : colors.border,
                    background: sortBy === s ? `${colors.accent}15` : "transparent",
                    color: sortBy === s ? colors.accent : colors.text.muted,
                    textTransform: "capitalize",
                  }}>{s}</button>
                ))}
              </div>
            </div>

            {/* Team filter */}
            <div style={cardStyle}>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>Team</div>
              <div style={{ maxHeight: 200, overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 }}>
                <div onClick={() => setFilterTeam(null)}
                  style={{ ...cardInnerStyle, cursor: "pointer", fontSize: 10, color: !filterTeam ? colors.accent : colors.text.muted }}>
                  All Teams ({builders.length})
                </div>
                {teams.slice(0, 12).map((t) => (
                  <div key={t.id} onClick={() => setFilterTeam(filterTeam === t.id ? null : t.id)}
                    style={{
                      ...cardInnerStyle, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                      borderColor: filterTeam === t.id ? `${colors.accent}40` : undefined,
                    }}>
                    <img src={`https://flagcdn.com/w20/${t.country.toLowerCase()}.png`} alt=""
                      style={{ width: 14, height: 10, borderRadius: 1 }} onError={(e) => { e.target.style.display = "none"; }} />
                    <span style={{ flex: 1, fontSize: 10, color: filterTeam === t.id ? colors.accent : colors.text.muted }}>
                      {t.label.replace("Superteam ", "")}
                    </span>
                    <span style={{ fontSize: 9, color: colors.text.dim, fontFamily: fonts.mono }}>
                      {builders.filter((b) => b.teamId === t.id).length}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill filter */}
            <div style={cardStyle}>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>Skill</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                {allSkills.map((s) => (
                  <button key={s} onClick={() => setFilterSkill(filterSkill === s ? null : s)} style={{
                    padding: "2px 6px", fontSize: 9, fontFamily: fonts.mono, borderRadius: 3, cursor: "pointer",
                    borderWidth: 1, borderStyle: "solid",
                    borderColor: filterSkill === s ? colors.purple : colors.border,
                    background: filterSkill === s ? `${colors.purple}15` : "transparent",
                    color: filterSkill === s ? colors.purple : colors.text.dim,
                  }}>{s}</button>
                ))}
              </div>
            </div>

            {/* Industry filter */}
            <div style={cardStyle}>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>Industry</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                {allIndustries.slice(0, 8).map((ind) => (
                  <button key={ind} onClick={() => setFilterIndustry(filterIndustry === ind ? null : ind)} style={{
                    padding: "2px 6px", fontSize: 8, fontFamily: fonts.mono, borderRadius: 3, cursor: "pointer",
                    borderWidth: 1, borderStyle: "solid",
                    borderColor: filterIndustry === ind ? colors.warning : colors.border,
                    background: filterIndustry === ind ? `${colors.warning}15` : "transparent",
                    color: filterIndustry === ind ? colors.warning : colors.text.dim,
                  }}>{ind}</button>
                ))}
              </div>
            </div>

            {/* Verification filter */}
            <div style={cardStyle}>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>Verification</div>
              <div style={{ display: "flex", gap: 4 }}>
                {[null, "verified", "pending"].map((v) => (
                  <button key={String(v)} onClick={() => setFilterVerified(v)} style={{
                    flex: 1, padding: "4px 6px", fontSize: 9, fontFamily: fonts.mono, borderRadius: 3, cursor: "pointer",
                    borderWidth: 1, borderStyle: "solid",
                    borderColor: filterVerified === v ? colors.accent : colors.border,
                    background: filterVerified === v ? `${colors.accent}15` : "transparent",
                    color: filterVerified === v ? colors.accent : colors.text.dim,
                  }}>{v || "All"}</button>
                ))}
              </div>
            </div>

            <div style={{ fontSize: 10, color: colors.text.dim, fontFamily: fonts.mono, padding: "4px 0" }}>
              Showing {filtered.length} of {builders.length}
            </div>
          </div>

          {/* Member grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12, alignContent: "start" }}>
            {filtered.map((b) => {
              const team = getTeam(b.teamId);
              return (
                <div key={b.id} onClick={() => setSelectedMember(b)}
                  style={{
                    ...cardStyle, cursor: "pointer", transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = colors.accent + "40"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = colors.border; }}
                >
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    {/* Avatar */}
                    <div style={{
                      width: 48, height: 48, borderRadius: "50%", flexShrink: 0,
                      background: `linear-gradient(135deg, ${colors.accent}40, ${colors.purple}40)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18, fontWeight: 700, color: colors.text.primary,
                    }}>
                      {b.label.charAt(0)}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      {/* Name + badges */}
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: colors.text.primary }}>{b.label}</span>
                        <StatusBadge status={b.verified} />
                        {b.availableForHire && (
                          <span style={{ fontSize: 8, padding: "1px 5px", borderRadius: 3, background: `${colors.accent}18`, color: colors.accent }}>
                            Open to work
                          </span>
                        )}
                      </div>

                      {/* Role */}
                      <div style={{ fontSize: 11, color: colors.accent, fontWeight: 500, marginBottom: 2 }}>{b.role}</div>

                      {/* Team + Industry */}
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                        {team && (
                          <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                            <img src={`https://flagcdn.com/w20/${team.country.toLowerCase()}.png`} alt=""
                              style={{ width: 14, height: 10, borderRadius: 1 }} onError={(e) => { e.target.style.display = "none"; }} />
                            <span style={{ fontSize: 9, color: colors.text.muted }}>{team.label.replace("Superteam ", "")}</span>
                          </div>
                        )}
                        {b.industry && (
                          <span style={{ fontSize: 8, padding: "1px 5px", borderRadius: 2, background: `${colors.warning}12`, color: colors.warning }}>
                            {b.industry}
                          </span>
                        )}
                      </div>

                      {/* Skills */}
                      <div style={{ display: "flex", gap: 3, flexWrap: "wrap", marginBottom: 6 }}>
                        {b.skills?.map((s) => (
                          <span key={s} style={{
                            fontSize: 9, padding: "1px 6px", borderRadius: 3,
                            background: `${colors.purple}15`, color: colors.purple, fontFamily: fonts.mono,
                          }}>{s}</span>
                        ))}
                      </div>

                      {/* Stats row */}
                      <div style={{ display: "flex", gap: 12, fontSize: 9, color: colors.text.dim, fontFamily: fonts.mono }}>
                        <span><span style={{ color: colors.accent }}>{b.reputation}</span> rep</span>
                        <span><span style={{ color: colors.purple }}>{b.contributions}</span> commits</span>
                        <span>{b.experience}y exp</span>
                        <span>{b.endorsements} endorsements</span>
                        {b.agents?.length > 0 && <span><span style={{ color: "#69f0ae" }}>{b.agents.length}</span> agents</span>}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── Skills Tab ─── */}
      {activeTab === "skills" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 12 }}>
          {skillLeaderboard.map((sk) => (
            <div key={sk.skill} style={cardStyle}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: colors.text.primary }}>{sk.skill}</span>
                <span style={{ fontSize: 18, fontWeight: 700, color: colors.purple, fontFamily: fonts.mono }}>{sk.count}</span>
              </div>
              <div style={{ height: 4, background: colors.cardInner, borderRadius: 2, overflow: "hidden", marginBottom: 10 }}>
                <div style={{
                  width: `${(sk.count / skillLeaderboard[0].count) * 100}%`, height: "100%",
                  background: `linear-gradient(90deg, ${colors.accent}, ${colors.purple})`, borderRadius: 2,
                }} />
              </div>
              <div style={{ ...sectionHeader, marginBottom: 6 }}>Top Builders</div>
              {sk.topBuilders.map((b) => {
                const team = getTeam(b.teamId);
                return (
                  <div key={b.id} onClick={() => setSelectedMember(b)}
                    style={{ ...cardInnerStyle, marginBottom: 3, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: "50%",
                      background: `linear-gradient(135deg, ${colors.accent}30, ${colors.purple}30)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 9, fontWeight: 600, color: colors.text.primary, flexShrink: 0,
                    }}>{b.label.charAt(0)}</div>
                    <span style={{ flex: 1, fontSize: 10, color: colors.text.primary }}>{b.label}</span>
                    {team && <img src={`https://flagcdn.com/w16/${team.country.toLowerCase()}.png`} alt=""
                      style={{ width: 12, height: 8, borderRadius: 1 }} onError={(e) => { e.target.style.display = "none"; }} />}
                    <span style={{ fontSize: 9, color: colors.text.dim }}>{b.role?.split(" ")[0]}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* ─── Industry Tab ─── */}
      {activeTab === "industry" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 12 }}>
          {industryBreakdown.map((ind) => (
            <div key={ind.industry} style={{ ...cardStyle, ...glowBox(colors.warning) }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: colors.text.primary }}>{ind.industry}</span>
                <span style={{ fontSize: 18, fontWeight: 700, color: colors.warning, fontFamily: fonts.mono }}>{ind.count}</span>
              </div>
              <div style={{ height: 4, background: colors.cardInner, borderRadius: 2, overflow: "hidden", marginBottom: 10 }}>
                <div style={{
                  width: `${(ind.count / industryBreakdown[0].count) * 100}%`, height: "100%",
                  background: `linear-gradient(90deg, ${colors.warning}, ${colors.accent})`, borderRadius: 2,
                }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {ind.builders.map((b) => {
                  const team = getTeam(b.teamId);
                  return (
                    <div key={b.id} onClick={() => setSelectedMember(b)}
                      style={{ ...cardInnerStyle, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{
                        width: 22, height: 22, borderRadius: "50%",
                        background: `linear-gradient(135deg, ${colors.accent}30, ${colors.purple}30)`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 9, fontWeight: 600, color: colors.text.primary, flexShrink: 0,
                      }}>{b.label.charAt(0)}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 10, color: colors.text.primary }}>{b.label}</div>
                        <div style={{ fontSize: 8, color: colors.text.dim }}>{b.role}</div>
                      </div>
                      {team && <img src={`https://flagcdn.com/w16/${team.country.toLowerCase()}.png`} alt=""
                        style={{ width: 12, height: 8, borderRadius: 1 }} onError={(e) => { e.target.style.display = "none"; }} />}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─── Projects Tab ─── */}
      {activeTab === "projects" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))", gap: 12 }}>
          {projectContributions.map((p) => (
            <div key={p.id} style={{ ...cardStyle, ...glowBox("#00D1FF") }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 15, fontWeight: 700, color: colors.text.primary }}>{p.label}</span>
                {p.team && <img src={`https://flagcdn.com/w20/${p.team.country.toLowerCase()}.png`} alt=""
                  style={{ width: 16, height: 11, borderRadius: 1 }} onError={(e) => { e.target.style.display = "none"; }} />}
                <span style={{ marginLeft: "auto", fontSize: 10, color: colors.text.muted, fontFamily: fonts.mono }}>♥ {p.likes}</span>
              </div>
              <div style={{ fontSize: 11, color: colors.text.secondary, lineHeight: 1.5, marginBottom: 8 }}>{p.description}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 10 }}>
                {p.tags.map((t) => (
                  <span key={t} style={badgeStyle(colors.info)}>{t}</span>
                ))}
                {p.grants?.map((g) => (
                  <span key={g} style={badgeStyle(colors.accent)}>$ {g}</span>
                ))}
              </div>
              <div style={{ ...sectionHeader, marginBottom: 6 }}>Team ({p.teamBuilders.length} builders)</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {p.teamBuilders.map((b) => (
                  <div key={b.id} onClick={() => setSelectedMember(b)}
                    style={{
                      ...cardInnerStyle, cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
                      padding: "4px 8px",
                    }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: "50%",
                      background: `linear-gradient(135deg, ${colors.accent}30, ${colors.purple}30)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 8, fontWeight: 600, color: colors.text.primary,
                    }}>{b.label.charAt(0)}</div>
                    <span style={{ fontSize: 9, color: colors.text.primary }}>{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─── Member Detail Panel ─── */}
      {selectedMember && (
        <div style={{
          position: "fixed", top: 56, right: 0, bottom: 0, width: 440, zIndex: 50,
          background: "rgba(3,0,20,0.97)", backdropFilter: "blur(20px)",
          borderLeft: `1px solid ${colors.border}`, overflowY: "auto", padding: 24,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            <span style={{ fontSize: 10, color: colors.text.dim, fontFamily: fonts.mono }}>MEMBER PROFILE</span>
            <button onClick={() => setSelectedMember(null)}
              style={{ background: "none", border: "none", color: colors.text.muted, cursor: "pointer", fontSize: 18 }}>×</button>
          </div>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%", margin: "0 auto 12px",
              background: `linear-gradient(135deg, ${colors.accent}, ${colors.purple})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 28, fontWeight: 700, color: "#fff",
              ...glowBox(colors.accent),
            }}>
              {selectedMember.label.charAt(0)}
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: colors.text.primary }}>{selectedMember.label}</div>
            <div style={{ fontSize: 12, color: colors.accent, fontWeight: 500, marginTop: 2 }}>{selectedMember.role}</div>
            <div style={{ fontSize: 11, color: colors.text.muted, marginTop: 2 }}>{selectedMember.xHandle}</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              <StatusBadge status={selectedMember.verified} />
              {(() => {
                const team = getTeam(selectedMember.teamId);
                return team ? (
                  <span style={badgeStyle(colors.accent)}>{team.label}</span>
                ) : null;
              })()}
              {selectedMember.industry && <span style={badgeStyle(colors.warning)}>{selectedMember.industry}</span>}
              {selectedMember.availableForHire && <span style={badgeStyle(colors.accent)}>Open to work</span>}
            </div>
          </div>

          {/* Bio */}
          {selectedMember.bio && (
            <div style={{ ...cardInnerStyle, marginBottom: 16, fontSize: 11, color: colors.text.secondary, lineHeight: 1.6 }}>
              {selectedMember.bio}
            </div>
          )}

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 20 }}>
            {[
              ["Rep", selectedMember.reputation, colors.accent],
              ["Commits", selectedMember.contributions, colors.purple],
              ["Exp", `${selectedMember.experience}y`, colors.info],
              ["Endorse", selectedMember.endorsements, colors.warning],
            ].map(([l, v, c]) => (
              <div key={l} style={{ ...cardInnerStyle, textAlign: "center" }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: c, fontFamily: fonts.mono }}>{v}</div>
                <div style={{ fontSize: 8, color: colors.text.dim, textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div style={{ ...sectionHeader, marginBottom: 8 }}>Skills</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
            {selectedMember.skills?.map((s) => (
              <span key={s} style={{
                fontSize: 11, padding: "4px 10px", borderRadius: 6,
                background: `${colors.purple}18`, color: colors.purple,
                fontFamily: fonts.mono, fontWeight: 500,
              }}>{s}</span>
            ))}
          </div>

          {/* CV Section */}
          <div style={{ ...sectionHeader, marginBottom: 8 }}>CV & Background</div>
          <div style={{ ...cardInnerStyle, marginBottom: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", marginBottom: 2 }}>Education</div>
                <div style={{ fontSize: 11, color: colors.text.primary }}>{selectedMember.education}</div>
              </div>
              <div>
                <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", marginBottom: 2 }}>Experience</div>
                <div style={{ fontSize: 11, color: colors.text.primary }}>{selectedMember.experience} years in Web3</div>
              </div>
              <div>
                <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", marginBottom: 2 }}>Languages</div>
                <div style={{ fontSize: 11, color: colors.text.primary }}>{selectedMember.languages?.join(", ")}</div>
              </div>
              <div>
                <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", marginBottom: 2 }}>Joined</div>
                <div style={{ fontSize: 11, color: colors.text.primary }}>{selectedMember.joinedAt}</div>
              </div>
            </div>
            {selectedMember.certifications?.length > 0 && (
              <div style={{ marginTop: 10 }}>
                <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase", marginBottom: 4 }}>Certifications</div>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {selectedMember.certifications.map((c) => (
                    <span key={c} style={badgeStyle(colors.accent)}>{c}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Links */}
          <div style={{ ...sectionHeader, marginBottom: 8 }}>Links</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            <span style={{ ...cardInnerStyle, fontSize: 10, color: colors.info, display: "flex", alignItems: "center", gap: 4, padding: "4px 10px" }}>
              ◆ {selectedMember.github}
            </span>
            <span style={{ ...cardInnerStyle, fontSize: 10, color: colors.info, display: "flex", alignItems: "center", gap: 4, padding: "4px 10px" }}>
              ◉ {selectedMember.linkedin}
            </span>
            {selectedMember.website && (
              <span style={{ ...cardInnerStyle, fontSize: 10, color: colors.accent, display: "flex", alignItems: "center", gap: 4, padding: "4px 10px" }}>
                ◎ {selectedMember.website}
              </span>
            )}
          </div>

          {/* Agent Swarm */}
          {selectedMember.agents?.length > 0 && (
            <>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>
                Agent Swarm ({selectedMember.agents.length} agents)
              </div>
              <div style={{ fontSize: 10, color: colors.text.dim, marginBottom: 8 }}>
                AI agents augmenting this builder's workflow
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
                {selectedMember.agents.map((agent) => {
                  const statusColor = { online: "#69f0ae", busy: "#ffd740", idle: "#78909c", offline: "#616161" }[agent.status] || "#78909c";
                  return (
                    <div key={agent.id} style={{
                      ...cardInnerStyle, display: "flex", flexDirection: "column", gap: 6,
                      borderColor: agent.status === "online" ? `${statusColor}30` : undefined,
                    }}>
                      {/* Agent header */}
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{
                          width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 16, borderRadius: 6, background: `${statusColor}15`,
                        }}>{agent.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ fontSize: 11, fontWeight: 600, color: colors.text.primary }}>{agent.name}</span>
                            <span style={{
                              width: 6, height: 6, borderRadius: "50%", background: statusColor,
                              boxShadow: agent.status === "online" ? `0 0 6px ${statusColor}` : "none",
                            }} />
                            <span style={{ fontSize: 8, color: statusColor, fontFamily: fonts.mono }}>{agent.status}</span>
                          </div>
                          <div style={{ fontSize: 9, color: colors.text.muted, marginTop: 1 }}>{agent.desc}</div>
                        </div>
                      </div>

                      {/* Capabilities */}
                      <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                        {agent.capabilities.map((cap) => (
                          <span key={cap} style={{
                            fontSize: 8, padding: "1px 5px", borderRadius: 3,
                            background: `${colors.accent}12`, color: colors.accent,
                            fontFamily: fonts.mono,
                          }}>{cap}</span>
                        ))}
                      </div>

                      {/* Agent meta */}
                      <div style={{ display: "flex", gap: 12, fontSize: 9, color: colors.text.dim, fontFamily: fonts.mono }}>
                        <span>Model: <span style={{ color: colors.purple }}>{agent.model}</span></span>
                        <span>Framework: <span style={{ color: colors.info }}>{agent.framework}</span></span>
                        <span><span style={{ color: colors.accent }}>{agent.tasksCompleted}</span> tasks</span>
                        <span>Uptime: {agent.uptime}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* Network */}
          <div style={{ ...sectionHeader, marginBottom: 8 }}>
            Industry Network ({memberNetwork.length} connections)
          </div>
          <div style={{ fontSize: 10, color: colors.text.dim, marginBottom: 8 }}>
            Builders with shared skills across Superteams
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 16 }}>
            {memberNetwork.map((bn) => (
              <div key={bn.id} onClick={() => setSelectedMember(bn)}
                style={{ ...cardInnerStyle, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 26, height: 26, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${colors.accent}40, ${colors.purple}40)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 10, fontWeight: 600, color: colors.text.primary, flexShrink: 0,
                }}>{bn.label.charAt(0)}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, color: colors.text.primary, fontWeight: 500 }}>{bn.label}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 1 }}>
                    {bn.teamCountry && (
                      <img src={`https://flagcdn.com/w16/${bn.teamCountry.toLowerCase()}.png`} alt=""
                        style={{ width: 12, height: 8, borderRadius: 1 }} onError={(e) => { e.target.style.display = "none"; }} />
                    )}
                    <span style={{ fontSize: 8, color: colors.text.muted }}>{bn.teamLabel.replace("Superteam ", "")}</span>
                    <span style={{ fontSize: 8, color: colors.text.dim }}>· {bn.role?.split(" ")[0]}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 2, flexShrink: 0 }}>
                  {bn.sharedSkills.map((s) => (
                    <span key={s} style={{ fontSize: 7, padding: "1px 4px", borderRadius: 2, background: `${colors.accent}18`, color: colors.accent }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Projects */}
          {memberProjects.length > 0 && (
            <>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>Team Projects</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {memberProjects.map((p) => (
                  <div key={p.id} style={cardInnerStyle}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: colors.text.primary }}>{p.label}</div>
                    <div style={{ fontSize: 9, color: colors.text.muted, marginTop: 2 }}>{p.description.slice(0, 80)}...</div>
                    <div style={{ display: "flex", gap: 3, marginTop: 4 }}>
                      {p.tags.map((t) => (
                        <span key={t} style={{ fontSize: 7, padding: "1px 4px", borderRadius: 2, background: `${colors.info}18`, color: colors.info }}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
