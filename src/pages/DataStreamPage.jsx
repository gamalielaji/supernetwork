import { useState, useEffect, useRef, useMemo } from "react";
import { useGraph } from "../context/GraphContext";
import { TYPE_META, REL_META } from "../data/schema";
import { colors, fonts, cardStyle, cardInnerStyle, sectionHeader, badgeStyle } from "../styles/theme";
import SearchBox from "../components/SearchBox";

const EVENT_TEMPLATES = [
  { verb: "joined", icon: "→", color: "#14F195" },
  { verb: "shipped", icon: "▲", color: "#00D1FF" },
  { verb: "attended", icon: "★", color: "#ffd740" },
  { verb: "earned skill", icon: "◎", color: "#ff80ab" },
  { verb: "collaborated with", icon: "◉", color: "#9945FF" },
  { verb: "won grant", icon: "$", color: "#69f0ae" },
  { verb: "completed bounty", icon: "⬡", color: "#ff6d00" },
  { verb: "ranked up", icon: "↑", color: "#14F195" },
  { verb: "hosted event", icon: "◆", color: "#ffd740" },
  { verb: "deployed", icon: "⚡", color: "#448aff" },
];

function generateEvent(builders, teams, projects, idx) {
  const template = EVENT_TEMPLATES[idx % EVENT_TEMPLATES.length];
  const builder = builders[idx % builders.length];
  const team = teams[idx % teams.length];
  const project = projects[idx % projects.length];

  const subjects = [builder?.label, team?.label, project?.label].filter(Boolean);
  const subject = subjects[idx % subjects.length] || "Unknown";
  const targets = [team?.label, project?.label, builder?.label].filter(Boolean);
  const target = targets[(idx + 1) % targets.length] || "";

  return {
    id: `ev_${idx}_${Date.now()}`,
    time: new Date(Date.now() - idx * 60000 * (1 + Math.random() * 5)),
    subject,
    verb: template.verb,
    target,
    icon: template.icon,
    color: template.color,
  };
}

export default function DataStreamPage() {
  const { builders, teams, projects } = useGraph();
  const [events, setEvents] = useState([]);
  const [paused, setPaused] = useState(false);
  const [search, setSearch] = useState("");
  const [filterVerb, setFilterVerb] = useState(null);
  const scrollRef = useRef(null);

  // Generate initial events
  useEffect(() => {
    const initial = Array.from({ length: 50 }, (_, i) => generateEvent(builders, teams, projects, i));
    setEvents(initial);
  }, [builders, teams, projects]);

  // Auto-generate new events
  useEffect(() => {
    if (paused) return;
    const iv = setInterval(() => {
      setEvents((prev) => {
        const next = generateEvent(builders, teams, projects, prev.length + Math.floor(Math.random() * 100));
        return [next, ...prev].slice(0, 200);
      });
    }, 3000);
    return () => clearInterval(iv);
  }, [paused, builders, teams, projects]);

  const filtered = useMemo(() => {
    let result = events;
    if (filterVerb) result = result.filter((e) => e.verb === filterVerb);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((e) =>
        e.subject.toLowerCase().includes(q) || e.target.toLowerCase().includes(q) || e.verb.toLowerCase().includes(q)
      );
    }
    return result;
  }, [events, filterVerb, search]);

  const verbCounts = useMemo(() => {
    const map = {};
    events.forEach((e) => { map[e.verb] = (map[e.verb] || 0) + 1; });
    return map;
  }, [events]);

  return (
    <div style={{ padding: "24px 32px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: colors.text.primary, fontFamily: fonts.mono }}>
            ⬡ Data Stream
          </div>
          <div style={{ fontSize: 11, color: colors.text.muted }}>
            Real-time ecosystem activity feed · {events.length} events
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={() => setPaused(!paused)} style={{
            padding: "6px 14px", fontSize: 11, fontFamily: fonts.mono, borderRadius: 6, cursor: "pointer",
            border: `1px solid ${paused ? colors.warning : colors.accent}`,
            background: paused ? `${colors.warning}15` : `${colors.accent}15`,
            color: paused ? colors.warning : colors.accent,
          }}>
            {paused ? "▶ Resume" : "❚❚ Pause"}
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 20 }}>
        {/* Sidebar filters */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <SearchBox value={search} onChange={setSearch} placeholder="Filter events..." />

          <div style={cardStyle}>
            <div style={{ ...sectionHeader, marginBottom: 8 }}>Event Types</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <div onClick={() => setFilterVerb(null)}
                style={{ ...cardInnerStyle, cursor: "pointer", fontSize: 11, color: !filterVerb ? colors.accent : colors.text.muted }}>
                All ({events.length})
              </div>
              {EVENT_TEMPLATES.map((t) => (
                <div key={t.verb} onClick={() => setFilterVerb(t.verb === filterVerb ? null : t.verb)}
                  style={{
                    ...cardInnerStyle, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                    borderColor: filterVerb === t.verb ? t.color + "40" : colors.borderDark,
                  }}>
                  <span style={{ color: t.color, fontSize: 12 }}>{t.icon}</span>
                  <span style={{ flex: 1, fontSize: 10, color: filterVerb === t.verb ? t.color : colors.text.muted }}>{t.verb}</span>
                  <span style={{ fontSize: 9, color: colors.text.dim, fontFamily: fonts.mono }}>{verbCounts[t.verb] || 0}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Event stream */}
        <div ref={scrollRef} style={{ ...cardStyle, maxHeight: "calc(100vh - 160px)", overflowY: "auto", padding: 0 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {filtered.map((ev, i) => (
            <div key={ev.id} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 16px",
              borderBottom: `1px solid ${colors.borderDark}`,
              animation: i === 0 ? "fadeIn 0.3s ease-out" : undefined,
            }}>
              <span style={{ fontSize: 16, color: ev.color, flexShrink: 0, width: 20, textAlign: "center" }}>{ev.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, color: colors.text.primary }}>
                  <span style={{ fontWeight: 600 }}>{ev.subject}</span>
                  <span style={{ color: colors.text.muted }}> {ev.verb} </span>
                  {ev.target && <span style={{ fontWeight: 500 }}>{ev.target}</span>}
                </div>
              </div>
              <span style={badgeStyle(ev.color)}>{ev.verb}</span>
              <span style={{ fontSize: 9, color: colors.text.dim, fontFamily: fonts.mono, flexShrink: 0 }}>
                {ev.time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
