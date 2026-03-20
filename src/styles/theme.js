/*
═══════════════════════════════════════════════════════════════════════════════
  SUPERNETWORK — SHARED THEME
  Superteam-branded cyberpunk aesthetic
═══════════════════════════════════════════════════════════════════════════════
*/

export const colors = {
  bg: "#030014",
  card: "rgba(255,255,255,0.02)",
  cardHover: "rgba(255,255,255,0.04)",
  cardInner: "rgba(255,255,255,0.015)",
  border: "rgba(255,255,255,0.08)",
  borderLight: "rgba(255,255,255,0.12)",
  borderDark: "rgba(255,255,255,0.04)",
  text: {
    primary: "#e2e8f0",
    secondary: "#94a3b8",
    muted: "#64748b",
    dim: "#475569",
  },
  accent: "#14F195",       // Superteam mint green
  accentAlt: "#9945FF",    // Solana purple
  success: "#14F195",
  warning: "#ffd740",
  danger: "#ff5252",
  info: "#448aff",
  purple: "#9945FF",
  gradient: "linear-gradient(135deg, #14F195, #9945FF)",
};

export const fonts = {
  ui: "'Inter','system-ui','-apple-system',sans-serif",
  mono: "'JetBrains Mono','SF Mono','Fira Code',monospace",
};

// Reusable style objects

export const inputStyle = {
  width: "100%",
  background: "rgba(255,255,255,0.03)",
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: colors.border,
  borderRadius: 8,
  padding: "8px 12px",
  color: colors.text.secondary,
  fontSize: 12,
  fontFamily: fonts.mono,
  outline: "none",
};

export const cardStyle = {
  background: colors.card,
  borderRadius: 12,
  padding: "16px",
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: colors.border,
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
};

export const cardInnerStyle = {
  padding: "10px 12px",
  background: colors.cardInner,
  borderRadius: 8,
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: colors.borderDark,
};

export const buttonPrimary = {
  padding: "8px 16px",
  fontSize: 12,
  fontFamily: fonts.mono,
  fontWeight: 600,
  cursor: "pointer",
  borderRadius: 8,
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: colors.accent,
  background: `${colors.accent}15`,
  color: colors.accent,
  transition: "all 0.2s",
};

export const buttonSecondary = {
  padding: "8px 16px",
  fontSize: 12,
  fontFamily: fonts.mono,
  cursor: "pointer",
  borderRadius: 8,
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: colors.border,
  background: "transparent",
  color: colors.text.muted,
  transition: "all 0.2s",
};

export const sidebarStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  width: 320,
  height: "100%",
  background: "rgba(3,0,20,0.92)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  borderRightWidth: 1,
  borderRightStyle: "solid",
  borderRightColor: colors.border,
  overflowY: "auto",
  zIndex: 10,
  fontFamily: fonts.ui,
};

export const badgeStyle = (color) => ({
  display: "inline-block",
  padding: "2px 8px",
  fontSize: 10,
  fontWeight: 600,
  borderRadius: 4,
  background: `${color}18`,
  color: color,
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: `${color}33`,
  fontFamily: fonts.mono,
});

export const sectionHeader = {
  fontSize: 10,
  color: colors.text.muted,
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  fontWeight: 600,
  fontFamily: fonts.mono,
};

export const labelPrimary = {
  fontSize: 13,
  fontWeight: 600,
  color: colors.text.primary,
};

export const labelSecondary = {
  fontSize: 11,
  color: colors.text.muted,
};

export const labelDim = {
  fontSize: 10,
  color: colors.text.dim,
};

export const glowText = (color = colors.accent) => ({
  color,
  textShadow: `0 0 20px ${color}40, 0 0 40px ${color}20`,
});

export const glowBox = (color = colors.accent) => ({
  boxShadow: `0 0 20px ${color}15, 0 0 40px ${color}08, inset 0 1px 0 rgba(255,255,255,0.05)`,
});
