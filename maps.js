const BOSS_MAPS = {
  "Chillhowl": {
    title: "Tactical Arena Replay — Full 7-Stage Encounter & Perimeter Rotation",
    stages: [
      { label: "1. Edge Pull & 5-Yd Spread", boss: {x:200,y:34}, mt: {x:188,y:20}, ot: {x:212,y:20}, melee: [{x:182,y:58},{x:200,y:62},{x:218,y:58}], ranged: [{x:145,y:115},{x:200,y:125},{x:255,y:115},{x:175,y:155},{x:225,y:155}], puddles: [], aoe: null, note: "Anchor Chillhowl at 12:00 wall. Ranged/Healers spread 5+ yds apart in center for Stalagmite Upheaval." },
      { label: "2. Snowlder Toss & Blizzard", boss: {x:200,y:34}, mt: {x:188,y:20}, ot: {x:212,y:20}, melee: [{x:182,y:58},{x:200,y:62},{x:218,y:58}], ranged: [{x:120,y:120},{x:200,y:112},{x:275,y:125},{x:155,y:175},{x:245,y:175}], puddles: [{x:200,y:150,r:24}], aoe: {x:200,y:150,r:28}, note: "Sidestep Snowlder Toss shadow/roll (5-yd knockback) and move immediately out of channeled Blizzard zones." },
      { label: "3. 10-Stack Bitter Cold Swap", boss: {x:200,y:34}, mt: {x:212,y:20}, ot: {x:188,y:20}, melee: [{x:182,y:58},{x:200,y:62},{x:218,y:58}], ranged: [{x:145,y:115},{x:200,y:125},{x:255,y:115},{x:175,y:155},{x:225,y:155}], puddles: [], aoe: {x:192,y:22,r:18}, note: "OT taunts at 10 stacks of Bitter Cold (+2% Rime Slam dmg/stack — cannot be bubbled off)." },
      { label: "4. Frigid Squall → Run Out 20 Yds!", boss: {x:200,y:34}, mt: {x:142,y:80}, ot: {x:258,y:80}, melee: [{x:160,y:106},{x:200,y:114},{x:240,y:106}], ranged: [{x:135,y:135},{x:195,y:145},{x:255,y:135},{x:165,y:180},{x:225,y:180}], puddles: [], aoe: {x:200,y:46,r:62}, note: "Frigid Squall pulls everyone inward for 10s — Tanks & Melee run past the 20-yd red ring before Furious Smash lands!" },
      { label: "5. Snowdrift #1 → Drag to 2:00", boss: {x:295,y:86}, mt: {x:310,y:74}, ot: {x:282,y:68}, melee: [{x:268,y:92},{x:276,y:106},{x:292,y:108}], ranged: [{x:140,y:125},{x:195,y:135},{x:240,y:145},{x:165,y:165},{x:215,y:170}], puddles: [{x:200,y:46,r:36}], aoe: null, note: "Furious Smash drops permanent Snowdrift Puddle #1 at 12:00 — tank drags Chillhowl clockwise to 2:00." },
      { label: "6. Smash #2 → Drag to 4:00", boss: {x:342,y:180}, mt: {x:356,y:172}, ot: {x:354,y:194}, melee: [{x:318,y:162},{x:316,y:180},{x:320,y:198}], ranged: [{x:125,y:115},{x:175,y:130},{x:225,y:150},{x:145,y:160},{x:195,y:175}], puddles: [{x:200,y:46,r:36},{x:285,y:78,r:36}], aoe: {x:285,y:78,r:62}, note: "Smash #2 drops Puddle #2 at 2:00. Drag boss to 4:00 while Ranged/Healers shift left toward 7–9:00." },
      { label: "7. Smash #3 → Hold at 6:00", boss: {x:280,y:272}, mt: {x:294,y:284}, ot: {x:266,y:286}, melee: [{x:262,y:246},{x:280,y:242},{x:296,y:248}], ranged: [{x:110,y:95},{x:155,y:110},{x:120,y:145},{x:165,y:150},{x:140,y:185}], puddles: [{x:200,y:46,r:36},{x:285,y:78,r:36},{x:338,y:175,r:36}], aoe: {x:338,y:175,r:62}, note: "Half the rim is iced (12:00–4:00). Hold at 6:00 pushing toward open 8–10:00 side while keeping 5-yd spread." }
    ]
  },
  "Khalith & Broodweaver Arrax": {
    title: "Tactical Arena Replay — Twin Stack, Fixate Kite & Spiderling Waves",
    stages: [
      { label: "1. Twin Tank Pickup & Even Cleave", boss: {x:182,y:115}, mt: {x:168,y:96}, ot: {x:222,y:96}, melee: [{x:182,y:142},{x:200,y:146},{x:218,y:142}], ranged: [{x:135,y:215},{x:178,y:225},{x:222,y:225},{x:265,y:215},{x:200,y:255}], puddles: [{x:218,y:115,r:14}], aoe: null, note: "MT grabs Khalith (red) & OT grabs Arrax (blue) side-by-side in upper-center so melee cleave both bosses evenly." },
      { label: "2. Ruinous Blight & Dreadful Pierce", boss: {x:182,y:115}, mt: {x:168,y:96}, ot: {x:222,y:96}, melee: [{x:182,y:142},{x:200,y:146},{x:218,y:142}], ranged: [{x:135,y:215},{x:178,y:225},{x:222,y:225},{x:265,y:215},{x:200,y:255}], puddles: [{x:218,y:115,r:14}], aoe: {x:200,y:165,r:75}, note: "Arrax hits OT with Dreadful Pierce & pulses raid-wide Ruinous Blight — cleanse Poison DoTs immediately." },
      { label: "3. Khalith Fixate Kite (No Coiled Gallows!)", boss: {x:148,y:145}, mt: {x:218,y:96}, ot: {x:172,y:112}, melee: [{x:196,y:136},{x:215,y:142},{x:232,y:136}], ranged: [{x:115,y:165},{x:175,y:225},{x:222,y:225},{x:265,y:215},{x:200,y:255}], puddles: [{x:218,y:115,r:14}], aoe: {x:148,y:145,r:28}, note: "Khalith Fixates a random player for 20s — slow her and kite in a tight circle near Arrax so Coiled Gallows never lands." },
      { label: "4. Deepfrost Spiderlings Wave", boss: {x:185,y:115}, mt: {x:170,y:96}, ot: {x:222,y:96}, melee: [{x:182,y:142},{x:200,y:146},{x:218,y:142}], ranged: [{x:140,y:205},{x:180,y:215},{x:220,y:215},{x:260,y:205},{x:200,y:245}], puddles: [{x:218,y:115,r:14},{x:162,y:130,r:18},{x:238,y:130,r:18}], aoe: {x:200,y:125,r:48}, note: "Frost Nova / snare Deepfrost Spiderlings onto the twin bosses and AoE cleave them down quickly." },
      { label: "5. Simultaneous Kill (<10% HP)", boss: {x:185,y:115}, mt: {x:170,y:96}, ot: {x:222,y:96}, melee: [{x:182,y:142},{x:200,y:146},{x:218,y:142}], ranged: [{x:135,y:215},{x:178,y:225},{x:222,y:225},{x:265,y:215},{x:200,y:255}], puddles: [{x:218,y:115,r:14}], aoe: {x:200,y:115,r:36}, note: "Drop both bosses together — if either dies solo, the survivor gains +500% attack speed (Khalith) or Berserk (Arrax)." }
    ]
  },
  "Amethrax": {
    title: "Tactical Arena Replay — Crystal Breaker Swaps & Spire Dodge",
    stages: [
      { label: "1. North Wall Hold & Raid Spread", boss: {x:200,y:120}, mt: {x:200,y:92}, ot: {x:226,y:96}, melee: [{x:182,y:146},{x:200,y:150},{x:218,y:146}], ranged: [{x:125,y:210},{x:170,y:225},{x:230,y:225},{x:275,y:210},{x:200,y:250}], puddles: [], aoe: null, note: "Face Amethrax North away from the raid; Melee stack behind, Ranged & Healers spread in lower arena." },
      { label: "2. Crystal Breaker → Jagged Wounds Swap", boss: {x:200,y:120}, mt: {x:226,y:96}, ot: {x:200,y:92}, melee: [{x:182,y:146},{x:200,y:150},{x:218,y:146}], ranged: [{x:125,y:210},{x:170,y:225},{x:230,y:225},{x:275,y:210},{x:200,y:250}], puddles: [], aoe: {x:200,y:92,r:26}, note: "Crystal Breaker knocks back the tank and applies Jagged Wounds — OT taunts immediately before the next hit." },
      { label: "3. Unstable Amethyst Pools", boss: {x:200,y:120}, mt: {x:226,y:96}, ot: {x:200,y:92}, melee: [{x:182,y:146},{x:200,y:150},{x:218,y:146}], ranged: [{x:105,y:185},{x:150,y:248},{x:250,y:248},{x:295,y:185},{x:200,y:268}], puddles: [{x:135,y:210,r:20},{x:265,y:210,r:20}], aoe: null, note: "Purple Unstable Amethyst zones spawn under ranged/healers — step out immediately to avoid heavy Arcane ticks." },
      { label: "4. Crystal Spires Spawn → Drag Boss Clear", boss: {x:155,y:145}, mt: {x:172,y:122}, ot: {x:140,y:128}, melee: [{x:152,y:172},{x:172,y:175},{x:190,y:168}], ranged: [{x:105,y:185},{x:150,y:248},{x:250,y:248},{x:295,y:185},{x:200,y:268}], puddles: [{x:135,y:210,r:20},{x:265,y:210,r:20},{x:210,y:105,r:15},{x:245,y:135,r:15}], aoe: null, note: "Crystal Spires erupt mid-room — active tank drags Amethrax clear of the spires before he gathers them." },
      { label: "5. Crystal Launch & Geode Pulse", boss: {x:155,y:145}, mt: {x:172,y:122}, ot: {x:140,y:128}, melee: [{x:152,y:172},{x:172,y:175},{x:190,y:168}], ranged: [{x:105,y:205},{x:160,y:252},{x:240,y:252},{x:295,y:205},{x:200,y:268}], puddles: [{x:210,y:105,r:15},{x:245,y:135,r:15}], aoe: {x:155,y:145,r:75}, note: "Dodge launched crystal trajectories and pop Greater Arcane Protection / raid heals through Geode Pulse." }
    ]
  },
  "Elder Tangleclaw": {
    title: "Tactical Arena Replay — 4-Totem Kill Order & 30% Resurgence",
    stages: [
      { label: "1. Center Hold & 5-Yd Chain Lightning Spread", boss: {x:200,y:140}, mt: {x:200,y:115}, ot: {x:224,y:120}, melee: [{x:184,y:164},{x:200,y:168},{x:216,y:164}], ranged: [{x:120,y:205},{x:165,y:232},{x:200,y:245},{x:235,y:232},{x:280,y:205}], puddles: [], aoe: null, note: "Hold boss center; Ranged & Healers stay 5+ yds apart so Chain Lightning doesn't jump (Grounding Totem absorbs)." },
      { label: "2. 2-Totem Wave (Single-Target Only!)", boss: {x:200,y:140}, mt: {x:200,y:115}, ot: {x:224,y:120}, melee: [{x:152,y:125},{x:164,y:135},{x:148,y:140}], ranged: [{x:120,y:205},{x:165,y:232},{x:200,y:245},{x:235,y:232},{x:280,y:205}], puddles: [{x:145,y:125,r:15},{x:255,y:125,r:15}], aoe: {x:145,y:125,r:26}, note: "Boss summons 2 totems at a time — AoE spells miss totems completely, so DPS must single-target swap immediately." },
      { label: "3. 30% HP Resurgence: Burn #1 Fire Totem", boss: {x:200,y:145}, mt: {x:200,y:120}, ot: {x:235,y:155}, melee: [{x:152,y:115},{x:162,y:126},{x:145,y:132}], ranged: [{x:120,y:205},{x:165,y:232},{x:200,y:245},{x:235,y:232},{x:280,y:205}], puddles: [{x:145,y:115,r:16},{x:255,y:115,r:16},{x:145,y:185,r:16},{x:255,y:185,r:16}], aoe: {x:145,y:115,r:30}, note: "At 30% HP Totemic Resurgence spawns all 4 totems (~24.4k HP): Burn #1 Fire Totem (top-left) first to stop Flame Nova!" },
      { label: "4. Kill #2 Wind Totem (Stop Furious Assault)", boss: {x:200,y:145}, mt: {x:200,y:120}, ot: {x:235,y:155}, melee: [{x:242,y:118},{x:258,y:128},{x:265,y:115}], ranged: [{x:120,y:205},{x:165,y:232},{x:200,y:245},{x:235,y:232},{x:280,y:205}], puddles: [{x:255,y:115,r:16},{x:145,y:185,r:16},{x:255,y:185,r:16}], aoe: {x:255,y:115,r:30}, note: "Swap #2 Wind Totem (top-right) immediately to stop stacking Furious Assault attack-speed buffs on the boss." },
      { label: "5. Kill #3 Water Totem / Break Bubbles", boss: {x:200,y:145}, mt: {x:200,y:120}, ot: {x:235,y:155}, melee: [{x:155,y:182},{x:165,y:194},{x:148,y:198}], ranged: [{x:120,y:205},{x:165,y:232},{x:200,y:245},{x:235,y:232},{x:280,y:205}], puddles: [{x:145,y:185,r:16},{x:255,y:185,r:16},{x:165,y:232,r:18}], aoe: {x:145,y:185,r:30}, note: "Destroy #3 Water Totem (bottom-left) — if a healer gets trapped in a Crushing Waters bubble, break the bubble first!" },
      { label: "6. Kill #4 Earth Totem & Cleave Rumblers", boss: {x:200,y:145}, mt: {x:200,y:120}, ot: {x:248,y:178}, melee: [{x:242,y:182},{x:258,y:192},{x:265,y:180}], ranged: [{x:120,y:205},{x:165,y:232},{x:200,y:245},{x:235,y:232},{x:280,y:205}], puddles: [{x:255,y:185,r:16},{x:248,y:168,r:14}], aoe: {x:255,y:185,r:30}, note: "Destroy #4 Earth Totem (bottom-right) while OT picks up spawned Rumbler adds for melee cleave, then finish boss." }
    ]
  },
  "Well of Sorrow": {
    title: "Tactical Arena Replay — Wide Spread, Corrupted Tears & 4:00 Enrage",
    stages: [
      { label: "1. Wide Raid Spread & Full Pull Cooldowns", boss: {x:200,y:145}, mt: {x:200,y:118}, ot: {x:224,y:122}, melee: [{x:180,y:168},{x:200,y:172},{x:220,y:168}], ranged: [{x:105,y:120},{x:125,y:215},{x:200,y:245},{x:275,y:215},{x:295,y:120}], puddles: [], aoe: {x:200,y:145,r:32}, note: "Spread widely around Well of Sorrow to avoid splash; pop offensive cooldowns on pull against the 4:00 hard enrage." },
      { label: "2. Hydraulic Press & Power Overwhelming", boss: {x:200,y:145}, mt: {x:224,y:122}, ot: {x:200,y:118}, melee: [{x:180,y:168},{x:200,y:172},{x:220,y:168}], ranged: [{x:105,y:120},{x:125,y:215},{x:200,y:245},{x:275,y:215},{x:295,y:120}], puddles: [], aoe: {x:200,y:145,r:46}, note: "Mitigate heavy Frost Hydraulic Press hits on tank/melee; swap tanks if Power Overwhelming stacks spike." },
      { label: "3. Corrupted Tears Wave (Switch & Burn!)", boss: {x:200,y:145}, mt: {x:200,y:118}, ot: {x:140,y:155}, melee: [{x:180,y:168},{x:200,y:172},{x:220,y:168}], ranged: [{x:105,y:120},{x:125,y:215},{x:200,y:245},{x:275,y:215},{x:295,y:120}], puddles: [{x:135,y:155,r:16},{x:265,y:155,r:16}], aoe: {x:200,y:145,r:58}, note: "Ranged swap immediately to destroy spawned Corrupted Tears adds so Sorrow Pulse AoE doesn't overwhelm healers." },
      { label: "4. High-Stack Final Burn (Beat 4:00 Enrage)", boss: {x:200,y:145}, mt: {x:224,y:122}, ot: {x:200,y:118}, melee: [{x:180,y:168},{x:200,y:172},{x:220,y:168}], ranged: [{x:105,y:120},{x:125,y:215},{x:200,y:245},{x:275,y:215},{x:295,y:120}], puddles: [{x:150,y:190,r:16},{x:250,y:190,r:16}], aoe: {x:200,y:145,r:74}, note: "Pop Greater Frost Protection, Spellblasting/Frenzy pots, and Demonic Runes to finish the boss before 4:00 Berserk." }
    ]
  },
  "Locked Wing (Ravus, Darlissa, Del'lynar, Sonya)": {
    title: "Tactical Arena Replay — Watchers Key Wing (Layout Pending)",
    stages: [
      { label: "1. Requires Watchers Rep & Brooch Key", boss: {x:200,y:135}, mt: {x:200,y:108}, ot: {x:226,y:114}, melee: [{x:182,y:160},{x:200,y:164},{x:218,y:160}], ranged: [{x:135,y:215},{x:178,y:225},{x:222,y:225},{x:265,y:215},{x:200,y:255}], puddles: [], aoe: null, note: "Unlocks via The Watchers reputation + Brooch of the Wardens. Stack Shadow & Nature Protection; tactical map will update once kill logs are verified." }
    ]
  },
  "Bandalar": {
    title: "Tactical Arena Replay — Wild Slash, Heaven's Wrath & Treant Loop",
    stages: [
      { label: "1. North Hold & Wild Slash Cone", boss: {x:200,y:105}, mt: {x:200,y:78}, ot: {x:230,y:85}, melee: [{x:184,y:130},{x:200,y:134},{x:216,y:130}], ranged: [{x:135,y:205},{x:178,y:215},{x:222,y:215},{x:265,y:205},{x:200,y:245}], puddles: [], aoe: {x:200,y:78,r:28}, note: "Face Bandalar North away from the raid for frontal Wild Slash; melee watch Thorns Aura Nature reflection per swing." },
      { label: "2. Entangling Roots Magic Dispel", boss: {x:200,y:105}, mt: {x:200,y:78}, ot: {x:230,y:85}, melee: [{x:184,y:130},{x:200,y:134},{x:216,y:130}], ranged: [{x:135,y:205},{x:178,y:215},{x:222,y:215},{x:265,y:205},{x:200,y:245}], puddles: [{x:178,y:215,r:14},{x:265,y:205,r:14}], aoe: null, note: "Healers rapidly magic-dispel Entangling Roots so players can move freely before Heaven's Wrath marks go out." },
      { label: "3. Heaven's Wrath 10-Yd Spread", boss: {x:200,y:105}, mt: {x:200,y:78}, ot: {x:230,y:85}, melee: [{x:155,y:135},{x:200,y:145},{x:245,y:135}], ranged: [{x:95,y:175},{x:135,y:248},{x:200,y:270},{x:265,y:248},{x:305,y:175}], puddles: [], aoe: {x:135,y:248,r:30}, note: "Marked players spread 10+ yds apart immediately — 2–3 overlapping Heaven's Wrath detonations are lethal!" },
      { label: "4. Force of Nature Treants Spawn", boss: {x:200,y:105}, mt: {x:200,y:78}, ot: {x:265,y:135}, melee: [{x:235,y:132},{x:248,y:145},{x:220,y:138}], ranged: [{x:135,y:205},{x:178,y:215},{x:222,y:215},{x:265,y:205},{x:200,y:245}], puddles: [{x:265,y:120,r:14},{x:280,y:138,r:14},{x:260,y:152,r:14}], aoe: {x:268,y:136,r:30}, note: "OT gathers Force of Nature Treants cleanly on the right; DPS cleave Treants down (watch Thorns damage)." },
      { label: "5. Reset Stack & 60s Loop Repeat", boss: {x:200,y:105}, mt: {x:200,y:78}, ot: {x:230,y:85}, melee: [{x:184,y:130},{x:200,y:134},{x:216,y:130}], ranged: [{x:135,y:205},{x:178,y:215},{x:222,y:215},{x:265,y:205},{x:200,y:245}], puddles: [], aoe: null, note: "Bandalar runs on a strict 60-second ability loop — reset positions cleanly after each Treant wave." }
    ]
  },
  "Ancient of Decay": {
    title: "Tactical Arena Replay — Rotting Breath Swaps & Clockwise Rotation",
    stages: [
      { label: "1. Face Wall & Tight Rear Stack", boss: {x:200,y:85}, mt: {x:200,y:58}, ot: {x:225,y:64}, melee: [{x:184,y:110},{x:200,y:114},{x:216,y:110}], ranged: [{x:175,y:135},{x:192,y:140},{x:208,y:140},{x:225,y:135},{x:200,y:152}], puddles: [], aoe: null, note: "Face Ancient of Decay North toward the outer wall; stack Melee, Ranged & Healers tightly behind the boss." },
      { label: "2. 2-Stack Rotting Breath Swap", boss: {x:200,y:85}, mt: {x:225,y:64}, ot: {x:200,y:58}, melee: [{x:184,y:110},{x:200,y:114},{x:216,y:110}], ranged: [{x:175,y:135},{x:192,y:140},{x:208,y:140},{x:225,y:135},{x:200,y:152}], puddles: [], aoe: {x:200,y:58,r:26}, note: "OT taunts at 2 stacks of Rotting Breath (cuts healing received by 50%+); mitigate Putrid Strike physical hits." },
      { label: "3. Mycosis Run Left (CCW) Before Dispel", boss: {x:200,y:85}, mt: {x:225,y:64}, ot: {x:200,y:58}, melee: [{x:184,y:110},{x:200,y:114},{x:216,y:110}], ranged: [{x:108,y:135},{x:192,y:140},{x:208,y:140},{x:225,y:135},{x:200,y:152}], puddles: [{x:108,y:135,r:20}], aoe: {x:108,y:135,r:26}, note: "CRITICAL: Players with Mycosis run counter-clockwise (left) out of the raid stack BEFORE dispellers cleanse the puddle!" },
      { label: "4. Putrefaction Mushrooms → Rotate Clockwise", boss: {x:285,y:125}, mt: {x:305,y:110}, ot: {x:292,y:135}, melee: [{x:262,y:138},{x:274,y:150},{x:288,y:148}], ranged: [{x:242,y:165},{x:255,y:178},{x:270,y:180},{x:282,y:172},{x:262,y:192}], puddles: [{x:108,y:135,r:20},{x:200,y:115,r:28}], aoe: null, note: "Putrefaction spawns toxic mushrooms on the floor — entire raid rotates clockwise together around the wall." },
      { label: "5. Continue Perimeter Loop & Cleanse", boss: {x:320,y:205}, mt: {x:342,y:200}, ot: {x:328,y:222}, melee: [{x:292,y:205},{x:296,y:222},{x:310,y:230}], ranged: [{x:265,y:215},{x:275,y:232},{x:288,y:242},{x:302,y:242},{x:280,y:255}], puddles: [{x:108,y:135,r:20},{x:200,y:115,r:28},{x:275,y:155,r:24}], aoe: null, note: "Repeat the cycle around the perimeter: drop Mycosis left (CCW) into old puddles, push boss clockwise (CW)." }
    ]
  },
  "Time-Lost Battalion": {
    title: "Tactical Arena Replay — Full 8-Stage Gauntlet (50%/35% Overlaps)",
    stages: [
      { label: "1. Vaelorian (100%→50% Edge)", boss: {x:200,y:120}, mt: {x:295,y:85}, ot: {x:225,y:105}, melee: [{x:184,y:145},{x:200,y:148},{x:216,y:145}], ranged: [{x:135,y:210},{x:178,y:222},{x:222,y:222},{x:265,y:210},{x:200,y:250}], puddles: [{x:265,y:75,r:14},{x:295,y:85,r:14}], aoe: null, note: "Vaelorian starts solo: MT kites Chaos Brand Fel Fire along the outer edge; ranged spread for Fel Kindling." },
      { label: "2. Add Wave #1 (Intercept!)", boss: {x:200,y:120}, mt: {x:200,y:92}, ot: {x:130,y:165}, melee: [{x:145,y:178},{x:162,y:185},{x:200,y:148}], ranged: [{x:135,y:210},{x:178,y:222},{x:222,y:222},{x:265,y:210},{x:200,y:250}], puddles: [{x:115,y:165,r:14},{x:285,y:165,r:14}], aoe: {x:130,y:165,r:28}, note: "Skirmishers & Archers spawn at room gates and rush healers — OT & Melee swap immediately to burn adds!" },
      { label: "3. 50% Overlap: Basaltus Enters!", boss: {x:180,y:120}, mt: {x:170,y:94}, ot: {x:248,y:102}, melee: [{x:168,y:146},{x:185,y:148},{x:202,y:144}], ranged: [{x:135,y:210},{x:178,y:222},{x:222,y:222},{x:265,y:210},{x:200,y:250}], puddles: [{x:248,y:120,r:16}], aoe: {x:248,y:120,r:28}, note: "At 50% Vaelorian HP, Basaltus enters (one-shots healers if untanked!). OT grabs Basaltus while DPS push Vaelorian to 35% to exit." },
      { label: "4. Basaltus: Dodge Boulder Toss", boss: {x:200,y:120}, mt: {x:200,y:92}, ot: {x:226,y:96}, melee: [{x:184,y:145},{x:200,y:148},{x:216,y:145}], ranged: [{x:105,y:195},{x:140,y:245},{x:260,y:245},{x:295,y:195},{x:200,y:265}], puddles: [{x:200,y:175,r:16},{x:200,y:215,r:16},{x:200,y:255,r:16}], aoe: {x:200,y:215,r:24}, note: "Basaltus turns toward a player and rolls a lethal Boulder Toss line — sidestep sideways immediately!" },
      { label: "5. 50% Overlap: Astraea Enters!", boss: {x:220,y:120}, mt: {x:165,y:102}, ot: {x:232,y:94}, melee: [{x:198,y:144},{x:215,y:148},{x:232,y:146}], ranged: [{x:135,y:210},{x:178,y:222},{x:222,y:222},{x:265,y:210},{x:200,y:250}], puddles: [{x:165,y:120,r:16}], aoe: {x:165,y:120,r:28}, note: "At 50% Basaltus HP, Astraea enters! MT picks up Astraea while DPS finish pushing Basaltus to 35% so he departs." },
      { label: "6. Astraea: <2 Phasic Rend Swap", boss: {x:200,y:120}, mt: {x:226,y:96}, ot: {x:190,y:94}, melee: [{x:184,y:145},{x:200,y:148},{x:216,y:145}], ranged: [{x:125,y:205},{x:175,y:220},{x:225,y:220},{x:275,y:205},{x:200,y:250}], puddles: [], aoe: {x:200,y:95,r:26}, note: "CRITICAL: Taunt swap Astraea BEFORE 2 stacks of Phasic Rend (explodes for 13% of every player's max HP per stack)." },
      { label: "7. Prismatic Aegis & Arcane Bloom", boss: {x:200,y:120}, mt: {x:190,y:94}, ot: {x:226,y:96}, melee: [{x:184,y:145},{x:200,y:148},{x:216,y:145}], ranged: [{x:115,y:190},{x:165,y:215},{x:235,y:215},{x:285,y:190},{x:295,y:135}], puddles: [{x:295,y:135,r:18}], aoe: {x:200,y:120,r:56}, note: "Burst Prismatic Aegis shield immediately to stop raid-wide Arcane pulses; Arcane Bloom targets run out before launch." },
      { label: "8. Add Wave #2 & Final Burn", boss: {x:200,y:120}, mt: {x:226,y:96}, ot: {x:265,y:155}, melee: [{x:184,y:145},{x:200,y:148},{x:216,y:145}], ranged: [{x:125,y:205},{x:175,y:220},{x:225,y:220},{x:275,y:205},{x:200,y:250}], puddles: [{x:265,y:155,r:15},{x:135,y:155,r:15}], aoe: {x:200,y:120,r:40}, note: "OT grabs late Huntress/Archer adds while raid burns Astraea to 0% (she stays to fight to the death)." }
    ]
  },
  "Sylvestris Dusksong": {
    title: "Tactical Arena Replay — Everlasting Bond Swaps & Heal Add Intercept",
    stages: [
      { label: "1. Sylvestris Hold & AoE Spread", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:230,y:105}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:120,y:195},{x:165,y:230},{x:200,y:245},{x:235,y:230},{x:280,y:195}], puddles: [], aoe: null, note: "Hold Sylvestris upper-center; Ranged & Healers stay spread across lower arena for AoE." },
      { label: "2. 80% HP Swap → Stormwraith Active", boss: {x:200,y:125}, mt: {x:230,y:105}, ot: {x:200,y:98}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:120,y:195},{x:165,y:230},{x:200,y:245},{x:235,y:230},{x:280,y:195}], puddles: [{x:230,y:125,r:16}], aoe: {x:200,y:125,r:42}, note: "Everlasting Bond links both bosses and swaps active form around 80% HP — keep Free Action / Magic Resistance ready." },
      { label: "3. Intercept Channeling Heal Add!", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:130,y:175}, melee: [{x:142,y:185},{x:155,y:195},{x:128,y:192}], ranged: [{x:120,y:195},{x:165,y:230},{x:200,y:245},{x:235,y:230},{x:280,y:195}], puddles: [{x:130,y:185,r:16}], aoe: {x:130,y:185,r:32}, note: "#1 Kill Target: OT & DPS swap immediately to kill the Channeling Heal Add before Sylvestris gets line-of-sight!" },
      { label: "4. 60% HP Swap & Final Burn", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:230,y:105}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:120,y:195},{x:165,y:230},{x:200,y:245},{x:235,y:230},{x:280,y:195}], puddles: [], aoe: {x:200,y:125,r:52}, note: "Second Everlasting Bond swap triggers around 60% HP — burn shared health pool down while keeping heal adds dead." }
    ]
  },
  "Old Gloomlurker": {
    title: "Tactical Arena Replay — Acid Kiting & Mist-Forgotten Horrors (<20s)",
    stages: [
      { label: "1. Edge Pull & Raid Spread", boss: {x:200,y:105}, mt: {x:200,y:78}, ot: {x:226,y:84}, melee: [{x:182,y:130},{x:200,y:134},{x:218,y:130}], ranged: [{x:125,y:205},{x:175,y:220},{x:225,y:220},{x:275,y:205},{x:200,y:250}], puddles: [], aoe: null, note: "Anchor Old Gloomlurker upper-center; spread ranged/healers and keep Greater Nature Protection active." },
      { label: "2. Acid Spray & Spore Cloud Kite", boss: {x:150,y:125}, mt: {x:138,y:100}, ot: {x:172,y:102}, melee: [{x:142,y:150},{x:160,y:154},{x:176,y:148}], ranged: [{x:125,y:205},{x:175,y:220},{x:225,y:220},{x:275,y:205},{x:200,y:250}], puddles: [{x:205,y:115,r:24}], aoe: null, note: "Drag boss out of green Acid Spray / Spore puddles immediately; cleanse Poison & Nature DoTs rapidly." },
      { label: "3. Mist-Forgotten Horrors (<20s Burn!)", boss: {x:150,y:125}, mt: {x:138,y:100}, ot: {x:265,y:145}, melee: [{x:252,y:150},{x:268,y:158},{x:278,y:145}], ranged: [{x:125,y:205},{x:175,y:220},{x:225,y:220},{x:275,y:205},{x:200,y:250}], puddles: [{x:205,y:115,r:24},{x:265,y:145,r:16},{x:285,y:160,r:16}], aoe: {x:200,y:155,r:85}, note: "#1 Priority: Mist-Forgotten Horrors hit the entire raid with Gruesome Wail at ANY range — kill within 20 seconds!" },
      { label: "4. Reset Clean Floor & Finish Boss", boss: {x:245,y:125}, mt: {x:260,y:102}, ot: {x:228,y:102}, melee: [{x:232,y:150},{x:248,y:154},{x:264,y:148}], ranged: [{x:125,y:205},{x:175,y:220},{x:225,y:220},{x:275,y:205},{x:200,y:250}], puddles: [{x:205,y:115,r:24},{x:150,y:135,r:22}], aoe: null, note: "Continue rotating boss onto clean ground after each Horror wave until Old Gloomlurker drops." }
    ]
  },
  "Gharalis the Abyssal": {
    title: "Tactical Arena Replay — Abyssal Slam Zones & Boiling Scream Mitigation",
    stages: [
      { label: "1. Center Hold & Raid Spread", boss: {x:200,y:120}, mt: {x:200,y:92}, ot: {x:226,y:98}, melee: [{x:182,y:146},{x:200,y:150},{x:218,y:146}], ranged: [{x:120,y:200},{x:170,y:220},{x:230,y:220},{x:280,y:200},{x:200,y:250}], puddles: [], aoe: null, note: "Anchor Gharalis upper-center; spread ranged/healers and pre-pop Greater Nature Protection Potion." },
      { label: "2. Abyssal Slam & Creeping Zones", boss: {x:165,y:130}, mt: {x:152,y:106}, ot: {x:184,y:106}, melee: [{x:152,y:156},{x:170,y:160},{x:186,y:154}], ranged: [{x:110,y:210},{x:165,y:235},{x:235,y:235},{x:290,y:210},{x:200,y:260}], puddles: [{x:225,y:125,r:24}], aoe: {x:152,y:106,r:26}, note: "Mitigate heavy Abyssal Slam tank hits and drag boss smoothly out of creeping abyssal/acid zones." },
      { label: "3. Boiling Scream (Burst + Ticks)", boss: {x:165,y:130}, mt: {x:152,y:106}, ot: {x:184,y:106}, melee: [{x:152,y:156},{x:170,y:160},{x:186,y:154}], ranged: [{x:110,y:210},{x:165,y:235},{x:235,y:235},{x:290,y:210},{x:200,y:260}], puddles: [{x:225,y:125,r:24}], aoe: {x:165,y:130,r:72}, note: "Rotate healer cooldowns, Tranquility, and Elixir of Poison Resistance through Boiling Scream burst and DoT ticks." },
      { label: "4. Rotate Clean Floor & Finish", boss: {x:240,y:130}, mt: {x:255,y:106}, ot: {x:222,y:106}, melee: [{x:226,y:156},{x:244,y:160},{x:260,y:154}], ranged: [{x:120,y:205},{x:170,y:225},{x:230,y:225},{x:280,y:205},{x:200,y:255}], puddles: [{x:225,y:125,r:24},{x:165,y:135,r:22}], aoe: null, note: "Keep stepping out of creeping ground zones and burn Gharalis down cleanly." }
    ]
  },
  "Kathris the Haunted": {
    title: "Tactical Arena Replay — Soul Tether & 30%/20%/10% Haunting Ghosts",
    stages: [
      { label: "1. Anchor & Terrifying Screech Fear Break", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:225,y:104}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:120,y:195},{x:165,y:230},{x:200,y:245},{x:235,y:230},{x:280,y:195}], puddles: [], aoe: {x:200,y:125,r:34}, note: "Hold Kathris upper-center; drop Tremor Totem / Fear Ward / Berserker Rage to break Terrifying Screech AoE fear." },
      { label: "2. Soul Tether Beam Spread", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:225,y:104}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:95,y:175},{x:140,y:245},{x:200,y:265},{x:260,y:245},{x:305,y:175}], puddles: [], aoe: {x:200,y:125,r:46}, note: "Linked players spread wide across the lower arena to break/minimize Soul Tether Shadow beams." },
      { label: "3. 30% HP Wave: Kite & CC Ghosts!", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:135,y:135}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:115,y:195},{x:160,y:235},{x:200,y:248},{x:240,y:235},{x:285,y:195}], puddles: [{x:105,y:115,r:15},{x:295,y:115,r:15}], aoe: null, note: "First Haunting Ghost wave spawns at 30% HP — slow, banish, fear, or kite ghosts away so they never reach Kathris!" },
      { label: "4. 20% HP Wave: Keep Ghosts Off Boss", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:265,y:135}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:115,y:195},{x:160,y:235},{x:200,y:248},{x:240,y:235},{x:285,y:195}], puddles: [{x:105,y:155,r:15},{x:295,y:155,r:15}], aoe: null, note: "Second Haunting Ghost wave spawns at 20% HP — maintain snares/CC while keeping DPS rolling on Kathris." },
      { label: "5. 10% HP Burn (Ignore 3rd Ghosts!)", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:225,y:104}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:115,y:195},{x:160,y:235},{x:200,y:248},{x:240,y:235},{x:285,y:195}], puddles: [{x:145,y:118,r:15},{x:255,y:118,r:15}], aoe: {x:200,y:125,r:56}, note: "At 10% HP ignore the 3rd ghost wave completely, pop all cooldowns, and burn Kathris down before they touch him!" }
    ]
  },
  "Anara Chillwind": {
    title: "Tactical Arena Replay — 20-Yd Tank Dispel Run-Out, Singularity & Starfall",
    stages: [
      { label: "1. Center Hold & Lower Arena Spread", boss: {x:200,y:135}, mt: {x:200,y:108}, ot: {x:226,y:114}, melee: [{x:182,y:160},{x:200,y:164},{x:218,y:160}], ranged: [{x:115,y:185},{x:155,y:235},{x:200,y:250},{x:245,y:235},{x:285,y:185}], puddles: [], aoe: null, note: "Anchor Anara center; Ranged & Healers spread out across the lower arena to minimize splash." },
      { label: "2. Tank Mark: Taunt Swap & Run 20 Yds!", boss: {x:200,y:135}, mt: {x:226,y:114}, ot: {x:98,y:68}, melee: [{x:182,y:160},{x:200,y:164},{x:218,y:160}], ranged: [{x:115,y:185},{x:155,y:235},{x:200,y:250},{x:245,y:235},{x:285,y:185}], puddles: [], aoe: {x:98,y:68,r:36}, note: "CRITICAL: Immediate taunt swap when tank gets Lunar/Umbral Mark — debuffed tank runs 20+ yds clear BEFORE dispel!" },
      { label: "3. Lunar Fire & Venting Dodge", boss: {x:200,y:135}, mt: {x:226,y:114}, ot: {x:200,y:108}, melee: [{x:182,y:160},{x:200,y:164},{x:218,y:160}], ranged: [{x:100,y:165},{x:142,y:248},{x:200,y:265},{x:258,y:248},{x:300,y:165}], puddles: [{x:155,y:205,r:20},{x:245,y:205,r:20}], aoe: null, note: "Step out of targeted Lunar Fire patches immediately and heal through Lunar Venting pulses." },
      { label: "4. Singularity Pull → Spread Out", boss: {x:200,y:135}, mt: {x:226,y:114}, ot: {x:200,y:108}, melee: [{x:182,y:160},{x:200,y:164},{x:218,y:160}], ranged: [{x:145,y:175},{x:172,y:198},{x:200,y:205},{x:228,y:198},{x:255,y:175}], puddles: [{x:155,y:205,r:20},{x:245,y:205,r:20}], aoe: {x:200,y:135,r:52}, note: "Singularity pulls players inward before detonating — run outward immediately after the gravity pull." },
      { label: "5. Starfall Bombardment & Burn", boss: {x:200,y:135}, mt: {x:200,y:108}, ot: {x:226,y:114}, melee: [{x:182,y:160},{x:200,y:164},{x:218,y:160}], ranged: [{x:105,y:175},{x:150,y:242},{x:200,y:258},{x:250,y:242},{x:295,y:175}], puddles: [], aoe: {x:200,y:165,r:78}, note: "Maintain spread and rotate Arcane/Frost Protection Potions + raid heals during Starfall bombardment." }
    ]
  },
  "Elder Minderel": {
    title: "Tactical Arena Replay — Minderel & Ala'ro Control + Crystallize Breakouts",
    stages: [
      { label: "1. Dual Tank Hold (Minderel & Ala'ro)", boss: {x:172,y:120}, mt: {x:160,y:96}, ot: {x:238,y:96}, melee: [{x:168,y:146},{x:185,y:148},{x:228,y:146}], ranged: [{x:125,y:205},{x:175,y:220},{x:225,y:220},{x:275,y:205},{x:200,y:250}], puddles: [{x:238,y:120,r:14}], aoe: null, note: "MT holds Elder Minderel (left) while OT tanks Ala'ro (right); spread ranged/healers across the lower arena." },
      { label: "2. Lunar Cascade & Moonfire Mitigation", boss: {x:172,y:120}, mt: {x:160,y:96}, ot: {x:238,y:96}, melee: [{x:168,y:146},{x:185,y:148},{x:228,y:146}], ranged: [{x:115,y:195},{x:165,y:230},{x:235,y:230},{x:285,y:195},{x:200,y:258}], puddles: [{x:238,y:120,r:14}], aoe: {x:172,y:120,r:48}, note: "Keep Greater Arcane Protection active and rapidly top random targets hit by Lunar Cascade and Moonfire." },
      { label: "3. Break Crystallize Ice Blocks Fast!", boss: {x:172,y:120}, mt: {x:160,y:96}, ot: {x:238,y:96}, melee: [{x:168,y:146},{x:185,y:148},{x:228,y:146}], ranged: [{x:115,y:195},{x:175,y:220},{x:235,y:230},{x:285,y:195},{x:200,y:258}], puddles: [{x:238,y:120,r:14},{x:175,y:220,r:20}], aoe: {x:175,y:220,r:30}, note: "#1 Priority: Crystallize encases a player in an ice block (stunned & immune to heals) — ranged swap immediately to break it!" },
      { label: "4. Clean Up & Finish Encounter", boss: {x:172,y:120}, mt: {x:160,y:96}, ot: {x:238,y:96}, melee: [{x:168,y:146},{x:185,y:148},{x:228,y:146}], ranged: [{x:125,y:205},{x:175,y:220},{x:225,y:220},{x:275,y:205},{x:200,y:250}], puddles: [{x:238,y:120,r:14}], aoe: null, note: "Keep breaking Crystallize blocks on sight while burning Minderel and Ala'ro down." }
    ]
  },
  "Tracker Stillwind": {
    title: "Tactical Arena Replay — Snare Trap Dodge, Beast Adds & 4:30 Berserk",
    stages: [
      { label: "1. Aggressive Pull & Volley Spread", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:226,y:104}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:115,y:195},{x:160,y:230},{x:200,y:245},{x:240,y:230},{x:285,y:195}], puddles: [], aoe: null, note: "Pop offensive cooldowns on pull against the strict 4:30 hard berserk; spread ranged/healers to minimize Volley splash." },
      { label: "2. Snare Traps & Free Action Potions", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:226,y:104}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:100,y:175},{x:140,y:245},{x:200,y:262},{x:260,y:245},{x:300,y:175}], puddles: [{x:150,y:185,r:16},{x:250,y:185,r:16},{x:200,y:210,r:16}], aoe: {x:150,y:185,r:24}, note: "Watch your feet for green Snare Traps across the floor — keep Free Action Potions ready to break immobilizes." },
      { label: "3. Beast Add Wave (OT Intercept!)", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:135,y:150}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:105,y:185},{x:150,y:240},{x:200,y:255},{x:250,y:240},{x:295,y:185}], puddles: [{x:135,y:150,r:14},{x:265,y:150,r:14}], aoe: {x:135,y:150,r:28}, note: "OT picks up spawned beast adds cleanly (or drags them onto Stillwind for cleave) so healers stay untouched." },
      { label: "4. Beat the 4:30 Hard Berserk", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:226,y:104}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:115,y:195},{x:160,y:230},{x:200,y:245},{x:240,y:230},{x:285,y:195}], puddles: [], aoe: {x:200,y:125,r:56}, note: "Pop Major Frenzy / Spellblasting potions and remaining cooldowns to finish Tracker Stillwind before 4:30!" }
    ]
  },
  "Council of Thorns": {
    title: "Tactical Arena Replay — Council Separation, Interrupts & Kill Order",
    stages: [
      { label: "1. Tank Separation & Multi-Dot", boss: {x:148,y:120}, mt: {x:138,y:96}, ot: {x:255,y:96}, melee: [{x:138,y:144},{x:152,y:148},{x:166,y:144}], ranged: [{x:125,y:210},{x:175,y:225},{x:225,y:225},{x:275,y:210},{x:200,y:255}], puddles: [{x:255,y:120,r:15},{x:200,y:95,r:15}], aoe: null, note: "MT holds #1 Kill Target (left) while OT tanks remaining Council members (right); Warlocks & Shadow Priests multi-dot." },
      { label: "2. Interrupt Tranquility & Regrowth!", boss: {x:148,y:120}, mt: {x:138,y:96}, ot: {x:255,y:96}, melee: [{x:138,y:144},{x:152,y:148},{x:248,y:144}], ranged: [{x:125,y:210},{x:175,y:225},{x:225,y:225},{x:275,y:210},{x:200,y:255}], puddles: [{x:255,y:120,r:15},{x:200,y:95,r:15}], aoe: {x:255,y:120,r:32}, note: "CRITICAL: Assigned kickers (Rogues, Warriors, Shamans, Mages) interrupt every Tranquility & Regrowth cast immediately!" },
      { label: "3. Dispel Thorny Grasp Roots", boss: {x:148,y:120}, mt: {x:138,y:96}, ot: {x:255,y:96}, melee: [{x:138,y:144},{x:152,y:148},{x:166,y:144}], ranged: [{x:125,y:210},{x:175,y:225},{x:225,y:225},{x:275,y:210},{x:200,y:255}], puddles: [{x:175,y:225,r:16},{x:275,y:210,r:16}], aoe: null, note: "Healers rapidly dispel Thorny Grasp roots & Nature DoTs while keeping Greater Nature Protection active." },
      { label: "4. Collapse & Burn Remaining Council", boss: {x:255,y:120}, mt: {x:242,y:96}, ot: {x:268,y:96}, melee: [{x:240,y:144},{x:255,y:148},{x:270,y:144}], ranged: [{x:125,y:210},{x:175,y:225},{x:225,y:225},{x:275,y:210},{x:200,y:255}], puddles: [{x:200,y:95,r:15}], aoe: {x:255,y:120,r:40}, note: "Once Kill Target #1 drops, collapse onto Target #2 and finish the final Council member." }
    ]
  },
  "Nythus the Dreambound": {
    title: "Tactical Arena Replay — Dream Fog Dispels & Shadow Burst Mitigation",
    stages: [
      { label: "1. Center Hold & Shadow Spread", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:226,y:104}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:115,y:195},{x:160,y:230},{x:200,y:245},{x:240,y:230},{x:285,y:195}], puddles: [], aoe: null, note: "Anchor Nythus upper-center; spread ranged/healers across the lower arena with Greater Shadow Protection active." },
      { label: "2. Shadow Burst Tank & Splash Hit", boss: {x:200,y:125}, mt: {x:226,y:104}, ot: {x:200,y:98}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:115,y:195},{x:160,y:230},{x:200,y:245},{x:240,y:230},{x:285,y:195}], puddles: [], aoe: {x:200,y:115,r:46}, note: "Rotate tank defensive cooldowns and pre-shield melee/tanks through heavy Shadow Burst damage." },
      { label: "3. Dream Fog & Nightmare Sleeps (Dispel!)", boss: {x:200,y:125}, mt: {x:226,y:104}, ot: {x:200,y:98}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:105,y:185},{x:160,y:230},{x:200,y:255},{x:240,y:230},{x:295,y:185}], puddles: [{x:160,y:230,r:22},{x:240,y:230,r:22}], aoe: {x:200,y:145,r:68}, note: "CRITICAL: Healers immediately magic-dispel Dream Fog / Nightmare sleeps on healers & DPS while stepping out of fog zones." },
      { label: "4. Stabilize & Burn Down", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:226,y:104}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:115,y:195},{x:160,y:230},{x:200,y:245},{x:240,y:230},{x:285,y:195}], puddles: [], aoe: null, note: "Keep Shadow Protection & Restorative Potions rolling and burn Nythus down cleanly." }
    ]
  },
  "The Wild King (Final Boss)": {
    title: "Tactical Arena Replay — Wild God Aspect Transitions & Final Burn",
    stages: [
      { label: "1. Nordrassil Pull & Mana Pacing", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:228,y:104}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:120,y:195},{x:165,y:230},{x:200,y:245},{x:235,y:230},{x:280,y:195}], puddles: [], aoe: null, note: "Anchor The Wild King upper-center; spread ranged/healers and pace healer mana through early Aspect transitions." },
      { label: "2. Bear Form (Tank Swaps & Stoneshield)", boss: {x:200,y:125}, mt: {x:228,y:104}, ot: {x:200,y:98}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:120,y:195},{x:165,y:230},{x:200,y:245},{x:235,y:230},{x:280,y:195}], puddles: [], aoe: {x:200,y:98,r:28}, note: "Heavy physical Bear/Guardian strikes: pop Greater Stoneshield Potions and execute tank swaps cleanly." },
      { label: "3. Cat / Stag Form (High Mobility & Cleave)", boss: {x:175,y:135}, mt: {x:162,y:110}, ot: {x:192,y:112}, melee: [{x:162,y:160},{x:180,y:164},{x:196,y:158}], ranged: [{x:110,y:205},{x:160,y:240},{x:200,y:255},{x:240,y:240},{x:290,y:205}], puddles: [{x:235,y:135,r:18}], aoe: {x:175,y:135,r:40}, note: "Fast melee bursts & targeted charges: keep tanks topped, pre-shield targets, and step out of ground hazards." },
      { label: "4. Moonkin / Elemental Aspect (Spread & Resist)", boss: {x:200,y:125}, mt: {x:200,y:98}, ot: {x:228,y:104}, melee: [{x:172,y:154},{x:200,y:160},{x:228,y:154}], ranged: [{x:95,y:175},{x:142,y:245},{x:200,y:265},{x:258,y:245},{x:305,y:175}], puddles: [{x:155,y:195,r:18},{x:245,y:195,r:18}], aoe: {x:200,y:125,r:66}, note: "Swap Paladin Auras / Shaman Totems to match active elemental phase; spread wide and use Magic Resistance Potions." },
      { label: "5. Final Nordrassil Burn (<20% HP)", boss: {x:200,y:125}, mt: {x:228,y:104}, ot: {x:200,y:98}, melee: [{x:182,y:150},{x:200,y:154},{x:218,y:150}], ranged: [{x:110,y:190},{x:155,y:235},{x:200,y:250},{x:245,y:235},{x:290,y:190}], puddles: [], aoe: {x:200,y:125,r:76}, note: "Pop Major Mana Pots, Demonic Runes, and all remaining offensive/defensive cooldowns to finish The Wild King!" }
    ]
  }


    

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

