import { useState, useMemo } from "react";
import { useGraph } from "../context/GraphContext";
import { T, VERIFY } from "../data/schema";
import { colors, fonts, cardStyle, badgeStyle, sectionHeader, glowText, glowBox, inputStyle, buttonPrimary, buttonSecondary, cardInnerStyle } from "../styles/theme";

const PAGE = { padding: "24px 32px", maxWidth: 1200, margin: "0 auto", fontFamily: fonts.ui };

const SKILL_POOL = ["Rust", "Anchor", "TypeScript", "React", "Solidity", "Move", "Full Stack", "Smart Contracts", "DeFi", "NFT", "Gaming", "Infrastructure", "DevOps", "UI/UX", "Community", "Marketing", "Content"];
const ROLES = [
  "Smart Contract Engineer", "Full Stack Developer", "Protocol Engineer",
  "Frontend Developer", "Backend Engineer", "DevOps Engineer",
  "Product Designer", "Community Lead", "Growth Lead",
  "Technical Writer", "Security Researcher", "Data Engineer",
  "Mobile Developer", "Blockchain Architect", "DeFi Strategist",
];
const INDUSTRIES = [
  "DeFi & Finance", "Gaming & Metaverse", "Infrastructure", "NFT & Digital Art",
  "Social & Community", "DAO Tooling", "Developer Tools", "Data & Analytics",
  "Identity & Privacy", "Payments", "Supply Chain", "Education",
];

const STEPS = ["select-action", "select-team", "profile", "skills", "links", "review"];
const STEP_LABELS = { "select-action": "Start", "select-team": "Team", "profile": "Profile", "skills": "Skills", "links": "Links", "review": "Review" };

const fieldStyle = { ...inputStyle, marginTop: 4, display: "block" };
const labelStyle = { fontSize: 11, fontWeight: 600, color: colors.text.secondary, fontFamily: fonts.mono, marginTop: 12 };

