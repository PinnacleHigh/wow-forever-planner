const BOSS_MAPS = {
  
"Chillhowl": {
    title: "Tactical Arena Replay — Perimeter Rotation & Frigid Squall",
    stages: [
      { label: "1. Edge Pull & Raid Spread", boss: {x:200,y:34}, mt: {x:188,y:20}, ot: {x:212,y:20}, melee: [{x:182,y:58},{x:200,y:62},{x:218,y:58}], ranged: [{x:145,y:115},{x:200,y:125},{x:255,y:115},{x:175,y:155},{x:225,y:155}], puddles: [], aoe: null, note: "Anchor Chillhowl against the outer wall. Ranged/Healers spread 5+ yds apart in the center floor." },
      { label: "2. Frigid Squall & Furious Smash", boss: {x:200,y:34}, mt: {x:142,y:80}, ot: {x:258,y:80}, melee: [{x:160,y:106},{x:200,y:114},{x:240,y:106}], ranged: [{x:135,y:135},{x:195,y:145},{x:255,y:135},{x:165,y:180},{x:225,y:180}], puddles: [], aoe: {x:200,y:46,r:62}, note: "Frigid Squall pulls inward — Tanks & Melee run past the 20-yd red ring before Furious Smash lands." },
      { label: "3. Snowdrift & Clockwise Drag", boss: {x:295,y:86}, mt: {x:310,y:74}, ot: {x:282,y:68}, melee: [{x:268,y:92},{x:276,y:106},{x:292,y:108}], ranged: [{x:140,y:125},{x:195,y:135},{x:240,y:145},{x:165,y:165},{x:215,y:170}], puddles: [{x:200,y:46,r:36}], aoe: null, note: "Furious Smash leaves a permanent Snowdrift puddle — drag Chillhowl clockwise along the rim to clean floor." },
      { label: "4. Chain Puddles & Raid Shift", boss: {x:342,y:180}, mt: {x:356,y:172}, ot: {x:354,y:194}, melee: [{x:318,y:162},{x:316,y:180},{x:320,y:198}], ranged: [{x:125,y:115},{x:175,y:130},{x:225,y:150},{x:145,y:160},{x:195,y:175}], puddles: [{x:200,y:46,r:36},{x:285,y:78,r:36}], aoe: {x:285,y:78,r:62}, note: "Continue rotating clockwise after each Smash while Ranged/Healers shift toward the open side of the cavern." }
    ]
  },
  "Khalith & Broodweaver Arrax": {
    title: "Tactical Arena Replay — Twin Stack, Fixate Kite & Spiderlings",
    stages: [
      { label: "1. Twin Stack & Cleave", boss: {x:185,y:110}, mt: {x:172,y:92}, ot: {x:215,y:92}, melee: [{x:175,y:136},{x:198,y:138},{x:220,y:136}], ranged: [{x:130,y:215},{x:175,y:225},{x:225,y:225},{x:270,y:215},{x:200,y:255}], puddles: [{x:215,y:110,r:14}], aoe: null, note: "Stack Khalith & Arrax side-by-side in upper-center so melee cleave both evenly." },
      { label: "2. Fixate Kite Circle", boss: {x:145,y:140}, mt: {x:215,y:95}, ot: {x:215,y:110}, melee: [{x:188,y:132},{x:208,y:136},{x:228,y:132}], ranged: [{x:115,y:165},{x:170,y:225},{x:225,y:225},{x:270,y:215},{x:200,y:255}], puddles: [{x:215,y:110,r:14}], aoe: {x:145,y:140,r:30}, note: "Khalith Fixates a random player for 20s — slow her and kite in a tight circle near Arrax." },
      { label: "3. Deepfrost Spiderlings", boss: {x:190,y:112}, mt: {x:175,y:92}, ot: {x:218,y:92}, melee: [{x:180,y:136},{x:200,y:138},{x:220,y:136}], ranged: [{x:140,y:205},{x:180,y:215},{x:220,y:215},{x:260,y:205},{x:200,y:245}], puddles: [{x:215,y:110,r:14},{x:165,y:125,r:18},{x:235,y:125,r:18}], aoe: null, note: "Frost Nova / snare Deepfrost Spiderlings onto the twin bosses and AoE cleave down." }
    ]
  },
  "Amethrax": {
    title: "Tactical Arena Replay — Frontal Tank Swap & Crystal Spire Dodge",
    stages: [
      { label: "1. Center Hold & Frontal Cone", boss: {x:200,y:120}, mt: {x:200,y:92}, ot: {x:226,y:96}, melee: [{x:182,y:146},{x:200,y:150},{x:218,y:146}], ranged: [{x:125,y:210},{x:170,y:225},{x:230,y:225},{x:275,y:210},{x:200,y:250}], puddles: [], aoe: {x:200,y:92,r:26}, note: "Face Amethrax North away from raid. MT takes Crystal Breaker + Jagged Wounds → OT taunts." },
      { label: "2. Unstable Amethyst & Spires", boss: {x:200,y:120}, mt: {x:222,y:92}, ot: {x:192,y:92}, melee: [{x:182,y:146},{x:200,y:150},{x:218,y:146}], ranged: [{x:110,y:190},{x:155,y:245},{x:245,y:245},{x:290,y:190},{x:200,y:265}], puddles: [{x:140,y:215,r:20},{x:260,y:215,r:20},{x:155,y:135,r:15},{x:245,y:135,r:15}], aoe: null, note: "Ranged step out of purple Unstable Amethyst pools; Crystal Spires spawn around mid-room." },
      { label: "3. Spire Launch & Geode Pulse", boss: {x:160,y:145}, mt: {x:142,y:128}, ot: {x:172,y:122}, melee: [{x:155,y:172},{x:176,y:174},{x:192,y:166}], ranged: [{x:110,y:215},{x:165,y:250},{x:235,y:250},{x:285,y:215},{x:200,y:268}], puddles: [{x:140,y:215,r:20},{x:260,y:215,r:20}], aoe: {x:160,y:145,r:75}, note: "Tank kites boss away from Spires before Crystal Launch; pre-pop Arcane Prot for Geode Pulse." }
    ]
  },
    "Elder Tangleclaw": {
    title: "Tactical Arena Replay — 4-Totem Kill Order & 30% Resurgence",
    stages: [
      { label: "1. Center Hold & 2 Totems", boss: {x:200,y:140}, mt: {x:200,y:115}, ot: {x:224,y:120}, melee: [{x:184,y:164},{x:200,y:168},{x:216,y:164}], ranged: [{x:135,y:215},{x:180,y:228},{x:220,y:228},{x:265,y:215},{x:200,y:255}], puddles: [{x:145,y:125,r:14},{x:255,y:125,r:14}], aoe: null, note: "Hold boss center. Boss spawns 2 totems at a time — single-target swap immediately (AoE misses totems)." },
      { label: "2. 30% HP: #1 Fire Totem", boss: {x:200,y:145}, mt: {x:200,y:120}, ot: {x:235,y:155}, melee: [{x:152,y:115},{x:162,y:126},{x:145,y:132}], ranged: [{x:125,y:195},{x:175,y:225},{x:225,y:225},{x:275,y:195},{x:200,y:255}], puddles: [{x:145,y:115,r:16},{x:255,y:115,r:16},{x:145,y:185,r:16},{x:255,y:185,r:16}], aoe: {x:145,y:115,r:28}, note: "At 30% HP Totemic Resurgence spawns all 4: Burn #1 Fire Totem (top-left) first to stop Flame Nova!" },
      { label: "3. #2 Wind → #3 Water → #4 Earth", boss: {x:200,y:145}, mt: {x:200,y:120}, ot: {x:248,y:178}, melee: [{x:242,y:118},{x:258,y:128},{x:265,y:115}], ranged: [{x:125,y:195},{x:175,y:225},{x:225,y:225},{x:275,y:195},{x:200,y:255}], puddles: [{x:255,y:115,r:16},{x:145,y:185,r:16},{x:255,y:185,r:16}], aoe: {x:255,y:115,r:28}, note: "Swap #2 Wind Totem (stops Furious Assault), break #3 Water bubble if healer trapped, OT grabs #4 Earth Rumblers." }
    ]
  },
    "Well of Sorrow": {
    title: "Tactical Arena Replay — Wide Spread & Corrupted Tears (4:00 Enrage)",
    stages: [
      { label: "1. Wide Raid Spread", boss: {x:200,y:145}, mt: {x:200,y:118}, ot: {x:224,y:122}, melee: [{x:180,y:168},{x:200,y:172},{x:220,y:168}], ranged: [{x:105,y:120},{x:125,y:215},{x:200,y:245},{x:275,y:215},{x:295,y:120}], puddles: [], aoe: null, note: "Spread around Well of Sorrow to minimize splash; burn hard from pull against the 4:00 enrage." },
      { label: "2. Corrupted Tears Spawn", boss: {x:200,y:145}, mt: {x:200,y:118}, ot: {x:140,y:155}, melee: [{x:180,y:168},{x:200,y:172},{x:220,y:168}], ranged: [{x:105,y:120},{x:125,y:215},{x:200,y:245},{x:275,y:215},{x:295,y:120}], puddles: [{x:135,y:155,r:16},{x:265,y:155,r:16}], aoe: {x:200,y:145,r:48}, note: "Ranged swap to destroy Corrupted Tears quickly while tanks/healers mitigate Hydraulic Press & Power Overwhelming." },
      { label: "3. High-Stack Final Burn", boss: {x:200,y:145}, mt: {x:224,y:122}, ot: {x:200,y:118}, melee: [{x:180,y:168},{x:200,y:172},{x:220,y:168}], ranged: [{x:105,y:120},{x:125,y:215},{x:200,y:245},{x:275,y:215},{x:295,y:120}], puddles: [], aoe: {x:200,y:145,r:68}, note: "Pop remaining offensive cooldowns, Spellblasting/Frenzy pots, and Mana Runes to beat the 4:00 Berserk." }
    ]
  },
    "Locked Wing (Ravus, Darlissa, Del'lynar, Sonya)": {
    title: "Tactical Arena Replay — Twin Separation & Interrupts",
    stages: [
      { label: "1. Split Ravus & Darlissa", boss: {x:150,y:120}, mt: {x:140,y:96}, ot: {x:255,y:96}, melee: [{x:138,y:144},{x:155,y:146},{x:248,y:144}], ranged: [{x:125,y:215},{x:175,y:225},{x:225,y:225},{x:275,y:215},{x:200,y:255}], puddles: [{x:255,y:120,r:14}], aoe: null, note: "Separate Ravus (left) & Darlissa (right). Assign kicks on Darlissa's Shadow Volley and decurse rapidly." },
      { label: "2. Demon Add CC & Focus Burn", boss: {x:150,y:120}, mt: {x:140,y:96}, ot: {x:255,y:96}, melee: [{x:242,y:142},{x:255,y:146},{x:268,y:142}], ranged: [{x:125,y:215},{x:175,y:225},{x:225,y:225},{x:275,y:215},{x:200,y:255}], puddles: [{x:255,y:120,r:14},{x:200,y:85,r:14}], aoe: {x:255,y:120,r:34}, note: "Warlocks Enslave/Banish demon adds; burn Darlissa down first while healers rotate Shadow Protection." }
    ]
  }
};


