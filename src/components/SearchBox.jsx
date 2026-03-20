import { inputStyle, colors } from "../styles/theme";

export default function SearchBox({ value, onChange, placeholder = "Search..." }) {
  return (
    <div style={{ position: "relative" }}>
      <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: colors.text.dim, fontSize: 12 }}>
        ◎
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ ...inputStyle, paddingLeft: 28 }}
      />
    </div>
  );
}
