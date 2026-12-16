const ROSTER_SPECS = {
  "": { label: "— Empty —", role: "", color: "#475569", buffs: [] },
  "Warrior (Prot)": { label: "Warrior (Prot)", role: "Tank", color: "#C79C6E", buffs: ["Battle Shout", "Sunder Armor"] },
  "Warrior (Arms/Fury)": { label: "Warrior (Arms/Fury)", role: "Melee", color: "#C79C6E", buffs: ["Battle Shout", "Sunder Armor"] },
  "Paladin (Prot)": { label: "Paladin (Prot)", role: "Tank", color: "#F58CBA", buffs: ["Blessing of Kings", "Blessing of Might", "Blessing of Wisdom"] },
  "Paladin (Ret)": { label: "Paladin (Ret)", role: "Melee", color: "#F58CBA", buffs: ["Blessing of Kings", "Blessing of Might", "Blessing of Wisdom"] },
  "Paladin (Holy)": { label: "Paladin (Holy)", role: "Healer", color: "#F58CBA", buffs: ["Blessing of Kings", "Blessing of Might", "Blessing of Wisdom"] },
  "Druid (Feral Tank)": { label: "Druid (Feral Tank)", role: "Tank", color: "#FF7D0A", buffs: ["Mark of the Wild", "Leader of the Pack"] },
  "Druid (Feral DPS)": { label: "Druid (Feral DPS)", role: "Melee", color: "#FF7D0A", buffs: ["Mark of the Wild", "Leader of the Pack"] },
  "Druid (Balance)": { label: "Druid (Balance)", role: "Ranged", color: "#FF7D0A", buffs: ["Mark of the Wild", "Moonkin Aura"] },
  "Druid (Resto)": { label: "Druid (Resto)", role: "Healer", color: "#FF7D0A", buffs: ["Mark of the Wild"] },
  "Rogue": { label: "Rogue", role: "Melee", color: "#FFF569", buffs: ["Expose Armor"] },
  "Shaman (Enhancement)": { label: "Shaman (Enhancement)", role: "Melee", color: "#0070DE", buffs: ["Windfury / Grace", "Strength of Earth", "Mana Spring"] },
  "Shaman (Elemental)": { label: "Shaman (Elemental)", role: "Ranged", color: "#0070DE", buffs: ["Windfury / Grace", "Strength of Earth", "Mana Spring"] },
  "Shaman (Resto)": { label: "Shaman (Resto)", role: "Healer", color: "#0070DE", buffs: ["Windfury / Grace", "Strength of Earth", "Mana Spring"] },
  "Hunter": { label: "Hunter", role: "Ranged", color: "#ABD473", buffs: ["Trueshot Aura"] },
  "Mage": { label: "Mage", role: "Ranged", color: "#40C7EB", buffs: ["Arcane Intellect"] },
  "Warlock": { label: "Warlock", role: "Ranged", color: "#8787ED", buffs: ["Blood Pact / Curse"] },
  "Priest (Shadow)": { label: "Priest (Shadow)", role: "Ranged", color: "#FFFFFF", buffs: ["Power Word: Fortitude", "Divine Spirit"] },
  "Priest (Holy)": { label: "Priest (Holy)", role: "Healer", color: "#FFFFFF", buffs: ["Power Word: Fortitude", "Divine Spirit"] },
  "Priest (Disc)": { label: "Priest (Disc)", role: "Healer", color: "#FFFFFF", buffs: ["Power Word: Fortitude", "Divine Spirit"] }
};

const ROSTER_BUFFS = [
  "Battle Shout", "Leader of the Pack", "Trueshot Aura", "Windfury / Grace",
  "Strength of Earth", "Moonkin Aura", "Blessing of Kings", "Blessing of Might",
  "Blessing of Wisdom", "Power Word: Fortitude", "Mark of the Wild", "Arcane Intellect",
  "Mana Spring", "Divine Spirit", "Blood Pact / Curse", "Sunder Armor", "Expose Armor"
];

const ROSTER_KEY = "wow_forever_rosters_v2";
let raidRoster = JSON.parse(localStorage.getItem(ROSTER_KEY) || "null") ||
  Array.from({ length: 10 }, () => ({ spec: "", name: "" }));

function saveRoster() {
  localStorage.setItem(ROSTER_KEY, JSON.stringify(raidRoster));
}

function setRosterSlot(idx, field, val) {
  raidRoster[idx][field] = val;
  saveRoster();
  if (field === "spec") renderRosterPanel();
}

function addRosterSlot() {
  if (raidRoster.length >= 40) return;
  raidRoster.push({ spec: "", name: "" });
  saveRoster();
  renderRosterPanel();
}

