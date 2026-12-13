const BOSS_MAPS = {
  "Chillhowl": {
    title: "Tactical Arena Replay — 3-Min Perimeter Rotation",
    stages: [
      { label: "0:00 Pull (12:00)", boss: {x:200,y:34}, mt: {x:188,y:20}, ot: {x:212,y:20}, melee: [{x:182,y:58},{x:200,y:62},{x:218,y:58}], ranged: [{x:145,y:115},{x:200,y:125},{x:255,y:115},{x:175,y:155},{x:225,y:155}], puddles: [], aoe: null, note: "Anchor Chillhowl at 12:00 wall. Ranged/Healers spread 5+ yds in center." },
      { label: "0:45 Smash #1 (Run Out!)", boss: {x:200,y:34}, mt: {x:150,y:72}, ot: {x:250,y:72}, melee: [{x:165,y:96},{x:200,y:104},{x:235,y:96}], ranged: [{x:135,y:135},{x:195,y:145},{x:255,y:135},{x:165,y:180},{x:225,y:180}], puddles: [], aoe: {x:200,y:46,r:62}, note: "Frigid Squall pulls inward → Tanks & Melee run past 20-yd red ring before Furious Smash lands!" },
      { label: "0:55 Drag → 2:00", boss: {x:295,y:86}, mt: {x:310,y:74}, ot: {x:282,y:68}, melee: [{x:268,y:92},{x:276,y:106},{x:292,y:108}], ranged: [{x:140,y:125},{x:195,y:135},{x:240,y:145},{x:165,y:165},{x:215,y:170}], puddles: [{x:200,y:46,r:36}], aoe: null, note: "Puddle #1 stays at 12:00. Tank drags Chillhowl clockwise to 2:00; Melee re-engages." },
      { label: "1:45 Smash #2 → 4:00", boss: {x:342,y:180}, mt: {x:356,y:172}, ot: {x:354,y:194}, melee: [{x:318,y:162},{x:316,y:180},{x:320,y:198}], ranged: [{x:125,y:115},{x:175,y:130},{x:225,y:150},{x:145,y:160},{x:195,y:175}], puddles: [{x:200,y:46,r:36},{x:285,y:78,r:36}], aoe: {x:285,y:78,r:62}, note: "Smash #2 drops Puddle #2 at 2:00. Drag boss to 4:00; Ranged/Healers shift left toward 7–9:00." },
      { label: "3:00+ Smash #3 → 6:00", boss: {x:280,y:272}, mt: {x:294,y:284}, ot: {x:266,y:286}, melee: [{x:262,y:246},{x:280,y:242},{x:296,y:248}], ranged: [{x:110,y:95},{x:155,y:110},{x:120,y:145},{x:165,y:150},{x:140,y:185}], puddles: [{x:200,y:46,r:36},{x:285,y:78,r:36},{x:338,y:175,r:36}], aoe: {x:338,y:175,r:62}, note: "Half the rim is iced (12:00–4:00). Hold boss at 6:00 pushing toward open 8–10:00 side." }
    ]
  }
};

let mapStage = 0, mapPlaying = true, mapBoss = "";

function setMapStage(idx, pause) {
  if (pause) mapPlaying = false;
  mapStage = idx;
  updateMapDOM();
}

function toggleMapPlay() {
  mapPlaying = !mapPlaying;
  const btn = document.getElementById("map-play-btn");
  if (btn) btn.textContent = mapPlaying ? "⏸ Pause" : "▶ Play Loop";
}

function updateMapDOM() {
  const m = BOSS_MAPS[mapBoss];
  const svg = document.getElementById("tactical-svg");
  if (!m || !svg) return;
  const st = m.stages[mapStage];
  const move = (id, x, y) => {
    const el = document.getElementById(id);
    if (el) el.style.transform = `translate(${x}px, ${y}px)`;
  };
  move("m-boss", st.boss.x, st.boss.y);
  move("m-mt", st.mt.x, st.mt.y);
  move("m-ot", st.ot.x, st.ot.y);
  st.melee.forEach((pt, i) => move(`m-melee-${i}`, pt.x, pt.y));
  st.ranged.forEach((pt, i) => move(`m-ranged-${i}`, pt.x, pt.y));

  const pLayer = document.getElementById("m-puddles");
  if (pLayer) pLayer.innerHTML = st.puddles.map(p => `<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.5"/>`).join("");

  const aLayer = document.getElementById("m-aoe");
  if (aLayer) aLayer.innerHTML = st.aoe ? `<circle cx="${st.aoe.x}" cy="${st.aoe.y}" r="${st.aoe.r}" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>` : "";

  const lbl = document.getElementById("m-stage-label");
  const note = document.getElementById("m-stage-note");
  if (lbl) lbl.textContent = st.label;
  if (note) note.textContent = st.note;

  m.stages.forEach((_, i) => {
    const b = document.getElementById(`m-btn-${i}`);
    if (b) b.className = `pill ${mapStage === i ? "active" : ""}`;
  });
}

