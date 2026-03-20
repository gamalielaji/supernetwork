import { createContext, useContext, useReducer, useMemo } from "react";
import { buildInitialGraph, TEAMS, BUILDERS, PROJECTS, EVENTS, SKILLS, GRANTS, BOUNTIES, PERKS, STATS } from "../data/seed";

const GraphCtx = createContext(null);

const initial = (() => {
  const { nodes, edges } = buildInitialGraph();
  const id2i = {};
  nodes.forEach((n, i) => (id2i[n.id] = i));
  return {
    nodes, edges, id2i,
    stats: { ...STATS },
    teams: [...TEAMS],
    builders: [...BUILDERS],
    projects: [...PROJECTS],
    events: [...EVENTS],
    skills: SKILLS,
    grants: [...GRANTS],
    bounties: [...BOUNTIES],
    perks: [...PERKS],
  };
})();

function recomputeStats(state) {
  return {
    totalTeams: state.teams.length,
    totalMembers: state.teams.reduce((s, t) => s + (t.members || 0), 0),
    totalBuilders: state.teams.reduce((s, t) => s + (t.builders || 0), 0),
    totalProjects: state.projects.length,
    totalEvents: state.events.length,
    totalSkills: state.skills.length,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD_NODE": {
      const nodes = [...state.nodes, { ...action.payload, _i: state.nodes.length }];
      const id2i = { ...state.id2i, [action.payload.id]: nodes.length - 1 };
      return { ...state, nodes, id2i };
    }
    case "ADD_EDGE":
      return { ...state, edges: [...state.edges, action.payload] };
    case "UPDATE_NODE": {
      const idx = state.id2i[action.payload.id];
      if (idx == null) return state;
      const nodes = [...state.nodes];
      nodes[idx] = { ...nodes[idx], ...action.payload };
      return { ...state, nodes };
    }

    // ── Typed entity actions ──
    case "ADD_TEAM": {
      const team = action.payload;
      const teams = [...state.teams, team];
      const nodes = [...state.nodes, { ...team, _i: state.nodes.length }];
      const id2i = { ...state.id2i, [team.id]: nodes.length - 1 };
      const next = { ...state, teams, nodes, id2i };
      next.stats = recomputeStats(next);
      return next;
    }
    case "ADD_BUILDER": {
      const builder = action.payload;
      const builders = [...state.builders, builder];
      const nodes = [...state.nodes, { ...builder, _i: state.nodes.length }];
      const id2i = { ...state.id2i, [builder.id]: nodes.length - 1 };
      const edges = [...state.edges, { src: builder.id, tgt: builder.teamId, rel: 0 }]; // MEMBER_OF
      // Increment team builder count
      const teams = state.teams.map((t) =>
        t.id === builder.teamId ? { ...t, builders: (t.builders || 0) + 1, members: (t.members || 0) + 1 } : t
      );
      const next = { ...state, builders, teams, nodes, id2i, edges };
      next.stats = recomputeStats(next);
      return next;
    }
    case "ADD_PROJECT": {
      const project = action.payload;
      const projects = [...state.projects, project];
      const nodes = [...state.nodes, { ...project, _i: state.nodes.length }];
      const id2i = { ...state.id2i, [project.id]: nodes.length - 1 };
      const edges = [...state.edges, { src: project.id, tgt: project.teamId, rel: 1 }]; // BUILT
      const next = { ...state, projects, nodes, id2i, edges };
      next.stats = recomputeStats(next);
      return next;
    }
    case "ADD_EVENT": {
      const event = action.payload;
      const events = [...state.events, event];
      const nodes = [...state.nodes, { ...event, _i: state.nodes.length }];
      const id2i = { ...state.id2i, [event.id]: nodes.length - 1 };
      const edges = [...state.edges, { src: event.id, tgt: event.teamId, rel: 2 }]; // ATTENDED
      const next = { ...state, events, nodes, id2i, edges };
      next.stats = recomputeStats(next);
      return next;
    }
    case "UPDATE_BUILDER": {
      const updated = action.payload;
      const builders = state.builders.map((b) => b.id === updated.id ? { ...b, ...updated } : b);
      const idx = state.id2i[updated.id];
      if (idx == null) return { ...state, builders };
      const nodes = [...state.nodes];
      nodes[idx] = { ...nodes[idx], ...updated };
      // Update skill edges if skills changed
      let edges = state.edges;
      if (updated.skills) {
        edges = edges.filter((e) => !(e.src === updated.id && e.rel === 3)); // Remove old HAS_SKILL
        const skillEdges = updated.skills.map((sk) => {
          const skillNode = state.skills.find((s) => s.label === sk);
          return skillNode ? { src: updated.id, tgt: skillNode.id, rel: 3 } : null;
        }).filter(Boolean);
        edges = [...edges, ...skillEdges];
      }
      return { ...state, builders, nodes, edges };
    }
    case "ADD_MEMBERS_TO_TEAM": {
      const { teamId, count } = action.payload;
      const teams = state.teams.map((t) =>
        t.id === teamId ? { ...t, members: (t.members || 0) + count } : t
      );
      const next = { ...state, teams };
      next.stats = recomputeStats(next);
      return next;
    }

    default:
      return state;
  }
}

export function GraphProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const value = useMemo(() => ({ ...state, dispatch }), [state]);
  return <GraphCtx.Provider value={value}>{children}</GraphCtx.Provider>;
}

export function useGraph() {
  const ctx = useContext(GraphCtx);
  if (!ctx) throw new Error("useGraph must be inside GraphProvider");
  return ctx;
}
