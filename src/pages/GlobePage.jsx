import { useRef, useEffect, useState, useCallback, useMemo } from "react";
import * as THREE from "three";
import { useGraph } from "../context/GraphContext";
import { colors, fonts, cardStyle, cardInnerStyle, sectionHeader, glowBox } from "../styles/theme";
import StatusBadge from "../components/StatusBadge";
import SearchBox from "../components/SearchBox";

const GLOBE_RADIUS = 100;
const MARKER_SIZE = 2.5;
const EARTH_TEXTURE = "https://unpkg.com/three-globe@2.45.1/example/img/earth-blue-marble.jpg";
const EARTH_TOPO = "https://unpkg.com/three-globe@2.45.1/example/img/earth-topology.png";
const NIGHT_SKY = "https://unpkg.com/three-globe@2.45.1/example/img/night-sky.png";

function latLngToVec3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export default function GlobePage() {
  const mountRef = useRef(null);
  const sceneRef = useRef({});
  const { teams, builders, projects, events } = useGraph();
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedBuilder, setSelectedBuilder] = useState(null);
  const [search, setSearch] = useState("");
  const [hovered, setHovered] = useState(null);

  const filteredTeams = useMemo(() => {
    if (!search) return teams;
    const q = search.toLowerCase();
    return teams.filter((t) => t.label.toLowerCase().includes(q) || t.country.toLowerCase().includes(q));
  }, [teams, search]);

  const initScene = useCallback(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth;
    const h = mount.clientHeight;

    const scene = new THREE.Scene();
    const loader = new THREE.TextureLoader();

    // Starfield background
    loader.load(NIGHT_SKY, (tex) => {
      scene.background = tex;
    }, undefined, () => {
      scene.background = new THREE.Color(colors.bg);
    });

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 2000);
    camera.position.set(0, 0, 300);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Lighting — simulate sun
    const ambient = new THREE.AmbientLight(0x404060, 1.2);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xffffff, 1.5);
    sun.position.set(200, 100, 200);
    scene.add(sun);
    const fillLight = new THREE.DirectionalLight(0x8888ff, 0.3);
    fillLight.position.set(-100, -50, -100);
    scene.add(fillLight);

    // Globe with Earth texture
    const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const globeMat = new THREE.MeshPhongMaterial({
      shininess: 15,
      specular: new THREE.Color(0x333333),
    });

    // Load Earth textures
    loader.load(EARTH_TEXTURE, (tex) => {
      globeMat.map = tex;
      globeMat.needsUpdate = true;
    });
    loader.load(EARTH_TOPO, (tex) => {
      globeMat.bumpMap = tex;
      globeMat.bumpScale = 1.5;
      globeMat.needsUpdate = true;
    });

    const globe = new THREE.Mesh(globeGeo, globeMat);
    scene.add(globe);

    // Subtle wireframe overlay on top of Earth
    const wireGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 0.3, 48, 48);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x14F195, wireframe: true, transparent: true, opacity: 0.03,
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wire);

    // Atmosphere glow — layered for depth
    const atmosInner = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS + 2, 64, 64),
      new THREE.MeshBasicMaterial({ color: 0x14F195, transparent: true, opacity: 0.04, side: THREE.BackSide })
    );
    scene.add(atmosInner);
    const atmosOuter = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS + 5, 64, 64),
      new THREE.MeshBasicMaterial({ color: 0x4488ff, transparent: true, opacity: 0.02, side: THREE.BackSide })
    );
    scene.add(atmosOuter);

    // Country connection arcs between teams
    const arcGroup = new THREE.Group();
    // Draw arcs between nearby teams
    const arcPairs = [
      ["t_india", "t_uae"], ["t_germany", "t_uk"], ["t_germany", "t_france"],
      ["t_germany", "t_poland"], ["t_brazil", "t_argentina"], ["t_nigeria", "t_kenya"],
      ["t_vietnam", "t_indonesia"], ["t_vietnam", "t_philippines"], ["t_japan", "t_southkorea"],
      ["t_singapore", "t_thailand"], ["t_uk", "t_france"], ["t_mexico", "t_brazil"],
      ["t_india", "t_singapore"], ["t_turkey", "t_uae"],
    ];
    arcPairs.forEach(([id1, id2]) => {
      const t1 = teams.find((t) => t.id === id1);
      const t2 = teams.find((t) => t.id === id2);
      if (!t1 || !t2) return;

      const start = latLngToVec3(t1.lat, t1.lng, GLOBE_RADIUS + 1);
      const end = latLngToVec3(t2.lat, t2.lng, GLOBE_RADIUS + 1);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(GLOBE_RADIUS + 15 + mid.length() * 0.08);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(40);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: 0x14F195, transparent: true, opacity: 0.15 });
      arcGroup.add(new THREE.Line(geo, mat));
    });
    scene.add(arcGroup);

    // Team markers
    const markers = [];
    const markerGroup = new THREE.Group();
    teams.forEach((team) => {
      const pos = latLngToVec3(team.lat, team.lng, GLOBE_RADIUS + 1.5);
      const markerColor = team.status === "active" ? "#14F195" : team.status === "growing" ? "#9945FF" : "#ffd740";

      // Marker pillar (vertical line from surface)
      const pillarHeight = Math.max(2, team.members / 30);
      const pillarEnd = pos.clone().normalize().multiplyScalar(GLOBE_RADIUS + 1.5 + pillarHeight);
      const pillarGeo = new THREE.BufferGeometry().setFromPoints([pos, pillarEnd]);
      const pillarMat = new THREE.LineBasicMaterial({ color: new THREE.Color(markerColor), transparent: true, opacity: 0.6 });
      const pillar = new THREE.Line(pillarGeo, pillarMat);
      markerGroup.add(pillar);

      // Marker dot at top of pillar
      const dotGeo = new THREE.SphereGeometry(MARKER_SIZE, 16, 16);
      const dotMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(markerColor), transparent: true, opacity: 0.9,
      });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pillarEnd);
      dot.userData = { teamId: team.id };
      markerGroup.add(dot);

      // Glow ring
      const ringGeo = new THREE.RingGeometry(MARKER_SIZE + 0.5, MARKER_SIZE + 1.5, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(markerColor), transparent: true, opacity: 0.25, side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pillarEnd);
      ring.lookAt(0, 0, 0);
      markerGroup.add(ring);

      // Surface glow circle
      const surfGeo = new THREE.RingGeometry(0.5, MARKER_SIZE + 2, 32);
      const surfMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(markerColor), transparent: true, opacity: 0.1, side: THREE.DoubleSide,
      });
      const surf = new THREE.Mesh(surfGeo, surfMat);
      surf.position.copy(pos);
      surf.lookAt(0, 0, 0);
      markerGroup.add(surf);

      markers.push({ dot, ring, pillar, surf, team, basePos: pos, topPos: pillarEnd });
    });
    scene.add(markerGroup);

    // Raycaster
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    let isDragging = false, prevMouse = { x: 0, y: 0 };
    let rotX = 0.3, rotY = 0;
    let autoRotate = true;

    const onMouseDown = (e) => {
      isDragging = true; autoRotate = false;
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onMouseMove = (e) => {
      if (isDragging) {
        rotY += (e.clientX - prevMouse.x) * 0.005;
        rotX += (e.clientY - prevMouse.y) * 0.005;
        rotX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotX));
        prevMouse = { x: e.clientX, y: e.clientY };
      }
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    const onMouseUp = () => {
      isDragging = false;
      setTimeout(() => { autoRotate = true; }, 3000);
    };
    const onWheel = (e) => {
      camera.position.z = Math.max(140, Math.min(500, camera.position.z + e.deltaY * 0.3));
    };
    const onClick = (e) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(markers.map((m) => m.dot));
      if (hits.length > 0) {
        const teamId = hits[0].object.userData.teamId;
        const team = teams.find((t) => t.id === teamId);
        if (team) { setSelectedTeam(team); setSelectedBuilder(null); }
      }
    };

    mount.addEventListener("mousedown", onMouseDown);
    mount.addEventListener("mousemove", onMouseMove);
    mount.addEventListener("mouseup", onMouseUp);
    mount.addEventListener("wheel", onWheel);
    mount.addEventListener("click", onClick);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (autoRotate) rotY += 0.0015;

      globe.rotation.x = rotX;
      globe.rotation.y = rotY;
      wire.rotation.x = rotX;
      wire.rotation.y = rotY;
      markerGroup.rotation.x = rotX;
      markerGroup.rotation.y = rotY;
      arcGroup.rotation.x = rotX;
      arcGroup.rotation.y = rotY;

      markers.forEach((m, i) => {
        const scale = 1 + Math.sin(t * 2 + i * 0.5) * 0.2;
        m.ring.scale.set(scale, scale, scale);
        m.ring.material.opacity = 0.15 + Math.sin(t * 2 + i * 0.5) * 0.1;
        m.surf.material.opacity = 0.05 + Math.sin(t * 1.5 + i * 0.3) * 0.05;
      });

      raycaster.setFromCamera(mouse, camera);
      const hovers = raycaster.intersectObjects(markers.map((m) => m.dot));
      if (hovers.length > 0) {
        setHovered(hovers[0].object.userData.teamId);
        mount.style.cursor = "pointer";
      } else {
        setHovered(null);
        mount.style.cursor = isDragging ? "grabbing" : "grab";
      }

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

    sceneRef.current = { scene, camera, renderer, animId, mount, markers };

    return () => {
      cancelAnimationFrame(animId);
      mount.removeEventListener("mousedown", onMouseDown);
      mount.removeEventListener("mousemove", onMouseMove);
      mount.removeEventListener("mouseup", onMouseUp);
      mount.removeEventListener("wheel", onWheel);
      mount.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [teams]);

  useEffect(() => {
    const cleanup = initScene();
    return cleanup;
  }, [initScene]);

  const teamBuilders = useMemo(
    () => selectedTeam ? builders.filter((b) => b.teamId === selectedTeam.id) : [],
    [selectedTeam, builders]
  );
  const teamProjects = useMemo(
    () => selectedTeam ? projects.filter((p) => p.teamId === selectedTeam.id) : [],
    [selectedTeam, projects]
  );
  const teamEvents = useMemo(
    () => selectedTeam ? events.filter((e) => e.teamId === selectedTeam.id) : [],
    [selectedTeam, events]
  );

  // Builder's personal network: other builders who share skills
  const builderNetwork = useMemo(() => {
    if (!selectedBuilder) return [];
    const mySkills = new Set(selectedBuilder.skills || []);
    return builders
      .filter((b) => b.id !== selectedBuilder.id && b.skills?.some((s) => mySkills.has(s)))
      .map((b) => {
        const shared = b.skills.filter((s) => mySkills.has(s));
        const team = teams.find((t) => t.id === b.teamId);
        return { ...b, sharedSkills: shared, teamLabel: team?.label || "", teamCountry: team?.country || "" };
      })
      .sort((a, b) => b.sharedSkills.length - a.sharedSkills.length)
      .slice(0, 12);
  }, [selectedBuilder, builders, teams]);

  // Builder's projects
  const builderProjects = useMemo(() => {
    if (!selectedBuilder) return [];
    return projects.filter((p) => p.teamId === selectedBuilder.teamId);
  }, [selectedBuilder, projects]);

  return (
    <div style={{ position: "relative", width: "100%", height: "calc(100vh - 56px)" }}>
      <div ref={mountRef} style={{ width: "100%", height: "100%", cursor: "grab" }} />

      {/* Search overlay */}
      <div style={{ position: "absolute", top: 20, left: 20, width: 280, zIndex: 20 }}>
        <SearchBox value={search} onChange={setSearch} placeholder="Search teams or countries..." />
        {search && filteredTeams.length > 0 && (
          <div style={{ ...cardStyle, marginTop: 8, maxHeight: 300, overflowY: "auto" }}>
            {filteredTeams.map((t) => (
              <div key={t.id} onClick={() => { setSelectedTeam(t); setSelectedBuilder(null); setSearch(""); }}
                style={{ ...cardInnerStyle, marginBottom: 4, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <img src={`https://flagcdn.com/w40/${t.country.toLowerCase()}.png`} alt={t.country}
                  style={{ width: 20, height: 14, borderRadius: 2 }} onError={(e) => { e.target.style.display = "none"; }} />
                <span style={{ fontSize: 12, color: colors.text.primary }}>{t.label}</span>
                <span style={{ fontSize: 10, color: colors.text.muted, marginLeft: "auto", fontFamily: fonts.mono }}>{t.members}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats overlay */}
      <div style={{ position: "absolute", bottom: 20, left: 20, display: "flex", gap: 12, zIndex: 20 }}>
        {[
          ["Teams", teams.length, colors.accent],
          ["Members", teams.reduce((s, t) => s + t.members, 0), colors.accent],
          ["Builders", teams.reduce((s, t) => s + t.builders, 0), colors.purple],
        ].map(([label, val, c]) => (
          <div key={label} style={{ ...cardStyle, padding: "8px 16px", display: "flex", alignItems: "center", gap: 8, background: "rgba(3,0,20,0.8)" }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: c, fontFamily: fonts.mono }}>{val}</span>
            <span style={{ fontSize: 10, color: colors.text.muted }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Hover tooltip */}
      {hovered && !selectedTeam && (() => {
        const t = teams.find((x) => x.id === hovered);
        if (!t) return null;
        return (
          <div style={{
            position: "absolute", top: 20, right: 20, ...cardStyle,
            padding: "12px 16px", background: "rgba(3,0,20,0.9)", zIndex: 20, width: 240,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <img src={`https://flagcdn.com/w40/${t.country.toLowerCase()}.png`} alt={t.country}
                style={{ width: 24, height: 16, borderRadius: 2 }} onError={(e) => { e.target.style.display = "none"; }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: colors.text.primary }}>{t.label}</span>
            </div>
            <div style={{ fontSize: 10, color: colors.text.muted }}>
              {t.members} members · {t.builders} builders · Rank #{t.rank}
            </div>
          </div>
        );
      })()}

      {/* Builder Profile Panel */}
      {selectedBuilder && (
        <div style={{
          position: "absolute", top: 0, right: 0, bottom: 0, width: 400, zIndex: 40,
          background: "rgba(3,0,20,0.97)", backdropFilter: "blur(20px)",
          borderLeft: `1px solid ${colors.border}`, overflowY: "auto", padding: 20,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <button onClick={() => setSelectedBuilder(null)}
              style={{ background: "none", border: "none", color: colors.text.muted, cursor: "pointer", fontSize: 11, fontFamily: fonts.mono }}>
              ← Back to Team
            </button>
            <button onClick={() => { setSelectedBuilder(null); setSelectedTeam(null); }}
              style={{ background: "none", border: "none", color: colors.text.muted, cursor: "pointer", fontSize: 18 }}>×</button>
          </div>

          {/* Builder header */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%", margin: "0 auto 12px",
              background: `linear-gradient(135deg, ${colors.accent}, ${colors.purple})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, fontWeight: 700, color: "#fff",
              ...glowBox(colors.accent),
            }}>
              {selectedBuilder.label.charAt(0)}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: colors.text.primary }}>{selectedBuilder.label}</div>
            <div style={{ fontSize: 11, color: colors.text.muted, marginTop: 2 }}>{selectedBuilder.xHandle}</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 8 }}>
              <StatusBadge status={selectedBuilder.verified} />
              {(() => {
                const team = teams.find((t) => t.id === selectedBuilder.teamId);
                return team ? (
                  <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 4, background: `${colors.accent}18`, color: colors.accent }}>
                    {team.label}
                  </span>
                ) : null;
              })()}
            </div>
          </div>

          {/* Skills */}
          <div style={{ ...sectionHeader, marginBottom: 8 }}>Skills</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
            {selectedBuilder.skills?.map((s) => (
              <span key={s} style={{
                fontSize: 11, padding: "4px 10px", borderRadius: 6,
                background: `${colors.purple}18`, color: colors.purple,
                fontFamily: fonts.mono, fontWeight: 500,
              }}>{s}</span>
            ))}
          </div>

          {/* Info */}
          <div style={{ ...sectionHeader, marginBottom: 8 }}>Info</div>
          <div style={{ ...cardInnerStyle, marginBottom: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <div>
                <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase" }}>Joined</div>
                <div style={{ fontSize: 11, color: colors.text.primary }}>{selectedBuilder.joinedAt}</div>
              </div>
              <div>
                <div style={{ fontSize: 9, color: colors.text.dim, textTransform: "uppercase" }}>Social</div>
                <div style={{ fontSize: 11, color: colors.accent }}>{selectedBuilder.xHandle}</div>
              </div>
            </div>
          </div>

          {/* Network Connections */}
          <div style={{ ...sectionHeader, marginBottom: 8 }}>
            Network ({builderNetwork.length} connections)
          </div>
          <div style={{ fontSize: 10, color: colors.text.dim, marginBottom: 8 }}>
            Builders who share skills across the Superteam ecosystem
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 20 }}>
            {builderNetwork.map((bn) => (
              <div key={bn.id}
                onClick={() => setSelectedBuilder(bn)}
                style={{ ...cardInnerStyle, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${colors.accent}40, ${colors.purple}40)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 600, color: colors.text.primary, flexShrink: 0,
                }}>
                  {bn.label.charAt(0)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: colors.text.primary, fontWeight: 500 }}>{bn.label}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                    {bn.teamCountry && (
                      <img src={`https://flagcdn.com/w20/${bn.teamCountry.toLowerCase()}.png`} alt=""
                        style={{ width: 14, height: 10, borderRadius: 1 }} onError={(e) => { e.target.style.display = "none"; }} />
                    )}
                    <span style={{ fontSize: 9, color: colors.text.muted }}>{bn.teamLabel.replace("Superteam ", "")}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 2, flexShrink: 0 }}>
                  {bn.sharedSkills.map((s) => (
                    <span key={s} style={{
                      fontSize: 7, padding: "1px 4px", borderRadius: 2,
                      background: `${colors.accent}18`, color: colors.accent,
                    }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Projects (from same team) */}
          {builderProjects.length > 0 && (
            <>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>Team Projects</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {builderProjects.map((p) => (
                  <div key={p.id} style={cardInnerStyle}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: colors.text.primary }}>{p.label}</div>
                    <div style={{ fontSize: 9, color: colors.text.muted, marginTop: 2 }}>{p.description.slice(0, 80)}...</div>
                    <div style={{ display: "flex", gap: 3, marginTop: 4 }}>
                      {p.tags.map((t) => (
                        <span key={t} style={{ fontSize: 7, padding: "1px 4px", borderRadius: 2, background: `${colors.info}18`, color: colors.info }}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Team detail panel */}
      {selectedTeam && !selectedBuilder && (
        <div style={{
          position: "absolute", top: 0, right: 0, bottom: 0, width: 400, zIndex: 30,
          background: "rgba(3,0,20,0.95)", backdropFilter: "blur(16px)",
          borderLeft: `1px solid ${colors.border}`, overflowY: "auto", padding: 20,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: colors.text.primary }}>{selectedTeam.label}</div>
              <div style={{ fontSize: 11, color: colors.text.muted }}>Founded {selectedTeam.founded}</div>
            </div>
            <button onClick={() => setSelectedTeam(null)}
              style={{ background: "none", border: "none", color: colors.text.muted, cursor: "pointer", fontSize: 20 }}>×</button>
          </div>

          <img src={`https://flagcdn.com/w320/${selectedTeam.country.toLowerCase()}.png`} alt={selectedTeam.country}
            style={{ width: "100%", height: 80, objectFit: "cover", borderRadius: 8, marginBottom: 16 }}
            onError={(e) => { e.target.style.display = "none"; }} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 20 }}>
            {[
              ["Members", selectedTeam.members, colors.accent],
              ["Builders", selectedTeam.builders, colors.purple],
              ["Rank", `#${selectedTeam.rank}`, colors.warning],
            ].map(([l, v, c]) => (
              <div key={l} style={{ ...cardInnerStyle, textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: c, fontFamily: fonts.mono }}>{v}</div>
                <div style={{ fontSize: 9, color: colors.text.muted, textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>

          {/* Builders — clickable to open profile */}
          <div style={{ ...sectionHeader, marginBottom: 8 }}>Builders ({teamBuilders.length})</div>
          <div style={{ fontSize: 10, color: colors.text.dim, marginBottom: 8 }}>
            Click a builder to view their profile & network
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 16 }}>
            {teamBuilders.map((b) => (
              <div key={b.id}
                onClick={() => setSelectedBuilder(b)}
                style={{ ...cardInnerStyle, display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${colors.accent}30, ${colors.purple}30)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 600, color: colors.text.primary, flexShrink: 0,
                }}>
                  {b.label.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: colors.text.primary }}>{b.label}</div>
                  <div style={{ fontSize: 9, color: colors.text.dim }}>{b.xHandle}</div>
                </div>
                <StatusBadge status={b.verified} />
                <div style={{ display: "flex", gap: 3 }}>
                  {b.skills.map((s) => (
                    <span key={s} style={{ fontSize: 8, padding: "1px 4px", borderRadius: 2, background: `${colors.purple}18`, color: colors.purple }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Projects */}
          {teamProjects.length > 0 && (
            <>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>Projects ({teamProjects.length})</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 16 }}>
                {teamProjects.map((p) => (
                  <div key={p.id} style={cardInnerStyle}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: colors.text.primary }}>{p.label}</div>
                    <div style={{ fontSize: 10, color: colors.text.muted, marginTop: 2 }}>{p.description.slice(0, 100)}...</div>
                    <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                      {p.tags.map((t) => (
                        <span key={t} style={{ fontSize: 8, padding: "1px 5px", borderRadius: 2, background: `${colors.info}18`, color: colors.info }}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Events */}
          {teamEvents.length > 0 && (
            <>
              <div style={{ ...sectionHeader, marginBottom: 8 }}>Events ({teamEvents.length})</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {teamEvents.map((e) => (
                  <div key={e.id} style={{ ...cardInnerStyle, display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, color: colors.text.primary }}>{e.label}</div>
                      <div style={{ fontSize: 9, color: colors.text.muted }}>{e.date} · {e.time}</div>
                    </div>
                    <StatusBadge status={e.type} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Credits */}
      <div style={{
        position: "absolute", bottom: 20, right: 20, fontSize: 10,
        color: colors.text.dim, fontFamily: fonts.mono, zIndex: 20,
      }}>
        SuperNetwork · Superteam Global Directory
      </div>
    </div>
  );
}