setInterval(() => {
  if (!mapPlaying || !BOSS_MAPS[mapBoss] || !document.getElementById("tactical-svg")) return;
  mapStage = (mapStage + 1) % BOSS_MAPS[mapBoss].stages.length;
  updateMapDOM();
}, 2200);

function renderBossMap(bossName) {
  if (mapBoss !== bossName) { mapBoss = bossName; mapStage = 0; }
  const m = BOSS_MAPS[bossName];
  if (!m) return "";
  const st = m.stages[mapStage];
  const tr = "transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);";
  return `
    <div style="background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:12px;">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
        <h3 style="font-size:0.88rem;text-transform:uppercase;color:var(--accent);margin:0;">🗺 ${m.title}</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button id="map-play-btn" class="pill" onclick="toggleMapPlay()">${mapPlaying ? "⏸ Pause" : "▶ Play Loop"}</button>
          ${m.stages.map((s, i) => `<button id="m-btn-${i}" class="pill ${mapStage===i?'active':''}" onclick="setMapStage(${i}, true)">${s.label}</button>`).join("")}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:minmax(260px,400px) 1fr;gap:14px;align-items:center;">
        <svg id="tactical-svg" viewBox="0 0 400 310" style="width:100%;background:#090d16;border:1px solid var(--border);border-radius:10px;">
          <circle cx="200" cy="155" r="142" fill="#0f1624" stroke="#2d3b55" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="200" y="10" fill="#64748b" font-size="9" text-anchor="middle">12:00</text>
          <text x="348" y="158" fill="#64748b" font-size="9">3:00</text>
          <text x="200" y="307" fill="#64748b" font-size="9" text-anchor="middle">6:00</text>
          <text x="42" y="158" fill="#64748b" font-size="9">9:00</text>
          <g id="m-puddles">${st.puddles.map(p => `<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.5"/>`).join("")}</g>
          <g id="m-aoe">${st.aoe ? `<circle cx="${st.aoe.x}" cy="${st.aoe.y}" r="${st.aoe.r}" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>` : ""}</g>
          <g id="m-boss" style="${tr} transform:translate(${st.boss.x}px,${st.boss.y}px)">
            <circle cx="0" cy="0" r="14" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
            <text x="0" y="3" fill="#fff" font-size="8" font-weight="bold" text-anchor="middle">BOSS</text>
          </g>
          <g id="m-mt" style="${tr} transform:translate(${st.mt.x}px,${st.mt.y}px)">
            <circle cx="0" cy="0" r="7" fill="#f59e0b"/><text x="0" y="2.5" fill="#111" font-size="6" font-weight="bold" text-anchor="middle">MT</text>
          </g>
          <g id="m-ot" style="${tr} transform:translate(${st.ot.x}px,${st.ot.y}px)">
            <circle cx="0" cy="0" r="7" fill="#fbbf24"/><text x="0" y="2.5" fill="#111" font-size="6" font-weight="bold" text-anchor="middle">OT</text>
          </g>
          ${st.melee.map((pt, i) => `<circle id="m-melee-${i}" cx="0" cy="0" r="5.5" fill="#eab308" style="${tr} transform:translate(${pt.x}px,${pt.y}px)"/>`).join("")}
          ${st.ranged.map((pt, i) => `<circle id="m-ranged-${i}" cx="0" cy="0" r="5.5" fill="#38bdf8" style="${tr} transform:translate(${pt.x}px,${pt.y}px)"/>`).join("")}
        </svg>
        <div style="font-size:0.86rem;">
          <div id="m-stage-label" style="color:var(--accent);font-weight:800;margin-bottom:6px;">${st.label}</div>
          <p id="m-stage-note" style="color:var(--text);margin-bottom:10px;">${st.note}</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:0.75rem;color:var(--muted);">
            <span>🔴 Boss</span><span>🟠 Tanks (MT/OT)</span><span>🟡 Melee</span><span>🔵 Ranged/Healers</span><span>❄️ Snowdrift Ice</span>
          </div>
        </div>
      </div>
    </div>
  `;
}