let mapBoss = "", mapPlaying = true, mapTime = 0, lastTick = performance.now();
const STAGE_MS = 2400;

function setMapStage(idx, pause) {
  if (pause) mapPlaying = false;
  mapTime = idx * STAGE_MS;
  const btn = document.getElementById("map-play-btn");
  if (btn) btn.textContent = mapPlaying ? "⏸ Pause" : "▶ Play Loop";
  drawFrame(idx, idx, 0);
}

function toggleMapPlay() {
  mapPlaying = !mapPlaying;
  lastTick = performance.now();
  const btn = document.getElementById("map-play-btn");
  if (btn) btn.textContent = mapPlaying ? "⏸ Pause" : "▶ Play Loop";
}

function lerp(a, b, t) { return a + (b - a) * t; }
function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

function drawFrame(i0, i1, rawT) {
  const m = BOSS_MAPS[mapBoss];
  if (!m || !document.getElementById("tactical-svg")) return;
  const s0 = m.stages[i0], s1 = m.stages[i1];
  const t = ease(Math.min(1, rawT * 1.45));

  const setPos = (id, p0, p1) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("transform", `translate(${lerp(p0.x, p1.x, t).toFixed(1)}, ${lerp(p0.y, p1.y, t).toFixed(1)})`);
  };
  setPos("m-boss", s0.boss, s1.boss);
  setPos("m-mt", s0.mt, s1.mt);
  setPos("m-ot", s0.ot, s1.ot);
  s0.melee.forEach((pt, i) => setPos(`m-melee-${i}`, pt, s1.melee[i]));
  s0.ranged.forEach((pt, i) => setPos(`m-ranged-${i}`, pt, s1.ranged[i]));

  const cur = rawT > 0.35 ? s1 : s0;
  const activeIdx = rawT > 0.35 ? i1 : i0;

  const pLayer = document.getElementById("m-puddles");
  if (pLayer) {
    pLayer.innerHTML = s1.puddles.map((p, idx) => {
      const isNew = idx >= s0.puddles.length;
      const scale = isNew ? Math.min(1, rawT * 1.8) : 1;
      return `<circle cx="${p.x}" cy="${p.y}" r="${(p.r * scale).toFixed(1)}" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="1.5"/>`;
    }).join("");
  }

  const aLayer = document.getElementById("m-aoe");
  if (aLayer) {
    if (cur.aoe) {
      const pulseR = cur.aoe.r * (0.72 + 0.28 * Math.sin(rawT * Math.PI * 3));
      aLayer.innerHTML = `<circle cx="${cur.aoe.x}" cy="${cur.aoe.y}" r="${pulseR.toFixed(1)}" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>`;
    } else {
      aLayer.innerHTML = "";
    }
  }

  const lbl = document.getElementById("m-stage-label");
  const note = document.getElementById("m-stage-note");
  if (lbl) lbl.textContent = cur.label;
  if (note) note.textContent = cur.note;

  m.stages.forEach((_, i) => {
    const b = document.getElementById(`m-btn-${i}`);
    if (b) b.className = `pill ${activeIdx === i ? "active" : ""}`;
  });
}

