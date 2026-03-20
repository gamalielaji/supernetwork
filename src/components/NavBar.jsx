import { NavLink } from "react-router-dom";
import { colors, fonts } from "../styles/theme";

const NAV_LINKS = [
  { to: "/",           label: "Dashboard",  icon: "◆" },
  { to: "/members",    label: "Members",    icon: "◈" },
  { to: "/onboarding", label: "Onboard",    icon: "→" },
  { to: "/network",    label: "Network",    icon: "◉" },
  { to: "/stream",     label: "Stream",     icon: "⬡" },
  { to: "/simulate",   label: "Simulate",   icon: "⚡" },
  { to: "/grants",     label: "Earn",       icon: "$" },
  { to: "/perks",      label: "Perks",      icon: "♦" },
  { to: "/learning",   label: "Learn",      icon: "◎" },
  { to: "/knowledge",  label: "Knowledge",  icon: "✦" },
  { to: "/flags",      label: "Flags",      icon: "⚑" },
];

const s = {
  bar: {
    position: "fixed", top: 0, left: 0, right: 0, height: 56, zIndex: 100,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 24px", background: "rgba(3,0,20,0.92)",
    backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
    borderBottom: `1px solid ${colors.border}`, fontFamily: fonts.ui,
  },
  left: { display: "flex", alignItems: "baseline", gap: 8, flexShrink: 0 },
  logo: {
    fontSize: 18, fontWeight: 700, color: colors.accent,
    letterSpacing: 2, fontFamily: fonts.mono,
    textShadow: `0 0 20px ${colors.accent}40`,
  },
  subtitle: { fontSize: 11, color: colors.text.muted, fontFamily: fonts.mono, letterSpacing: 1 },
  nav: { display: "flex", alignItems: "center", gap: 2 },
  link: {
    display: "flex", alignItems: "center", gap: 6,
    padding: "0 14px", height: 56, fontSize: 12, fontFamily: fonts.ui, fontWeight: 500,
    color: colors.text.dim, textDecoration: "none",
    borderBottom: "2px solid transparent",
    transition: "color 0.2s, border-color 0.2s", whiteSpace: "nowrap",
  },
  linkActive: { color: colors.text.primary, borderBottom: `2px solid ${colors.accent}` },
  linkIcon: { fontSize: 14 },
  right: { display: "flex", alignItems: "center", gap: 12, flexShrink: 0 },
  badge: {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "4px 10px", fontSize: 11, fontFamily: fonts.mono, fontWeight: 600,
    borderRadius: 6, background: "rgba(255,255,255,0.04)",
    borderWidth: 1, borderStyle: "solid", borderColor: colors.border,
  },
  badgeLabel: { color: colors.text.muted, fontWeight: 400 },
};

export default function NavBar({ stats = {} }) {
  return (
    <header style={s.bar}>
      <div style={s.left}>
        <span style={s.logo}>SUPER</span>
        <span style={s.subtitle}>network</span>
      </div>

      <nav style={s.nav}>
        {NAV_LINKS.map(({ to, label, icon }) => (
          <NavLink
            key={to} to={to} end={to === "/"}
            style={({ isActive }) => ({ ...s.link, ...(isActive ? s.linkActive : {}) })}
          >
            <span style={s.linkIcon}>{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div style={s.right}>
        <span style={s.badge}>
          <span style={s.badgeLabel}>Teams</span>
          <span style={{ color: colors.accent }}>{stats.totalTeams || 0}</span>
        </span>
        <span style={s.badge}>
          <span style={s.badgeLabel}>Members</span>
          <span style={{ color: colors.accent }}>{stats.totalMembers || 0}</span>
        </span>
        <span style={s.badge}>
          <span style={s.badgeLabel}>Builders</span>
          <span style={{ color: colors.purple }}>{stats.totalBuilders || 0}</span>
        </span>
      </div>
    </header>
  );
}
