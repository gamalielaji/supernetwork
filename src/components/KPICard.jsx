import { colors, fonts, cardStyle, glowBox } from "../styles/theme";

export default function KPICard({ label, value, icon, color = colors.accent, sub }) {
  return (
    <div style={{
      ...cardStyle, display: "flex", flexDirection: "column", gap: 8,
      minWidth: 160, flex: 1, ...glowBox(color),
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 10, color: colors.text.muted, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: fonts.mono }}>
          {label}
        </span>
        <span style={{ fontSize: 16, opacity: 0.6 }}>{icon}</span>
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, color, fontFamily: fonts.mono, lineHeight: 1 }}>
        {typeof value === "number" ? value.toLocaleString() : value}
      </div>
      {sub && <div style={{ fontSize: 10, color: colors.text.dim, fontFamily: fonts.mono }}>{sub}</div>}
    </div>
  );
}
