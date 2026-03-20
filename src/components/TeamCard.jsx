import { colors, fonts, cardStyle } from "../styles/theme";
import StatusBadge from "./StatusBadge";

export default function TeamCard({ team, onClick, compact = false }) {
  return (
    <div
      onClick={() => onClick?.(team)}
      style={{
        ...cardStyle, cursor: "pointer", display: "flex", gap: 12, alignItems: "center",
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = colors.cardHover; e.currentTarget.style.borderColor = colors.accent + "40"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = colors.card; e.currentTarget.style.borderColor = colors.border; }}
    >
      <img
        src={`https://flagcdn.com/w80/${team.country.toLowerCase()}.png`}
        alt={team.country}
        style={{ width: 32, height: 22, borderRadius: 3, objectFit: "cover" }}
        onError={(e) => { e.target.style.display = "none"; }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: colors.text.primary }}>{team.label}</span>
          <StatusBadge status={team.status} />
        </div>
        {!compact && (
          <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
            <span style={{ fontSize: 10, color: colors.text.muted, fontFamily: fonts.mono }}>
              <span style={{ color: colors.accent }}>{team.members}</span> members
            </span>
            <span style={{ fontSize: 10, color: colors.text.muted, fontFamily: fonts.mono }}>
              <span style={{ color: colors.purple }}>{team.builders}</span> builders
            </span>
            <span style={{ fontSize: 10, color: colors.text.dim, fontFamily: fonts.mono }}>
              Rank #{team.rank}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