function clearRoster() {
  raidRoster = Array.from({ length: 10 }, () => ({ spec: "", name: "" }));
  saveRoster();
  renderRosterPanel();
}

function rolePoint(role, idx, s0, s1, t) {
  const mix = (a, b) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const spread = (pts, i, yShift) => {
    if (i < pts.length) return { x: pts[i].x, y: Math.min(295, pts[i].y + yShift) };
    const base = pts[i % pts.length];
    const row = Math.floor(i / pts.length);
    const offset = ((i % 2 === 0) ? 1 : -1) * (12 * row);
    return { x: Math.max(20, Math.min(380, base.x + offset)), y: Math.min(295, base.y + yShift + row * 10) };
  };
  const tankPts = [mix(s0.mt, s1.mt), mix(s0.ot, s1.ot)];
  const meleePts = s0.melee.map((p, i) => mix(p, s1.melee[i]));
  const rangedPts = s0.ranged.map((p, i) => mix(p, s1.ranged[i]));
  if (role === "Tank") return spread(tankPts, idx, 0);
  const staticIds = ["m-mt", "m-ot", "m-melee-0", "m-melee-1", "m-melee-2", "m-ranged-0", "m-ranged-1", "m-ranged-2", "m-ranged-3", "m-ranged-4"];
  let layer = document.getElementById("m-roster-dots");
  if (!filled.length) {
    staticIds.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = ""; });
    if (layer) layer.innerHTML = "";
    return;
  }
  staticIds.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = "none"; });
  if (!layer) {
    layer = document.createElementNS("http:" + "https://w3.org", "g");
    layer.id = "m-roster-dots";
    svg.appendChild(layer);
  }

function syncDynamicDots(i0, i1, rawT) {
  const svg = document.getElementById("tactical-svg");
  const m = (typeof BOSS_MAPS !== "undefined") && BOSS_MAPS[mapBoss];
  if (!svg || !m) return;
  const filled = raidRoster.filter(r => r.spec && ROSTER_SPECS[r.spec]?.role);
  const staticIds = ["m-mt", "m-ot", "m-melee-0", "m-melee-1", "m-melee-2", "m-ranged-0", "m-ranged-1", "m-ranged-2", "m-ranged-3", "m-ranged-4"];
     layer = document.createElementNS("http://w3.org", "g");
  if (!filled.length) {
    staticIds.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = ""; });
    if (layer) layer.innerHTML = "";
    return;
  }
  staticIds.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = "none"; });
  if (!layer) {
    layer = document.createElementNS("http://w3.org", "g");
    layer.id = "m-roster-dots";
    svg.appendChild(layer);
  }
  const s0 = m.stages[i0], s1 = m.stages[i1];
  const t = ease(Math.min(1, rawT * 1.45));
  const groups = { Tank: [], Melee: [], Ranged: [], Healer: [] };
  filled.forEach(r => groups[ROSTER_SPECS[r.spec].role].push(r));
  const shapes = [];
  Object.entries(groups).forEach(([role, list]) => {
    list.forEach((r, idx) => {
      const info = ROSTER_SPECS[r.spec];
      const pt = rolePoint(role, idx, s0, s1, t);
      const rad = role === "Tank" ? 7 : 5.5;
      const tip = (r.name || r.spec) + " — " + role;
      const tag = role === "Tank"
        ? '<text x="0" y="2.4" fill="#111" font-size="5.5" font-weight="bold" text-anchor="middle">' + (idx === 0 ? "MT" : idx === 1 ? "OT" : "T" + (idx + 1)) + "</text>"
        : "";
      shapes.push(
        '<g transform="translate(' + pt.x.toFixed(1) + "," + pt.y.toFixed(1) + ')">' +
        "<title>" + tip.replace(/</g, "&lt;") + "</title>" +
        '<circle cx="0" cy="0" r="' + rad + '" fill="' + info.color + '" stroke="#0b0e14" stroke-width="1"/>' +
        tag + "</g>"
      );
    });
  });
  layer.innerHTML = shapes.join("");
}