export default function OnboardingPage() {
  const { teams, builders, dispatch } = useGraph();
  const [mode, setMode] = useState(null); // "signup" | "signin" | "update"
  const [step, setStep] = useState("select-action");
  const [signInId, setSignInId] = useState("");
  const [signedInBuilder, setSignedInBuilder] = useState(null);
  const [form, setForm] = useState({
    name: "", teamId: "", role: "", industry: "", bio: "",
    education: "", experience: 1, skills: [], languages: ["English"],
    github: "", linkedin: "", website: "", xHandle: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  const toggleSkill = (sk) => setForm((f) => ({
    ...f,
    skills: f.skills.includes(sk) ? f.skills.filter((s) => s !== sk) : f.skills.length < 5 ? [...f.skills, sk] : f.skills,
  }));

  const teamMap = useMemo(() => {
    const m = {};
    teams.forEach((t) => (m[t.id] = t));
    return m;
  }, [teams]);

  // Sign In logic
  const handleSignIn = () => {
    const found = builders.find((b) => b.id === signInId || b.label.toLowerCase() === signInId.toLowerCase() || b.xHandle === signInId);
    if (found) {
      setSignedInBuilder(found);
      setForm({
        name: found.label, teamId: found.teamId, role: found.role || "", industry: found.industry || "",
        bio: found.bio || "", education: found.education || "", experience: found.experience || 1,
        skills: found.skills || [], languages: found.languages || ["English"],
        github: found.github || "", linkedin: found.linkedin || "", website: found.website || "", xHandle: found.xHandle || "",
      });
      setMode("update");
      setStep("profile");
    }
  };

  // Submit new builder
  const handleSubmit = () => {
    if (mode === "signup") {
      const newBuilder = {
        id: `b_onboard_${Date.now()}`,
        label: form.name,
        teamId: form.teamId,
        type: T.BUILDER,
        skills: form.skills,
        verified: VERIFY.PENDING,
        xHandle: form.xHandle || `@${form.name.toLowerCase().replace(/\s+/g, "_")}`,
        joinedAt: new Date().toISOString().slice(0, 10),
        role: form.role,
        industry: form.industry,
        bio: form.bio,
        education: form.education,
        experience: form.experience,
        languages: form.languages,
        github: form.github,
        linkedin: form.linkedin,
        website: form.website || null,
        availableForHire: true,
        contributions: 0,
        reputation: 50,
        endorsements: 0,
        certifications: [],
        agents: [],
      };
      dispatch({ type: "ADD_BUILDER", payload: newBuilder });
    } else if (mode === "update" && signedInBuilder) {
      dispatch({
        type: "UPDATE_BUILDER",
        payload: {
          id: signedInBuilder.id,
          label: form.name,
          role: form.role,
          industry: form.industry,
          bio: form.bio,
          education: form.education,
          experience: form.experience,
          skills: form.skills,
          languages: form.languages,
          github: form.github,
          linkedin: form.linkedin,
          website: form.website || null,
          xHandle: form.xHandle,
        },
      });
    }
    setSubmitted(true);
  };

  const canProceed = () => {
    switch (step) {
      case "select-team": return !!form.teamId;
      case "profile": return form.name.length >= 2 && form.role;
      case "skills": return form.skills.length >= 1;
      default: return true;
    }
  };

  const nextStep = () => {
    const i = STEPS.indexOf(step);
    if (i < STEPS.length - 1) setStep(STEPS[i + 1]);
  };
  const prevStep = () => {
    const i = STEPS.indexOf(step);
    if (i > 0) setStep(STEPS[i - 1]);
  };

  // Success screen
  if (submitted) {
    return (
      <div style={PAGE}>
        <div style={{ ...cardStyle, ...glowBox("#14F195"), maxWidth: 600, margin: "80px auto", textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>◆</div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: colors.accent, margin: "0 0 8px", ...glowText() }}>
            {mode === "signup" ? "Welcome to Superteam!" : "Profile Updated!"}
          </h2>
          <p style={{ fontSize: 13, color: colors.text.secondary, marginBottom: 20 }}>
            {mode === "signup"
              ? `${form.name} has been added to ${teamMap[form.teamId]?.label || "the network"} as a builder. Your profile is now live in the graph.`
              : `${form.name}'s profile has been updated. Changes are reflected across the network.`}
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            <button style={buttonPrimary} onClick={() => { setSubmitted(false); setMode(null); setStep("select-action"); setSignedInBuilder(null); setForm({ name: "", teamId: "", role: "", industry: "", bio: "", education: "", experience: 1, skills: [], languages: ["English"], github: "", linkedin: "", website: "", xHandle: "" }); }}>
              Onboard Another
            </button>
            <button style={buttonSecondary} onClick={() => window.location.hash = "#/members"}>
              View Members →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={PAGE}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <span style={{ fontSize: 24, ...glowText() }}>→</span>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: colors.text.primary, margin: 0 }}>Data Onboarding</h1>
          <span style={{ fontSize: 12, color: colors.text.muted, fontFamily: fonts.mono }}>Bio-Augmentation Portal</span>
        </div>
        <p style={{ fontSize: 13, color: colors.text.secondary, margin: 0, maxWidth: 700 }}>
          Feed the living graph. Every builder who onboards becomes a node — connected to teams, skills, projects, and the wider Solana ecosystem.
        </p>
      </div>

      {/* Step Progress */}
      {mode && (
        <div style={{ display: "flex", gap: 4, marginBottom: 24, padding: "12px 16px", ...cardStyle }}>
          {STEPS.filter((s) => mode === "update" ? s !== "select-action" && s !== "select-team" : true).map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 4, flex: 1 }}>
              <div style={{
                width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 10, fontWeight: 700, fontFamily: fonts.mono,
                background: step === s ? `${colors.accent}20` : STEPS.indexOf(s) < STEPS.indexOf(step) ? `${colors.accent}10` : "rgba(255,255,255,0.03)",
                color: step === s ? colors.accent : STEPS.indexOf(s) < STEPS.indexOf(step) ? colors.accent : colors.text.dim,
                border: `1px solid ${step === s ? colors.accent : STEPS.indexOf(s) < STEPS.indexOf(step) ? `${colors.accent}40` : colors.border}`,
              }}>
                {STEPS.indexOf(s) < STEPS.indexOf(step) ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 11, color: step === s ? colors.text.primary : colors.text.dim, fontFamily: fonts.mono }}>{STEP_LABELS[s]}</span>
              {i < STEPS.filter((s) => mode === "update" ? s !== "select-action" && s !== "select-team" : true).length - 1 && (
                <div style={{ flex: 1, height: 1, background: STEPS.indexOf(s) < STEPS.indexOf(step) ? `${colors.accent}40` : colors.border, marginLeft: 4 }} />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Select Action */}
      {step === "select-action" && !mode && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, maxWidth: 900 }}>
          {/* Sign Up */}
          <div
            onClick={() => { setMode("signup"); setStep("select-team"); }}
            style={{ ...cardStyle, ...glowBox("#14F195"), cursor: "pointer", padding: 28, textAlign: "center", transition: "all 0.2s" }}
          >
            <div style={{ fontSize: 36, marginBottom: 12, ...glowText("#14F195") }}>+</div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: colors.text.primary, margin: "0 0 8px" }}>Sign Up</h3>
            <p style={{ fontSize: 12, color: colors.text.secondary, margin: 0, lineHeight: 1.5 }}>
              New builder? Create your profile and join a Superteam. Become a node in the living graph.
            </p>
          </div>
          {/* Sign In */}
          <div style={{ ...cardStyle, ...glowBox("#9945FF"), padding: 28, textAlign: "center" }}>
            <div style={{ fontSize: 36, marginBottom: 12, ...glowText("#9945FF") }}>◈</div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: colors.text.primary, margin: "0 0 8px" }}>Sign In</h3>
            <p style={{ fontSize: 12, color: colors.text.secondary, margin: "0 0 12px", lineHeight: 1.5 }}>
              Existing builder? Find your profile to update your data.
            </p>
            <input
              style={{ ...inputStyle, marginBottom: 8, textAlign: "center" }}
              placeholder="Name, ID, or @handle"
              value={signInId}
              onChange={(e) => setSignInId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSignIn()}
            />
            <button
              style={{ ...buttonPrimary, width: "100%", borderColor: "#9945FF", color: "#9945FF", background: "rgba(153,69,255,0.1)" }}
              onClick={handleSignIn}
            >
              Find Profile
            </button>
            {signInId && !builders.find((b) => b.id === signInId || b.label.toLowerCase() === signInId.toLowerCase() || b.xHandle === signInId) && signInId.length > 2 && (
              <div style={{ fontSize: 10, color: colors.danger, marginTop: 6 }}>No builder found. Try a different name or handle.</div>
            )}
          </div>
          {/* Update */}
          <div
            onClick={() => { setMode("signup"); setStep("select-team"); }}
            style={{ ...cardStyle, ...glowBox("#ffd740"), cursor: "pointer", padding: 28, textAlign: "center", transition: "all 0.2s" }}
          >
            <div style={{ fontSize: 36, marginBottom: 12, ...glowText("#ffd740") }}>↻</div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: colors.text.primary, margin: "0 0 8px" }}>Batch Import</h3>
            <p style={{ fontSize: 12, color: colors.text.secondary, margin: 0, lineHeight: 1.5 }}>
              Import multiple builders at once. Bulk-feed the graph with team data.
            </p>
          </div>
        </div>
      )}

      {/* Select Team */}
      {step === "select-team" && (
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: colors.text.primary, marginBottom: 16 }}>Choose your Superteam</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 8 }}>
            {teams.map((t) => (
              <div
                key={t.id}
                onClick={() => set("teamId", t.id)}
                style={{
                  ...cardStyle, cursor: "pointer", padding: "12px 14px", transition: "all 0.2s",
                  borderColor: form.teamId === t.id ? colors.accent : colors.border,
                  ...(form.teamId === t.id ? glowBox() : {}),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: form.teamId === t.id ? colors.accent : colors.text.primary }}>{t.label}</span>
                  <span style={{ fontSize: 16 }}>{t.country}</span>
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 6, fontSize: 10, fontFamily: fonts.mono, color: colors.text.muted }}>
                  <span>{t.members} members</span>
                  <span>{t.builders} builders</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
            <button style={buttonSecondary} onClick={() => { setStep("select-action"); setMode(null); }}>← Back</button>
            <button style={{ ...buttonPrimary, opacity: canProceed() ? 1 : 0.4 }} onClick={() => canProceed() && nextStep()}>Continue →</button>
          </div>
        </div>
      )}

      {/* Profile */}
      {step === "profile" && (
        <div style={{ maxWidth: 700 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: colors.text.primary, marginBottom: 4 }}>Builder Profile</h3>
          <p style={{ fontSize: 12, color: colors.text.muted, marginBottom: 16 }}>This data augments your node in the graph. The more context, the richer the connections.</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <div style={labelStyle}>Full Name *</div>
              <input style={fieldStyle} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your builder name" />
            </div>
            <div>
              <div style={labelStyle}>X Handle</div>
              <input style={fieldStyle} value={form.xHandle} onChange={(e) => set("xHandle", e.target.value)} placeholder="@handle" />
            </div>
          </div>

          <div style={labelStyle}>Role *</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
            {ROLES.map((r) => (
              <button
                key={r}
                onClick={() => set("role", r)}
                style={{
                  ...buttonSecondary, padding: "5px 10px", fontSize: 10,
                  ...(form.role === r ? { borderColor: colors.accent, color: colors.accent, background: `${colors.accent}10` } : {}),
                }}
              >
                {r}
              </button>
            ))}
          </div>

          <div style={labelStyle}>Industry</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                onClick={() => set("industry", ind)}
                style={{
                  ...buttonSecondary, padding: "5px 10px", fontSize: 10,
                  ...(form.industry === ind ? { borderColor: "#9945FF", color: "#9945FF", background: "rgba(153,69,255,0.1)" } : {}),
                }}
              >
                {ind}
              </button>
            ))}
          </div>

          <div style={labelStyle}>Bio / CV Summary</div>
          <textarea
            style={{ ...fieldStyle, minHeight: 80, resize: "vertical" }}
            value={form.bio}
            onChange={(e) => set("bio", e.target.value)}
            placeholder="What are you building? What's your background? What drives you?"
          />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <div style={labelStyle}>Education</div>
              <input style={fieldStyle} value={form.education} onChange={(e) => set("education", e.target.value)} placeholder="University — Degree" />
            </div>
            <div>
              <div style={labelStyle}>Years of Experience</div>
              <input style={fieldStyle} type="number" min={0} max={30} value={form.experience} onChange={(e) => set("experience", parseInt(e.target.value) || 0)} />
            </div>
          </div>

          <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
            {mode === "signup" && <button style={buttonSecondary} onClick={prevStep}>← Back</button>}
            <button style={{ ...buttonPrimary, opacity: canProceed() ? 1 : 0.4 }} onClick={() => canProceed() && nextStep()}>Continue →</button>
          </div>
        </div>
      )}

      {/* Skills */}
      {step === "skills" && (
        <div style={{ maxWidth: 700 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: colors.text.primary, marginBottom: 4 }}>Skills & Expertise</h3>
          <p style={{ fontSize: 12, color: colors.text.muted, marginBottom: 16 }}>Select up to 5 skills. These create HAS_SKILL edges in the graph, connecting you to other builders.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 8 }}>
            {SKILL_POOL.map((sk) => {
              const active = form.skills.includes(sk);
              return (
                <div
                  key={sk}
                  onClick={() => toggleSkill(sk)}
                  style={{
                    ...cardStyle, cursor: "pointer", padding: "10px 14px", textAlign: "center",
                    borderColor: active ? "#9945FF" : colors.border, transition: "all 0.15s",
                    ...(active ? glowBox("#9945FF") : {}),
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: active ? 700 : 500, color: active ? "#9945FF" : colors.text.secondary }}>{sk}</div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 8, fontSize: 11, color: colors.text.muted, fontFamily: fonts.mono }}>
            {form.skills.length}/5 selected: {form.skills.join(", ") || "none"}
          </div>

          <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
            <button style={buttonSecondary} onClick={prevStep}>← Back</button>
            <button style={{ ...buttonPrimary, opacity: canProceed() ? 1 : 0.4 }} onClick={() => canProceed() && nextStep()}>Continue →</button>
          </div>
        </div>
      )}

      {/* Links */}
      {step === "links" && (
        <div style={{ maxWidth: 700 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: colors.text.primary, marginBottom: 4 }}>Web3 Identity & Links</h3>
          <p style={{ fontSize: 12, color: colors.text.muted, marginBottom: 16 }}>Connect your external presence. These enrich your node with verifiable context.</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <div style={labelStyle}>GitHub</div>
              <input style={fieldStyle} value={form.github} onChange={(e) => set("github", e.target.value)} placeholder="github.com/username" />
            </div>
            <div>
              <div style={labelStyle}>LinkedIn</div>
              <input style={fieldStyle} value={form.linkedin} onChange={(e) => set("linkedin", e.target.value)} placeholder="linkedin.com/in/username" />
            </div>
            <div>
              <div style={labelStyle}>Website</div>
              <input style={fieldStyle} value={form.website} onChange={(e) => set("website", e.target.value)} placeholder="yoursite.dev" />
            </div>
            <div>
              <div style={labelStyle}>Languages</div>
              <input style={fieldStyle} value={form.languages.join(", ")} onChange={(e) => set("languages", e.target.value.split(",").map((l) => l.trim()).filter(Boolean))} placeholder="English, Spanish, ..." />
            </div>
          </div>

          <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
            <button style={buttonSecondary} onClick={prevStep}>← Back</button>
            <button style={buttonPrimary} onClick={nextStep}>Continue →</button>
          </div>
        </div>
      )}

      {/* Review */}
      {step === "review" && (
        <div style={{ maxWidth: 700 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: colors.text.primary, marginBottom: 4 }}>
            {mode === "signup" ? "Review & Deploy to Graph" : "Review & Update Node"}
          </h3>
          <p style={{ fontSize: 12, color: colors.text.muted, marginBottom: 16 }}>
            {mode === "signup"
              ? "Once submitted, you become a live node — connected to your team, skills, and the entire Solana builder network."
              : "Your updated data will propagate across the graph immediately."}
          </p>

          <div style={{ ...cardStyle, ...glowBox(), padding: 20 }}>
            {/* Identity */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: colors.text.primary }}>{form.name || "Unnamed"}</div>
                <div style={{ fontSize: 12, color: colors.accent, fontFamily: fonts.mono }}>{form.xHandle || "@—"}</div>
              </div>
              <span style={badgeStyle(mode === "signup" ? "#14F195" : "#ffd740")}>{mode === "signup" ? "new node" : "updating"}</span>
            </div>

            {/* Details grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              <div style={cardInnerStyle}>
                <div style={{ ...sectionHeader, marginBottom: 4 }}>Team</div>
                <div style={{ fontSize: 12, color: colors.text.primary }}>{teamMap[form.teamId]?.label || "—"}</div>
              </div>
              <div style={cardInnerStyle}>
                <div style={{ ...sectionHeader, marginBottom: 4 }}>Role</div>
                <div style={{ fontSize: 12, color: colors.text.primary }}>{form.role || "—"}</div>
              </div>
              <div style={cardInnerStyle}>
                <div style={{ ...sectionHeader, marginBottom: 4 }}>Industry</div>
                <div style={{ fontSize: 12, color: colors.text.primary }}>{form.industry || "—"}</div>
              </div>
              <div style={cardInnerStyle}>
                <div style={{ ...sectionHeader, marginBottom: 4 }}>Experience</div>
                <div style={{ fontSize: 12, color: colors.text.primary }}>{form.experience} years</div>
              </div>
            </div>

            {/* Bio */}
            {form.bio && (
              <div style={{ ...cardInnerStyle, marginBottom: 12 }}>
                <div style={{ ...sectionHeader, marginBottom: 4 }}>Bio</div>
                <div style={{ fontSize: 11, color: colors.text.secondary, lineHeight: 1.5 }}>{form.bio}</div>
              </div>
            )}

            {/* Skills */}
            <div style={{ marginBottom: 12 }}>
              <div style={{ ...sectionHeader, marginBottom: 6 }}>Skills → HAS_SKILL edges</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {form.skills.map((sk) => <span key={sk} style={badgeStyle("#9945FF")}>{sk}</span>)}
                {form.skills.length === 0 && <span style={{ fontSize: 11, color: colors.text.dim }}>No skills selected</span>}
              </div>
            </div>

            {/* Links */}
            <div style={{ ...sectionHeader, marginBottom: 6 }}>Links</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", fontSize: 11, fontFamily: fonts.mono }}>
              {form.github && <span style={{ color: colors.text.secondary }}>GitHub: {form.github}</span>}
              {form.linkedin && <span style={{ color: colors.text.secondary }}>LinkedIn: {form.linkedin}</span>}
              {form.website && <span style={{ color: colors.text.secondary }}>Web: {form.website}</span>}
            </div>

            {/* Graph Preview */}
            <div style={{ marginTop: 16, padding: 12, background: "rgba(20,241,149,0.04)", borderRadius: 8, border: `1px solid ${colors.accent}20` }}>
              <div style={{ ...sectionHeader, color: colors.accent, marginBottom: 6 }}>Graph Mutations</div>
              <div style={{ fontSize: 11, fontFamily: fonts.mono, color: colors.text.secondary, lineHeight: 1.8 }}>
                {mode === "signup" && <div>+ ADD_NODE → Builder "{form.name}"</div>}
                {mode === "signup" && <div>+ ADD_EDGE → MEMBER_OF → {teamMap[form.teamId]?.label}</div>}
                {form.skills.map((sk) => <div key={sk}>+ ADD_EDGE → HAS_SKILL → {sk}</div>)}
                {mode === "update" && <div>~ UPDATE_NODE → Builder "{form.name}"</div>}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
            <button style={buttonSecondary} onClick={prevStep}>← Back</button>
            <button style={{ ...buttonPrimary, fontSize: 13, padding: "10px 28px" }} onClick={handleSubmit}>
              {mode === "signup" ? "◆ Deploy to Graph" : "↻ Update Node"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
