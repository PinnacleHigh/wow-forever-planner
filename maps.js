const BOSS_MAPS = {
  "Chillhowl": {
    title: "Tactical Arena Replay — 3-Min Perimeter Rotation",
    stages: [
      { label: "0:00 Pull (12:00)", boss: {x:200,y:34}, mt: {x:188,y:20}, ot: {x:212,y:20}, melee: [{x:182,y:58},{x:200,y:62},{x:218,y:58}], ranged: [{x:145,y:115},{x:200,y:125},{x:255,y:115},{x:175,y:155},{x:225,y:155}], puddles: [], aoe: null, note: "Anchor Chillhowl at 12:00 wall. Ranged/Healers spread 5+ yds in center." },
      { label: "0:45 Smash #1 → 2:00", boss: {x:295,y:86}, mt: {x:310,y:74}, ot: {x:282,y:68}, melee: [{x:268,y:92},{x:276,y:106},{x:292,y:108}], ranged: [{x:140,y:125},{x:195,y:135},{x:240,y:145},{x:165,y:165},{x:215,y:170}], puddles: [{x:200,y:46,r:36}], aoe: {x:200,y:46,r:62}, note: "Frigid Squall pulls inward → Run out past 20 yds before Furious Smash → Drag boss clockwise to 2:00." },
      { label: "1:45 Smash #2 → 4:00", boss: {x:342,y:180}, mt: {x:356,y:172}, ot: {x:354,y:194}, melee: [{x:318,y:162},{x:316,y:180},{x:320,y:198}], ranged: [{x:125,y:115},{x:175,y:130},{x:225,y:150},{x:145,y:160},{x:195,y:175}], puddles: [{x:200,y:46,r:36},{x:285,y:78,r:36}], aoe: {x:285,y:78,r:62}, note: "Puddles #1 & #2 chain 12:00–2:00. Drag boss to 4:00; Ranged/Healers shift left toward 7–9:00." },
      { label: "3:00+ Smash #3 → 6:00", boss: {x:280,y:272}, mt: {x:294,y:284}, ot: {x:266,y:286}, melee: [{x:262,y:246},{x:280,y:242},{x:296,y:248}], ranged: [{x:110,y:95},{x:155,y:110},{x:120,y:145},{x:165,y:150},{x:140,y:185}], puddles: [{x:200,y:46,r:36},{x:285,y:78,r:36},{x:338,y:175,r:36}], aoe: {x:338,y:175,r:62}, note: "Half the rim is iced (12:00–4:00). Hold boss at 6:00 pushing toward open 8–10:00 side." }
    ]
  }
};

let mapStage = 0, mapPlaying = true, mapBoss = "";
setInterval(() => {
  if (!mapPlaying || !BOSS_MAPS[mapBoss]) return;
  mapStage = (mapStage + 1) % BOSS_MAPS[mapBoss].stages.length;
  if (typeof render === "function") render();
}, 2400);

function renderBossMap(bossName) {
  if (mapBoss !== bossName) { mapBoss = bossName; mapStage = 0; }
  const m = BOSS_MAPS[bossName];
  if (!m) return "";
  const st = m.stages[mapStage];
  return `
    <div style="background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:12px;">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
        <h3 style="font-size:0.88rem;text-transform:uppercase;color:var(--accent);margin:0;">🗺 ${m.title}</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button class="pill" onclick="mapPlaying=!mapPlaying;render()">${mapPlaying ? "⏸ Pause" : "▶ Play Loop"}</button>
          ${m.stages.map((s, i) => `<button class="pill ${mapStage===i?'active':''}" onclick="mapPlaying=false;mapStage=${i};render()">${s.label}</button>`).join("")}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:minmax(260px,400px) 1fr;gap:14px;align-items:center;">
        <svg viewBox="0 0 400 310" style="width:100%;background:#090d16;border:1px solid var(--border);border-radius:10px;">
          <circle cx="200" cy="155" r="142" fill="#0f1624" stroke="#2d3b55" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="200" y="10" fill="#64748b" font-size="9" text-anchor="middle">12:00</text>
          <text x="348" y="158" fill="#64748b" font-size="9">3:00</text>
          <text x="200" y="307" fill="#64748b" font-size="9" text-anchor="middle">6:00</text>
          <text x="42" y="158" fill="#64748b" font-size="9">9:00</text>
          ${st.puddles.map(p => `<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.5"/>`).join("")}
          ${st.aoe ? `<circle cx="${st.aoe.x}" cy="${st.aoe.y}" r="${st.aoe.r}" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>` : ""}
          <circle cx="${st.boss.x}" cy="${st.boss.y}" r="14" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
          <text x="${st.boss.x}" y="${st.boss.y+3}" fill="#fff" font-size="8" font-weight="bold" text-anchor="middle">BOSS</text>
          <circle cx="${st.mt.x}" cy="${st.mt.y}" r="7" fill="#f59e0b"/><text x="${st.mt.x}" y="${st.mt.y+2.5}" fill="#111" font-size="6" font-weight="bold" text-anchor="middle">MT</text>
          <circle cx="${st.ot.x}" cy="${st.ot.y}" r="7" fill="#fbbf24"/><text x="${st.ot.x}" y="${st.ot.y+2.5}" fill="#111" font-size="6" font-weight="bold" text-anchor="middle">OT</text>
          ${st.melee.map(pt => `<circle cx="${pt.x}" cy="${pt.y}" r="5.5" fill="#eab308"/>`).join("")}
          ${st.ranged.map(pt => `<circle cx="${pt.x}" cy="${pt.y}" r="5.5" fill="#38bdf8"/>`).join("")}
        </svg>
        <div style="font-size:0.86rem;">
          <div style="color:var(--accent);font-weight:800;margin-bottom:6px;">${st.label}</div>
          <p style="color:var(--text);margin-bottom:10px;">${st.note}</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:0.75rem;color:var(--muted);">
            <span>🔴 Boss</span><span>🟠 Tanks (MT/OT)</span><span>🟡 Melee</span><span>🔵 Ranged/Healers</span><span>❄️ Snowdrift Ice</span>
          </div>
        </div>
      </div>
    </div>
  `;
}
