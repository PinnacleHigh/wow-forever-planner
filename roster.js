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
  const spread = (pts, i, yOff) => {
    const b = pts[i % pts.length], row = Math.floor(i / pts.length);
    const dx = row ? ((i % 2 ? -1 : 1) * 12 * row) : 0;
    return { x: Math.max(20, Math.min(380, b.x + dx)), y: Math.min(295, b.y + yOff + row * 10) };
  };
  const zones = {
    Tank: [mix(s0.mt, s1.mt), mix(s0.ot, s1.ot)],
    Melee: s0.melee.map((p, i) => mix(p, s1.melee[i])),
    Ranged: s0.ranged.map((p, i) => mix(p, s1.ranged[i]))
  };
  return spread(zones[role] || zones.Ranged, idx, role === "Healer" ? 18 : 0);
}