function renderRosterPanel() {
  const panel = document.getElementById("roster-panel");
  if (!panel) return;
  const activeBuffs = new Set();
  const counts = { Tank: 0, Melee: 0, Ranged: 0, Healer: 0 };
  raidRoster.forEach(s => {
    const info = ROSTER_SPECS[s.spec];
    if (info && info.role) {
      counts[info.role]++;
      info.buffs.forEach(b => activeBuffs.add(b));
    }
  });
  const opts = (sel) => Object.entries(ROSTER_SPECS)
    .map(([k, v]) => '<option value="' + k + '"' + (sel === k ? " selected" : "") + ">" + v.label + "</option>").join("");
  const rows = raidRoster.map((entry, idx) => {
    const info = ROSTER_SPECS[entry.spec] || ROSTER_SPECS[""];
    return [
      '<div style="display:grid;grid-template-columns:34px 12px 1fr 70px 135px;gap:8px;align-items:center;padding:6px 8px;background:var(--panel-2);border:1px solid var(--border);border-radius:8px;margin-bottom:6px;">',
      '<span style="font-size:0.78rem;color:var(--muted);">#' + (idx + 1) + "</span>",
      '<span style="width:11px;height:11px;border-radius:50%;background:' + info.color + ';display:inline-block;"></span>',
      '<select onchange="setRosterSlot(' + idx + ',\'spec\',this.value)" style="background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:4px 6px;font-size:0.8rem;">' + opts(entry.spec) + "</select>",
      '<span style="font-size:0.74rem;font-weight:700;color:var(--accent);text-align:center;">' + (info.role || "—") + "</span>",
      '<input type="text" value="' + entry.name.replace(/"/g, "&quot;") + '" placeholder="Player name" onchange="setRosterSlot(' + idx + ',\'name\',this.value)" style="background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:4px 6px;font-size:0.8rem;" />',
      "</div>"
    ].join("");
  }).join("");
  const buffList = ROSTER_BUFFS.map(b => {
    const on = activeBuffs.has(b);
    return '<div style="display:flex;justify-content:space-between;padding:4px 8px;border-radius:6px;margin-bottom:4px;font-size:0.78rem;background:' + (on ? "rgba(16,185,129,0.14)" : "var(--panel-2)") + ";color:" + (on ? "#10b981" : "var(--muted)") + ';"><span>' + b + "</span><span>" + (on ? "✓" : "—") + "</span></div>";
  }).join("");
  panel.innerHTML = [
    '<div style="background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:16px;">',
    '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">',
    '<h3 style="font-size:0.9rem;text-transform:uppercase;color:var(--accent);margin:0;">Raid Team (' + counts.Tank + "T / " + counts.Melee + "M / " + counts.Ranged + "R / " + counts.Healer + "H)</h3>",
    '<div style="display:flex;gap:6px;"><button class="pill" onclick="addRosterSlot()">+ Add Slot</button><button class="pill" onclick="clearRoster()">Clear Comp</button></div>',
    "</div>",
    '<div style="display:grid;grid-template-columns:1fr 230px;gap:14px;align-items:start;">',
    "<div>" + rows + "</div>",
    '<div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px;"><div style="font-size:0.78rem;font-weight:800;color:var(--accent);margin-bottom:6px;text-transform:uppercase;">Raid Buffs</div>' + buffList + "</div>",
    "</div></div>"
  ].join("");
}

function initRosterTab() {
  const tabsWrap = document.querySelector(".page-tabs");
  if (!tabsWrap || document.getElementById("roster-tab-btn")) return;
  const tabs = Array.from(tabsWrap.querySelectorAll(".page-tab"));
  const btn = document.createElement("button");
  btn.id = "roster-tab-btn";
  btn.className = "page-tab";
  btn.textContent = "Raid Team";
  if (tabs.length >= 2) tabsWrap.insertBefore(btn, tabs[1]);
  else tabsWrap.appendChild(btn);

  const panel = document.createElement("div");
  panel.id = "roster-panel";
  panel.style.display = "none";
  tabsWrap.parentElement.insertAdjacentElement("afterend", panel);

  const hideRoster = () => {
    btn.classList.remove("active");
    panel.style.display = "none";
    Array.from(panel.parentElement.children).forEach(el => {
      if (el !== panel && el !== tabsWrap.parentElement && el.dataset.rosterHidden === "1") {
        el.style.display = "";
        delete el.dataset.rosterHidden;
      }
    });
  };
  tabs.forEach(t => t.addEventListener("click", hideRoster));
  btn.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
    Array.from(panel.parentElement.children).forEach(el => {
      if (el !== panel && el !== tabsWrap.parentElement && el.style.display !== "none") {
        el.dataset.rosterHidden = "1";
        el.style.display = "none";
      }
    });
    panel.style.display = "block";
    renderRosterPanel();
  });

  if (typeof window.drawFrame === "function") {
    const origDraw = window.drawFrame;
    window.drawFrame = function(i0, i1, rawT) {
      origDraw.apply(this, arguments);
      syncDynamicDots(i0, i1, rawT);
    };
  }
}

window.addEventListener("DOMContentLoaded", initRosterTab);