function tickMap(now) {
  const dt = now - lastTick;
  lastTick = now;
  const m = BOSS_MAPS[mapBoss];
  if (mapPlaying && m && document.getElementById("tactical-svg")) {
    const total = m.stages.length * STAGE_MS;
    mapTime = (mapTime + dt) % total;
    const i0 = Math.floor(mapTime / STAGE_MS);
    const i1 = (i0 + 1) % m.stages.length;
    const rawT = (mapTime % STAGE_MS) / STAGE_MS;
    drawFrame(i0, i1, rawT);
  }
  requestAnimationFrame(tickMap);
}
requestAnimationFrame(tickMap);

function renderBossMap(bossName) {
  if (mapBoss !== bossName) { mapBoss = bossName; mapTime = 0; mapPlaying = true; }
  const m = BOSS_MAPS[bossName];
  if (!m) return "";
  const st = m.stages[0];
  return `
    <div style="background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:12px;">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
        <h3 style="font-size:0.88rem;text-transform:uppercase;color:var(--accent);margin:0;">🗺 ${m.title}</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button id="map-play-btn" class="pill" onclick="toggleMapPlay()">${mapPlaying ? "⏸ Pause" : "▶ Play Loop"}</button>
          ${m.stages.map((s, i) => `<button id="m-btn-${i}" class="pill ${i===0?'active':''}" onclick="setMapStage(${i}, true)">${s.label}</button>`).join("")}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:minmax(260px,400px) 1fr;gap:14px;align-items:center;">
        <svg id="tactical-svg" viewBox="0 0 400 310" style="width:100%;background:#090d16;border:1px solid var(--border);border-radius:10px;">
          <circle cx="200" cy="155" r="142" fill="#0f1624" stroke="#2d3b55" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="200" y="10" fill="#64748b" font-size="9" text-anchor="middle">12:00</text>
          <text x="348" y="158" fill="#64748b" font-size="9">3:00</text>
          <text x="200" y="307" fill="#64748b" font-size="9" text-anchor="middle">6:00</text>
          <text x="42" y="158" fill="#64748b" font-size="9">9:00</text>
          <g id="m-puddles"></g>
          <g id="m-aoe"></g>
          <g id="m-boss" transform="translate(${st.boss.x},${st.boss.y})">
            <circle cx="0" cy="0" r="14" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>
            <text x="0" y="3" fill="#fff" font-size="8" font-weight="bold" text-anchor="middle">BOSS</text>
          </g>
          <g id="m-mt" transform="translate(${st.mt.x},${st.mt.y})">
            <circle cx="0" cy="0" r="7" fill="#f59e0b"/><text x="0" y="2.5" fill="#111" font-size="6" font-weight="bold" text-anchor="middle">MT</text>
          </g>
          <g id="m-ot" transform="translate(${st.ot.x},${st.ot.y})">
            <circle cx="0" cy="0" r="7" fill="#fbbf24"/><text x="0" y="2.5" fill="#111" font-size="6" font-weight="bold" text-anchor="middle">OT</text>
          </g>
          ${st.melee.map((pt, i) => `<circle id="m-melee-${i}" cx="0" cy="0" r="5.5" fill="#eab308" transform="translate(${pt.x},${pt.y})"/>`).join("")}
          ${st.ranged.map((pt, i) => `<circle id="m-ranged-${i}" cx="0" cy="0" r="5.5" fill="#38bdf8" transform="translate(${pt.x},${pt.y})"/>`).join("")}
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

