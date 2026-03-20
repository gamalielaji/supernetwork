import { useState, useMemo } from "react";
import { useGraph } from "../context/GraphContext";
import { colors, fonts, cardStyle, cardInnerStyle, sectionHeader, badgeStyle, glowBox } from "../styles/theme";
import SearchBox from "../components/SearchBox";

export default function KnowledgePage() {
  const { builders, teams, projects, skills } = useGraph();
  const [search, setSearch] = useState("");
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [view, setView] = useState("skills"); // skills | expertise | tech

  // Skill distribution
  const skillData = useMemo(() => {
    const map = {};
    builders.forEach((b) => {
      b.skills?.forEach((s) => {
        if (!map[s]) map[s] = { name: s, count: 0, builders: [], teams: new Set() };
        map[s].count++;
        map[s].builders.push(b);
        map[s].teams.add(b.teamId);
      });
    });
    return Object.values(map).sort((a, b) => b.count - a.count);
  }, [builders]);

  // Team expertise matrix
  const teamExpertise = useMemo(() => {
    const matrix = {};
    teams.forEach((t) => {
      matrix[t.id] = { team: t, skills: {} };
    });
    builders.forEach((b) => {
      if (!matrix[b.teamId]) return;
      b.skills?.forEach((s) => {
        matrix[b.teamId].skills[s] = (matrix[b.teamId].skills[s] || 0) + 1;
      });
    });
    return Object.values(matrix);
  }, [builders, teams]);

  // Project tech stacks
  const techStacks = useMemo(() => {
    return projects.map((p) => ({
      ...p, team: teams.find((t) => t.id === p.teamId),
    }));
  }, [projects, teams]);

  const filteredSkills = useMemo(() => {
    if (!search) return skillData;
    const q = search.toLowerCase();
    return skillData.filter((s) => s.name.toLowerCase().includes(q));
  }, [skillData, search]);

  // Cross-team knowledge paths (skills shared between teams)
  const knowledgePaths = useMemo(() => {
    const paths = [];
    const allSkills = [...new Set(builders.flatMap((b) => b.skills || []))];
    allSkills.forEach((skill) => {
      const teamIds = [...new Set(builders.filter((b) => b.skills?.includes(skill)).map((b) => b.teamId))];
      if (teamIds.length >= 2) {
        for (let i = 0; i < teamIds.length; i++) {
          for (let j = i + 1; j < teamIds.length; j++) {
            const t1 = teams.find((t) => t.id === teamIds[i]);
            const t2 = teams.find((t) => t.id === teamIds[j]);
            if (t1 && t2) paths.push({ skill, from: t1, to: t2 });
          }
        }
      }
    });
    return paths.slice(0, 30);
  }, [builders, teams]);

  return (
    <div style={{ padding: "24px 32px", maxWidth: 1400, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: colors.text.primary, fontFamily: fonts.mono }}>
            ✦ Knowledge Graph
          </div>
          <div style={{ fontSize: 11, color: colors.text.muted }}>
            Skill taxonomy, builder expertise, and cross-team knowledge paths
          </div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {["skills", "expertise", "tech", "paths"].map((v) => (
            <button key={v} onClick={() => setView(v)} style={{
              padding: "6px 14px", fontSize: 11, fontFamily: fonts.mono, borderRadius: 6, cursor: "pointer",
              border: `1px solid ${view === v ? colors.accent : colors.border}`,
              background: view === v ? `${colors.accent}15` : "transparent",
              color: view === v ? colors.accent : colors.text.muted,
              textTransform: "capitalize",
            }}>{v}</button>
          ))}
        </div>
      </div>

      {/* Skills View */}
      {view === "skills" && (
        <div>
          <SearchBox value={search} onChange={setSearch} placeholder="Search skills..." />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12, marginTop: 16 }}>
            {filteredSkills.map((sk) => (
              <div key={sk.name} onClick={() => setSelectedSkill(selectedSkill?.name === sk.name ? null : sk)}
                style={{
                  ...cardStyle, cursor: "pointer", transition: "all 0.2s",
                  borderColor: selectedSkill?.name === sk.name ? colors.accent + "60" : colors.border,
                  ...(selectedSkill?.name === sk.name ? glowBox(colors.accent) : {}),
                }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: colors.text.primary }}>{sk.name}</span>
                  <span style={{ fontSize: 18, fontWeight: 700, color: colors.accent, fontFamily: fonts.mono }}>{sk.count}</span>
                </div>
                <div style={{ height: 4, background: colors.cardInner, borderRadius: 2, overflow: "hidden", marginBottom: 8 }}>
                  <div style={{
                    width: `${(sk.count / (skillData[0]?.count || 1)) * 100}%`, height: "100%", borderRadius: 2,
                    background: `linear-gradient(90deg, ${colors.accent}, ${colors.purple})`,
                  }} />
                </div>
                <div style={{ fontSize: 10, color: colors.text.muted }}>
                  {sk.teams.size} teams · {sk.count} builders
                </div>
                {selectedSkill?.name === sk.name && (
                  <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 3 }}>
                    {sk.builders.slice(0, 6).map((b) => (
                      <div key={b.id} style={{ ...cardInnerStyle, display: "flex", alignItems: "center", gap: 6, fontSize: 10 }}>
                        <span style={{ color: colors.text.primary }}>{b.label}</span>
                        <span style={{ marginLeft: "auto", color: colors.text.dim }}>{b.xHandle}</span>
                      </div>
                    ))}
                    {sk.builders.length > 6 && (
                      <div style={{ fontSize: 9, color: colors.text.dim, textAlign: "center" }}>+{sk.builders.length - 6} more</div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expertise Matrix */}
      {view === "expertise" && (
        <div style={{ overflowX: "auto" }}>
          <div style={{ ...cardStyle, minWidth: 800 }}>
            <div style={{ ...sectionHeader, marginBottom: 12 }}>Team × Skill Expertise Matrix</div>
            <div style={{ display: "grid", gridTemplateColumns: `180px repeat(${skillData.length}, 1fr)`, gap: 2 }}>
              <div />
              {skillData.map((s) => (
                <div key={s.name} style={{ fontSize: 8, color: colors.text.muted, textAlign: "center", transform: "rotate(-45deg)", transformOrigin: "bottom left", height: 60 }}>
                  {s.name}
                </div>
              ))}
              {teamExpertise.map(({ team, skills: sk }) => (
                <div key={team.id} style={{ display: "contents" }}>
                  <div style={{ fontSize: 10, color: colors.text.primary, display: "flex", alignItems: "center", gap: 4, padding: "4px 0" }}>
                    <img src={`https://flagcdn.com/w20/${team.country.toLowerCase()}.png`} alt="" style={{ width: 16, height: 11, borderRadius: 1 }}
                      onError={(e) => { e.target.style.display = "none"; }} />
                    {team.label.replace("Superteam ", "")}
                  </div>
                  {skillData.map((s) => {
                    const count = sk[s.name] || 0;
                    const intensity = count / (skillData[0]?.count || 1);
                    return (
                      <div key={s.name} style={{
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: count > 0 ? `rgba(20,241,149,${Math.min(intensity * 3, 0.4)})` : colors.cardInner,
                        borderRadius: 2, fontSize: 8, fontFamily: fonts.mono, color: count > 0 ? colors.accent : colors.text.dim, padding: 2,
                      }}>
                        {count > 0 ? count : "·"}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tech Stacks */}
      {view === "tech" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {techStacks.map((p) => (
            <div key={p.id} style={cardStyle}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: colors.text.primary }}>{p.label}</span>
                {p.team && (
                  <img src={`https://flagcdn.com/w20/${p.team.country.toLowerCase()}.png`} alt="" style={{ width: 16, height: 11, borderRadius: 1 }}
                    onError={(e) => { e.target.style.display = "none"; }} />
                )}
              </div>
              <div style={{ fontSize: 11, color: colors.text.secondary, marginBottom: 8, lineHeight: 1.5 }}>{p.description}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {p.tags.map((t) => (
                  <span key={t} style={{ ...badgeStyle(colors.info), fontSize: 9 }}>{t}</span>
                ))}
              </div>
              {p.grants?.length > 0 && (
                <div style={{ marginTop: 6, display: "flex", gap: 4 }}>
                  {p.grants.map((g) => (
                    <span key={g} style={{ ...badgeStyle(colors.accent), fontSize: 8 }}>$ {g}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Knowledge Paths */}
      {view === "paths" && (
        <div style={cardStyle}>
          <div style={{ ...sectionHeader, marginBottom: 12 }}>Cross-Team Knowledge Transfer Paths</div>
          <div style={{ fontSize: 10, color: colors.text.muted, marginBottom: 12 }}>
            Skills shared between teams enable collaboration and knowledge exchange.
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {knowledgePaths.map((p, i) => (
              <div key={i} style={{ ...cardInnerStyle, display: "flex", alignItems: "center", gap: 8 }}>
                <img src={`https://flagcdn.com/w20/${p.from.country.toLowerCase()}.png`} alt="" style={{ width: 16, height: 11, borderRadius: 1 }}
                  onError={(e) => { e.target.style.display = "none"; }} />
                <span style={{ fontSize: 10, color: colors.text.primary }}>{p.from.label.replace("Superteam ", "")}</span>
                <span style={{ fontSize: 10, color: colors.accent }}>⟷</span>
                <span style={{ fontSize: 10, color: colors.text.primary }}>{p.to.label.replace("Superteam ", "")}</span>
                <img src={`https://flagcdn.com/w20/${p.to.country.toLowerCase()}.png`} alt="" style={{ width: 16, height: 11, borderRadius: 1 }}
                  onError={(e) => { e.target.style.display = "none"; }} />
                <span style={{ marginLeft: "auto", ...badgeStyle(colors.purple), fontSize: 8 }}>{p.skill}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
