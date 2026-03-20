import { lazy, Suspense, Component } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import { useGraph } from "./context/GraphContext";
import { colors, fonts } from "./styles/theme";

import DashboardPage from "./pages/DashboardPage";
import DataStreamPage from "./pages/DataStreamPage";
import FlagsPage from "./pages/FlagsPage";

const MembersPage = lazy(() => import("./pages/MembersPage"));
const NetworkPage = lazy(() => import("./pages/NetworkPage"));
const SimulatePage = lazy(() => import("./pages/SimulatePage"));
const KnowledgePage = lazy(() => import("./pages/KnowledgePage"));
const GrantsPage = lazy(() => import("./pages/GrantsPage"));
const PerksPage = lazy(() => import("./pages/PerksPage"));
const OnboardingPage = lazy(() => import("./pages/OnboardingPage"));
const LearningPage = lazy(() => import("./pages/LearningPage"));

const Loading = () => (
  <div style={{
    width: "100%", height: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
    background: colors.bg, fontFamily: fonts.mono, color: colors.accent, fontSize: 14,
    gap: 12,
  }}>
    <span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>◆</span>
    Loading...
  </div>
);

class ErrorBoundary extends Component {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          width: "100%", height: "100vh", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 16,
          background: colors.bg, fontFamily: fonts.mono, color: colors.danger,
        }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Something went wrong</div>
          <div style={{ fontSize: 12, color: colors.text.muted, maxWidth: 500, textAlign: "center" }}>
            {this.state.error?.message || "Unknown error"}
          </div>
          <button
            onClick={() => { this.setState({ hasError: false }); window.location.hash = "#/"; }}
            style={{
              background: `${colors.accent}20`, border: `1px solid ${colors.accent}40`,
              color: colors.accent, padding: "8px 24px", borderRadius: 8,
              cursor: "pointer", fontFamily: fonts.mono, fontSize: 12,
            }}
          >
            Back to Dashboard
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const LazyRoute = ({ children }) => <Suspense fallback={<Loading />}>{children}</Suspense>;

export default function App() {
  const { stats } = useGraph();

  return (
    <ErrorBoundary>
      <div style={{ width: "100%", minHeight: "100vh", background: colors.bg }}>
        <NavBar stats={stats} />
        <div style={{ paddingTop: 56 }}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/members" element={<LazyRoute><MembersPage /></LazyRoute>} />
            <Route path="/onboarding" element={<LazyRoute><OnboardingPage /></LazyRoute>} />
            <Route path="/network" element={<LazyRoute><NetworkPage /></LazyRoute>} />
            <Route path="/stream" element={<DataStreamPage />} />
            <Route path="/simulate" element={<LazyRoute><SimulatePage /></LazyRoute>} />
            <Route path="/grants" element={<LazyRoute><GrantsPage /></LazyRoute>} />
            <Route path="/perks" element={<LazyRoute><PerksPage /></LazyRoute>} />
            <Route path="/learning" element={<LazyRoute><LearningPage /></LazyRoute>} />
            <Route path="/knowledge" element={<LazyRoute><KnowledgePage /></LazyRoute>} />
            <Route path="/flags" element={<FlagsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </ErrorBoundary>
  );
}
