const BOSS_MAPS = {
  "Chillhowl": {
    title: "Tactical Arena Replay — 3-Min Perimeter Rotation",
    stages: [
      { label: "0:00 Pull (12:00)", boss:, mt:, ot:, melee: [[182,58],[200,62],[218,58]], ranged: [[145,115],[200,125],[255,115],[175,155],[225,155]], puddles: [], aoe: null, note: "Anchor Chillhowl at 12:00 wall. Ranged/Healers spread 5+ yds in center." },
      { label: "0:45 Smash #1 → 2:00", boss:, mt:, ot:, melee: [[268,92],[276,106],[292,108]], ranged: [[140,125],[195,135],[240,145],[165,165],[215,170]], puddles: [[200, 46, 36]], aoe:, note: "Frigid Squall pulls inward → Run out past 20 yds before Furious Smash → Drag boss clockwise to 2:00." },
      { label: "1:45 Smash #2 → 4:00", boss:, mt:, ot:, melee: [[318,162],[316,180],[320,198]], ranged: [[125,115],[175,130],[225,150],[145,160],[195,175]], puddles: [[200, 46, 36], [285, 78, 36]], aoe:, note: "Puddles #1 & #2 chain 12:00–2:00. Drag boss to 4:00; Ranged/Healers shift left toward 7–9:00." },
      { label: "3:00+ Smash #3 → 6:00", boss:, mt:, ot:, melee: [[262,246],[280,242],[296,248]], ranged: [[110,95],[155,110],[120,145],[165,150],[140,185]], puddles: [[200, 46, 36], [285, 78, 36], [338, 175, 36]], aoe:, note: "Half the rim is iced (12:00–4:00). Hold boss at 6:00 pushing toward open 8–10:00 side." }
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
          ${st.puddles.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.5"/>`).join("")}
          ${st.aoe ? `<circle cx="${st.aoe[0]}" cy="${st.aoe[1]}" r="${st.aoe[2]}" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>` : ""}
          <circle cx="${st.boss[0]}" cy="${st.boss[1]}" r="14" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
          <text x="${st.boss[0]}" y="${st.boss[1]+3}" fill="#fff" font-size="8" font-weight="bold" text-anchor="middle">BOSS</text>
          <circle cx="${st.mt[0]}" cy="${st.mt[1]}" r="7" fill="#f59e0b"/><text x="${st.mt[0]}" y="${st.mt[1]+2.5}" fill="#111" font-size="6" font-weight="bold" text-anchor="middle">MT</text>
          <circle cx="${st.ot[0]}" cy="${st.ot[1]}" r="7" fill="#fbbf24"/><text x="${st.ot[0]}" y="${st.ot[1]+2.5}" fill="#111" font-size="6" font-weight="bold" text-anchor="middle">OT</text>
          ${st.melee.map(pt => `<circle cx="${pt[0]}" cy="${pt[1]}" r="5.5" fill="#eab308"/>`).join("")}
          ${st.ranged.map(pt => `<circle cx="${pt[0]}" cy="${pt[1]}" r="5.5" fill="#38bdf8"/>`).join("")}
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
