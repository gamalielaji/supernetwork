import { useRef, useEffect, useState, useMemo, useCallback } from "react";
import * as THREE from "three";
import { useGraph } from "../context/GraphContext";
import { computeLayout } from "../data/layout";
import { TYPE_META, REL_META } from "../data/schema";
import { colors, fonts, cardStyle, cardInnerStyle, sectionHeader, sidebarStyle } from "../styles/theme";
import SearchBox from "../components/SearchBox";
import StatusBadge from "../components/StatusBadge";

export default function NetworkPage() {
  const mountRef = useRef(null);
  const { nodes, edges } = useGraph();
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState(null);

  const positions = useMemo(() => computeLayout(nodes), [nodes]);

  const filteredNodes = useMemo(() => {
    let result = nodes;
    if (filterType !== null) result = result.filter((n) => n.type === filterType);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((n) => n.label?.toLowerCase().includes(q));
    }
    return result;
  }, [nodes, filterType, search]);

  const selectedEdges = useMemo(() => {
    if (!selected) return [];
    return edges.filter((e) => e.src === selected.id || e.tgt === selected.id);
  }, [selected, edges]);

  const connectedNodes = useMemo(() => {
    if (!selectedEdges.length) return [];
    const ids = new Set();
    selectedEdges.forEach((e) => { ids.add(e.src); ids.add(e.tgt); });
    ids.delete(selected?.id);
    return nodes.filter((n) => ids.has(n.id));
  }, [selectedEdges, nodes, selected]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth;
    const h = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(colors.bg);
    scene.fog = new THREE.FogExp2(colors.bg, 0.0003);

    const camera = new THREE.PerspectiveCamera(60, w / h, 1, 5000);
    camera.position.set(0, 200, 800);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambient);
    const point = new THREE.PointLight(0x14F195, 1, 2000);
    point.position.set(0, 200, 0);
    scene.add(point);

    // Node meshes
    const nodeMeshes = [];
    const nodeGroup = new THREE.Group();
    filteredNodes.forEach((node) => {
      const meta = TYPE_META[node.type] || TYPE_META[0];
      const pos = positions[node.id];
      if (!pos) return;

      const geo = new THREE.SphereGeometry(meta.size * 3, 16, 16);
      const mat = new THREE.MeshPhongMaterial({
        color: new THREE.Color(meta.color),
        emissive: new THREE.Color(meta.glow),
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.85,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      mesh.userData = { nodeId: node.id };
      nodeGroup.add(mesh);
      nodeMeshes.push(mesh);
    });
    scene.add(nodeGroup);

    // Edge lines
    const edgeGroup = new THREE.Group();
    edges.forEach((edge) => {
      const p1 = positions[edge.src];
      const p2 = positions[edge.tgt];
      if (!p1 || !p2) return;

      const meta = REL_META[edge.rel] || REL_META[0];
      const points = [new THREE.Vector3(...p1), new THREE.Vector3(...p2)];
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color(meta.color),
        transparent: true,
        opacity: 0.15,
      });
      const line = new THREE.Line(geo, mat);
      edgeGroup.add(line);
    });
    scene.add(edgeGroup);

    // Controls
    let isDragging = false, prevMouse = { x: 0, y: 0 };
    let rotX = -0.3, rotY = 0, autoRot = true;
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onDown = (e) => { isDragging = true; autoRot = false; prevMouse = { x: e.clientX, y: e.clientY }; };
    const onMove = (e) => {
      if (isDragging) {
        rotY += (e.clientX - prevMouse.x) * 0.005;
        rotX += (e.clientY - prevMouse.y) * 0.005;
        prevMouse = { x: e.clientX, y: e.clientY };
      }
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    const onUp = () => { isDragging = false; setTimeout(() => { autoRot = true; }, 3000); };
    const onWheel = (e) => { camera.position.z = Math.max(200, Math.min(1500, camera.position.z + e.deltaY * 0.5)); };
    const onClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(nodeMeshes);
      if (hits.length > 0) {
        const nid = hits[0].object.userData.nodeId;
        const node = nodes.find((n) => n.id === nid);
        setSelected(node || null);
      } else {
        setSelected(null);
      }
    };

    mount.addEventListener("mousedown", onDown);
    mount.addEventListener("mousemove", onMove);
    mount.addEventListener("mouseup", onUp);
    mount.addEventListener("wheel", onWheel);
    mount.addEventListener("click", onClick);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (autoRot) rotY += 0.001;
      nodeGroup.rotation.set(rotX, rotY, 0);
      edgeGroup.rotation.set(rotX, rotY, 0);
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      mount.removeEventListener("mousedown", onDown);
      mount.removeEventListener("mousemove", onMove);
      mount.removeEventListener("mouseup", onUp);
      mount.removeEventListener("wheel", onWheel);
      mount.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [filteredNodes, edges, positions, nodes]);

  return (
    <div style={{ position: "relative", width: "100%", height: "calc(100vh - 56px)" }}>
      <div ref={mountRef} style={{ width: "100%", height: "100%", cursor: "grab" }} />

      {/* Filter sidebar */}
      <div style={{
        position: "absolute", top: 16, left: 16, width: 240, zIndex: 20,
        display: "flex", flexDirection: "column", gap: 8,
      }}>
        <SearchBox value={search} onChange={setSearch} placeholder="Search nodes..." />
        <div style={{ ...cardStyle, padding: "8px 12px", background: "rgba(3,0,20,0.9)" }}>
          <div style={{ ...sectionHeader, marginBottom: 6 }}>Filter by Type</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            <button onClick={() => setFilterType(null)}
              style={{
                padding: "3px 8px", fontSize: 10, fontFamily: fonts.mono, borderRadius: 4, cursor: "pointer",
                border: `1px solid ${filterType === null ? colors.accent : colors.border}`,
                background: filterType === null ? `${colors.accent}20` : "transparent",
                color: filterType === null ? colors.accent : colors.text.muted,
              }}>All</button>
            {TYPE_META.map((m, i) => (
              <button key={m.key} onClick={() => setFilterType(i)}
                style={{
                  padding: "3px 8px", fontSize: 10, fontFamily: fonts.mono, borderRadius: 4, cursor: "pointer",
                  border: `1px solid ${filterType === i ? m.color : colors.border}`,
                  background: filterType === i ? `${m.color}20` : "transparent",
                  color: filterType === i ? m.color : colors.text.muted,
                }}>
                {m.icon} {m.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ ...cardStyle, padding: "8px 12px", background: "rgba(3,0,20,0.9)" }}>
          <div style={{ fontSize: 10, color: colors.text.dim, fontFamily: fonts.mono }}>
            {filteredNodes.length} nodes · {edges.length} edges
          </div>
        </div>
      </div>

      {/* Selected node detail */}
      {selected && (
        <div style={{
          position: "absolute", top: 0, right: 0, bottom: 0, width: 340, zIndex: 30,
          background: "rgba(3,0,20,0.95)", backdropFilter: "blur(16px)",
          borderLeft: `1px solid ${colors.border}`, overflowY: "auto", padding: 20,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: colors.text.primary }}>{selected.label}</div>
              <div style={{ fontSize: 10, color: colors.text.muted }}>
                {TYPE_META[selected.type]?.label || "Node"} · {selected.id}
              </div>
            </div>
            <button onClick={() => setSelected(null)}
              style={{ background: "none", border: "none", color: colors.text.muted, cursor: "pointer", fontSize: 18 }}>×</button>
          </div>

          {selected.description && (
            <div style={{ fontSize: 11, color: colors.text.secondary, marginBottom: 12, lineHeight: 1.5 }}>
              {selected.description}
            </div>
          )}

          {selected.status && <div style={{ marginBottom: 12 }}><StatusBadge status={selected.status} /></div>}
          {selected.skills && (
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 12 }}>
              {selected.skills.map((s) => (
                <span key={s} style={{ fontSize: 9, padding: "2px 6px", borderRadius: 3, background: `${colors.purple}18`, color: colors.purple, fontFamily: fonts.mono }}>{s}</span>
              ))}
            </div>
          )}

          <div style={{ ...sectionHeader, marginBottom: 8 }}>Connections ({selectedEdges.length})</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {connectedNodes.map((cn) => {
              const edge = selectedEdges.find((e) => e.src === cn.id || e.tgt === cn.id);
              const relMeta = edge ? REL_META[edge.rel] : null;
              return (
                <div key={cn.id} onClick={() => setSelected(cn)}
                  style={{ ...cardInnerStyle, display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                  <span style={{ color: TYPE_META[cn.type]?.color || "#fff", fontSize: 12 }}>
                    {TYPE_META[cn.type]?.icon || "●"}
                  </span>
                  <span style={{ flex: 1, fontSize: 11, color: colors.text.primary }}>{cn.label}</span>
                  {relMeta && (
                    <span style={{ fontSize: 8, padding: "1px 5px", borderRadius: 2, background: `${relMeta.color}18`, color: relMeta.color }}>{relMeta.label}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
