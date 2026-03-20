import { colors, badgeStyle } from "../styles/theme";

const STATUS_COLORS = {
  active: colors.accent,
  growing: colors.info,
  new: colors.purple,
  inactive: colors.text.muted,
  archived: colors.text.dim,
  verified: colors.accent,
  pending: colors.warning,
  unverified: colors.text.muted,
  hackathon: "#ff6d00",
  meetup: colors.accent,
  workshop: colors.info,
  sprint: colors.purple,
  conference: colors.warning,
  bootcamp: "#ff80ab",
  social: "#69f0ae",
  launch: "#00D1FF",
  exhibition: "#ffd740",
};

export default function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || colors.text.muted;
  return <span style={badgeStyle(color)}>{status}</span>;
}
