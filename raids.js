const RAIDS = {
  "The Barrow Deeps": [
    {
      name: "Chillhowl",
      bestDps: "Fire Mage, Arcane Mage, Fury Warrior",
      tankSwap: "Taunt swap at 10 stacks of Rime Slam (pop major defensives if stacks reach 15+).",
      pots: ["Greater Frost Protection Potion x3–5", "Frost Resistance Gear (210+ FR w/ buffs)"],
      resists: {
        "Mage:Frost": "Boss resists Frost damage (Frost Spec resisted).",
        "Shaman:*": "Boss resists Frost Shock & Frostbrand Weapon.",
        "Hunter:*": "Boss resists Frost Trap & Freezing Trap.",
        "Paladin:*": "Exorcism immune (target is not Undead/Demon).",
        "Warrior:*": "Non-flesh elemental beast — Rend & Deep Wounds bleed value reduced.",
        "Rogue:*": "Rupture & Garrote bleed value reduced."
      },
      subs: [
        {
          type: "BOSS", label: "Chillhowl",
          priority: "Face away from raid, drag out of permanent Snowdrift patches along outer arena edge, and run out during Frigid Squall.",
          abilities: [
            ["Rime Slam", "Physical/Frost tank strike applying a stacking vulnerability debuff (taunt swap at 10 stacks)."],
            ["Frigid Squall", "Heavy Frost AoE storm around the boss requiring melee and raid to run out."],
            ["Blizzard", "Channeled Frost AoE zone dropped on raid members."],
            ["Snowdrift", "Leaves permanent icy ground patches that deal Frost damage and slow movement."],
            ["Giant Snowball", "Rolling Frost projectile that deals heavy damage and knocks back anyone in its path."]
          ]
        }
      ]
    },
    {
      name: "Khalith & Broodweaver Arrax",
      bestDps: "Fury Warrior, Combat Rogue, Fire Mage",
      tankSwap: "Hold both bosses near each other for cleave; swap if Ruinous Blight / Dreadful Pierce spikes.",
      pots: ["Greater Nature Protection Potion x3–5", "Elixir of Poison Resistance / Anti-Venom x5–10"],
      resists: {
        "Rogue:*": "Bosses resist Deadly Poison & Instant Poison.",
        "Druid:Balance": "Bosses resist Nature spells (Wrath, Insect Swarm).",
        "Shaman:Elemental": "Bosses resist Nature spells (Lightning Bolt, Chain Lightning, Earth Shock).",
        "Hunter:*": "Bosses resist Serpent Sting & Viper Sting.",
        "Paladin:*": "Exorcism immune (targets are Beasts, not Undead/Demon)."
      },
      subs: [
        {
          type: "BOSS", label: "Khalith the Dreadspinner",
          priority: "Kite in tight circles near Arrax when Fixated so melee can cleave; kill together with Arrax so neither enrages solo.",
          abilities: [
            ["Fixate", "Locks onto a random player for 20s and chases them."],
            ["Coiled Gallows", "Incapacitates the Fixated target in a web cocoon if Khalith catches them (must be broken out)."],
            ["Enrage", "Gains +500% attack speed and +50 damage if Broodweaver Arrax dies first."]
          ]
        },
        {
          type: "BOSS", label: "Broodweaver Arrax",
          priority: "Kill alongside Khalith; cleanse Ruinous Blight poison DoT rapidly.",
          abilities: [
            ["Dreadful Pierce", "Heavy armor-piercing physical tank strike."],
            ["Ruinous Blight", "Instant raid-wide Nature damage plus a dispellable Poison DoT on all players."],
            ["Berserk", "Gains +150% attack speed and +500 damage if Khalith dies first."]
          ]
        },
        {
          type: "ADD", label: "Deepfrost Spiderlings",
          priority: "Group onto the bosses with Frost Nova / snares and cleave down immediately.",
          abilities: [
            ["Swarm Rush", "Spawns in waves and attacks healers if untanked or unsnared."]
          ]
        }
      ]
    },
    {
      name: "Amethrax",
      bestDps: "Fury Warrior, Combat Rogue, Fire Mage",
      tankSwap: "Taunt swap immediately when Crystal Breaker applies Jagged Wounds to the active tank.",
      pots: ["Greater Arcane Protection Potion x3–5", "Magic Resistance Potion x3–5"],
      resists: {
        "Mage:Arcane": "Boss has elevated Arcane resistance.",
        "Druid:Balance": "Boss has elevated Arcane resistance (Starfire, Moonfire).",
        "Warrior:*": "Crystal construct — immune to Bleeds (Rend, Deep Wounds).",
        "Rogue:*": "Crystal construct — immune to Bleeds (Rupture, Garrote).",
        "Druid:Feral (Cat)": "Crystal construct — immune to Bleeds (Rip, Rake).",
        "Druid:Feral (Bear)": "Crystal construct — immune to Bleeds (Lacerate).",
        "Paladin:*": "Exorcism immune (Construct)."
      },
      subs: [
        {
          type: "BOSS", label: "Amethrax",
          priority: "Face away from raid to isolate frontal Crystal Breaker; reposition away from Crystal Spires before launch.",
          abilities: [
            ["Crystal Breaker", "Frontal cone Arcane/Physical knockback that applies Jagged Wounds (triggers tank swap)."],
            ["Jagged Wounds", "Debuff causing the target to take massively increased damage from the next Crystal Breaker."],
            ["Geode Pulse", "Raid-wide Arcane burst followed by ticking Arcane pulses across the whole group."],
            ["Unstable Amethyst", "Spawns purple crystal zones under ranged/casters that tick for heavy Arcane damage."]
          ]
        },
        {
          type: "ADD", label: "Crystal Spires",
          priority: "Tank kites boss away from spires; dodge missile trajectories when gathered and launched.",
          abilities: [
            ["Crystal Launch", "Amethrax gathers spawned spires and launches them across the room for lethal Arcane damage."]
          ]
        }
      ]
    },
    {
      name: "Elder Tangleclaw",
      bestDps: "Fury Warrior, Arms Warrior, Fire Mage",
      tankSwap: "Hold boss steady near totems; pop Greater Stoneshield during Furious Assault / physical spikes.",
      pots: ["Magic Resistance Potion x3–5", "Greater Stoneshield Potion x3–5 (Tanks)"],
      resists: {
        "Warrior:*": "Elemental Totems are immune to Bleeds (Rend, Deep Wounds).",
        "Rogue:*": "Elemental Totems are immune to Bleeds (Rupture, Garrote).",
        "Druid:Feral (Cat)": "Elemental Totems are immune to Bleeds (Rip, Rake).",
        "Shaman:*": "Fire Totem resists Fire Shock & Searing/Magma Totem.",
        "Mage:Fire": "Fire Totem resists Fire spells.",
        "Paladin:*": "Exorcism immune (Beast / Totems)."
      },
      subs: [
        {
          type: "BOSS", label: "Elder Tangleclaw",
          priority: "Summons 2 totems at a time, then casts Totemic Resurgence at 30% HP to summon all 4 totems at once.",
          abilities: [
            ["Chain Lightning", "Nature spell jumping to up to 5 targets within 5 yards (absorbable by Grounding Totem)."],
            ["Totemic Resurgence", "Cast at 30% HP, summoning all 4 elemental totems simultaneously."]
          ]
        },
        {
          type: "ADD", label: "Fire Totem (~24.4k HP)",
          priority: "#1 Kill Target — AoE spells do NOT hit totems; use single-target attacks.",
          abilities: [
            ["Flame Nova", "Pulsing raid-wide Fire AoE that rapidly overwhelms healers if left alive."]
          ]
        },
        {
          type: "ADD", label: "Wind Totem (~24.4k HP)",
          priority: "#2 Kill Target immediately after Fire Totem.",
          abilities: [
            ["Furious Assault", "Stacking attack-speed buff granted to Elder Tangleclaw against the tank."]
          ]
        },
        {
          type: "ADD", label: "Water Totem & Crushing Waters",
          priority: "#3 Kill Target (or #1 if a healer is trapped in a Crushing Waters bubble).",
          abilities: [
            ["Crushing Waters", "Traps a player in a suffocating water bubble incapacitating them until broken."]
          ]
        },
        {
          type: "ADD", label: "Earth Totem & Rumblers",
          priority: "#4 Kill Target; tank picks up spawned Rumbler melee adds for cleave.",
          abilities: [
            ["Call of the Earth", "Spawns Rumbler melee adds that attack the raid."]
          ]
        }
      ]
    },
    {
      name: "Well of Sorrow",
      bestDps: "Fury Warrior, Combat Rogue, Shadow Priest",
      tankSwap: "Rotate/swap tanks if Power Overwhelming stacks spike; keep boss away from Corrupted Tears.",
      pots: ["Greater Frost Protection Potion x3–5", "Major Mana / DPS Potions & Runes x3–5"],
      resists: {
        "Mage:Frost": "Boss resists Frost damage (Frost Spec resisted).",
        "Shaman:*": "Boss resists Frost Shock & Frostbrand Weapon.",
        "Hunter:*": "Boss resists Frost Trap & Freezing Trap.",
        "Warrior:*": "Elemental manifestation — immune to Bleeds (Rend, Deep Wounds).",
        "Rogue:*": "Elemental manifestation — immune to Bleeds (Rupture, Garrote).",
        "Druid:Feral (Cat)": "Elemental manifestation — immune to Bleeds (Rip, Rake).",
        "Paladin:*": "Exorcism immune (Elemental)."
      },
      subs: [
        {
          type: "BOSS", label: "Well of Sorrow",
          priority: "Strict 4-minute hard enrage — spread out and burn hard with full cooldowns.",
          abilities: [
            ["Power Overwhelming", "Stacking raid-wide Frost/Shadow pulse that escalates per stack."],
            ["Hydraulic Press", "Heavy Frost burst hitting the tank and nearby players."],
            ["Berserk (4:00)", "Hard 4-minute enrage timer wiping the raid."]
          ]
        },
        {
          type: "ADD", label: "Corrupted Tears",
          priority: "Switch and kill Corrupted Tears quickly while maintaining boss DPS.",
          abilities: [
            ["Sorrow Pulse", "Void/water adds that deal persistent AoE damage until destroyed."]
          ]
        }
      ]
    },
    {
      name: "Locked Wing (Ravus, Darlissa, Del'lynar, Sonya)",
      bestDps: "Fire Mage, Fury Warrior, Retribution Paladin",
      tankSwap: "Separate Ravus & Darlissa; swap on high Soul Rend / shadow vulnerability stacks.",
      pots: ["Greater Shadow Protection Potion x5–8", "Greater Nature Protection Potion x5–8"],
      resists: {
        "Priest:Shadow": "Bosses have elevated Shadow resistance.",
        "Warlock:*": "Bosses have elevated Shadow resistance (favor Fire spells where needed)."
      },
      subs: [
        {
          type: "BOSS", label: "Ravus & Darlissa",
          priority: "Requires Watchers rep + Brooch of the Wardens key. Interrupt Darlissa's Shadow Volleys and decurse.",
          abilities: [
            ["Shadow Volley", "Interruptible multi-target Shadow bolt burst."],
            ["Curse of Shadows / Corruption", "Dispelling/decursing debuffs increasing Shadow damage taken."],
            ["Soul Rend", "Heavy tank Shadow/Physical strike requiring defensive cooldowns."]
          ]
        },
        {
          type: "BOSS", label: "Del'lynar Songwood & Sonya Darkhallow",
          priority: "Cleanse poisons/curses rapidly and burn priority adds.",
          abilities: [
            ["Dark Corruption", "Stacking Shadow/Nature DoT on raid members."]
          ]
        }
      ]
    }
  ],
  "Hyjal Summit": [
    {
      name: "Bandalar",
      bestDps: "Fire Mage, Arcane Mage, Marksmanship Hunter",
      tankSwap: "Main tank faces Bandalar away; off-tank picks up Force of Nature Treants cleanly.",
      pots: ["Greater Nature Protection Potion x3–5", "Greater Stoneshield Potion x3–5 (Tanks)"],
      resists: {
        "Rogue:*": "Thorns Aura reflects Nature damage per melee hit; Nature/Poison resists apply.",
        "Warrior:*": "Thorns Aura reflects Nature damage on every melee swing (watch Whirlwind/Cleave).",
        "Druid:Feral (Cat)": "Thorns Aura punishes fast Cat melee swings.",
        "Paladin:*": "Thorns Aura reflects damage on extra Seal swings; Exorcism immune (Beast/Treant)."
      },
      subs: [
        {
          type: "BOSS", label: "Bandalar",
          priority: "Fixed 60-second ability loop — keep facing away from raid and spread 10+ yards for Heaven's Wrath.",
          abilities: [
            ["Thorns Aura", "Reflects Nature damage back to melee attackers on every weapon swing."],
            ["Wild Slash", "High-damage frontal cone Nature cleave (must face away from raid)."],
            ["Heaven's Wrath", "Marks players with a debuff that detonates after a short delay (lethal if 2–3 overlap within 10 yds)."],
            ["Entangling Roots", "Immobilizes players in place (magic dispellable)."]
          ]
        },
        {
          type: "ADD", label: "Force of Nature Treants",
          priority: "Off-tank gathers Treants for controlled AoE cleave (watch Thorns reflection).",
          abilities: [
            ["Force of Nature", "Summons multiple Treant adds on a fixed 60-second loop."]
          ]
        }
      ]
    },
    {
      name: "Ancient of Decay",
      bestDps: "Fire Mage, Fury Warrior, Arcane Mage",
      tankSwap: "Taunt swap at 2 stacks of Rotting Breath (healing reduction exceeds 50%+).",
      pots: ["Greater Nature Protection Potion x3–5", "Elixir of Poison Resistance x5"],
      resists: {
        "Rogue:*": "Boss resists Deadly Poison & Instant Poison.",
        "Druid:Balance": "Boss resists Nature spells (Wrath, Insect Swarm).",
        "Shaman:Elemental": "Boss resists Nature spells (Lightning Bolt, Chain Lightning, Earth Shock).",
        "Hunter:*": "Boss resists Serpent Sting & Viper Sting.",
        "Paladin:*": "Exorcism immune (Ancient / Elemental)."
      },
      subs: [
        {
          type: "BOSS", label: "Ancient of Decay",
          priority: "Face toward wall; stack behind boss; run Mycosis counter-clockwise (left) before dispel; rotate clockwise on Putrefaction.",
          abilities: [
            ["Rotting Breath", "Frontal cone Nature breath dealing heavy damage and cutting healing received by 50%+ (taunt swap at 2 stacks)."],
            ["Putrid Strike", "Heavy physical/nature tank strike."],
            ["Mycosis", "Poison debuff that drops a permanent toxic puddle on dispel (must run counter-clockwise out of raid first)."],
            ["Putrefaction", "Spawns toxic mushrooms forcing the entire raid to move clockwise as a unit."]
          ]
        }
      ]
    },
    {
      name: "Time-Lost Battalion",
      bestDps: "Fury Warrior, Fire Mage, Arcane Mage",
      tankSwap: "Off-tank grabs incoming boss at 50% HP; taunt swap Astraea BEFORE Phasic Rend reaches 2 stacks.",
      pots: ["Greater Fire / Arcane Protection Potion x3–5", "Greater Stoneshield Potion x3–5 (Tanks)"],
      resists: {
        "Mage:Fire": "Vaelorian resists Fire spells during Fiery / Metamorphosis phase.",
        "Warlock:Destruction": "Vaelorian resists Fire spells (Immolate, Searing Pain).",
        "Shaman:*": "Vaelorian resists Flame Shock & Searing/Magma Totems.",
        "Mage:Arcane": "Astraea has elevated Arcane resistance.",
        "Druid:Balance": "Astraea has elevated Arcane resistance (Starfire, Moonfire).",
        "Warrior:*": "Basaltus (Stone Giant) is immune to Bleeds (Rend, Deep Wounds).",
        "Rogue:*": "Basaltus (Stone Giant) is immune to Bleeds (Rupture, Garrote)."
      },
      subs: [
        {
          type: "BOSS", label: "Vaelorian (100% → 35% HP)",
          priority: "Enters Basaltus at 50% HP; leaves at 35% HP. Tank runs Chaos Brand along room edges; stay spread.",
          abilities: [
            ["Chaos Brand", "8s tank Fire debuff that spawns Fel Fire under their feet every second."],
            ["Fel Kindling", "Magic-dispellable 20s Fire DoT applied to 6 random players."],
            ["Metamorphosis & Chaotic Attack", "Vaelorian hovers and bombards random players with 10-yard splash damage."]
          ]
        },
        {
          type: "BOSS", label: "Basaltus (50% → 35% HP)",
          priority: "Enters when Vaelorian hits 50% HP (one-shots healers if untanked); enters Astraea at 50% HP.",
          abilities: [
            ["Boulder Toss", "Faces a random player and rolls a giant boulder in a line that one-shots anyone hit."],
            ["Avalanche Wave", "Knocks all players into the air for moderate physical damage."]
          ]
        },
        {
          type: "BOSS", label: "Astraea (50% → 35% HP)",
          priority: "Taunt swap BEFORE 2 stacks of Phasic Rend; burst Prismatic Aegis shield immediately.",
          abilities: [
            ["Phasic Rend", "10s tank debuff exploding on expiration for 13% of every player's max HP per stack (taunt swap before 2 stacks)."],
            ["Arcane Bloom", "Short debuff launching the player into the air on expiration and leaving an Arcane pool underneath."],
            ["Prismatic Aegis", "Absorbs damage while pulsing heavy Arcane damage to the raid until broken."]
          ]
        },
        {
          type: "ADD", label: "Battalion Skirmishers, Huntress & Archers",
          priority: "Melee & Ranged swap immediately to burn adds before they reach healers; off-tank grabs Huntress/Archers.",
          abilities: [
            ["Reinforcement Wave", "Periodic adds spawning around room edges throughout the fight."]
          ]
        }
      ]
    },
    {
      name: "Sylvestris Dusksong",
      bestDps: "Fury Warrior, Combat Rogue, Fire Mage",
      tankSwap: "Hold Sylvestris & Stormwraith cleanly across 80% and 60% HP phase swaps.",
      pots: ["Free Action Potion x3–5", "Magic Resistance Potion x3–5"],
      resists: { "Paladin:*": "Exorcism immune (not Undead/Demon)." },
      subs: [
        {
          type: "BOSS", label: "Sylvestris Dusksong & Stormwraith",
          priority: "Shares health via Everlasting Bond (swaps around 80% and 60% HP); stay spread for AoE.",
          abilities: [
            ["Everlasting Bond", "Links Sylvestris and Stormwraith's health pools across phase transitions."]
          ]
        },
        {
          type: "ADD", label: "Channeling Heal Add",
          priority: "#1 Kill Target — kill before Sylvestris gets line-of-sight or the boss heals rapidly.",
          abilities: [
            ["Rejuvenating Channel", "Channeled heal restoring massive boss HP if Sylvestris has line-of-sight."]
          ]
        }
      ]
    },
    {
      name: "Old Gloomlurker",
      bestDps: "Fire Mage, Fury Warrior, Arcane Mage",
      tankSwap: "Kite/move boss out of acid pools; swap if acid/poison tank stacks climb high.",
      pots: ["Greater Nature Protection Potion x3–5", "Restorative Potion x3–5"],
      resists: {
        "Rogue:*": "Boss resists Deadly Poison & Instant Poison.",
        "Druid:Balance": "Boss resists Nature spells (Wrath, Insect Swarm).",
        "Shaman:Elemental": "Boss resists Nature spells (Lightning Bolt, Chain Lightning).",
        "Hunter:*": "Boss resists Serpent Sting & Viper Sting.",
        "Paladin:*": "Exorcism immune (Beast)."
      },
      subs: [
        {
          type: "BOSS", label: "Old Gloomlurker",
          priority: "Keep moving out of acid/spore puddles and cleanse Nature/Poison DoTs.",
          abilities: [
            ["Acid Spray / Spore Cloud", "Leaves persistent Nature puddles and applies Poison DoTs."]
          ]
        },
        {
          type: "ADD", label: "Mist-Forgotten Horrors",
          priority: "#1 Kill Target — deals unavoidable raid-wide damage at unlimited range; kill within 20 seconds.",
          abilities: [
            ["Gruesome Wail", "Raid-wide Shadow/Nature screech hitting all players regardless of distance until killed."]
          ]
        }
      ]
    },
    {
      name: "Gharalis the Abyssal",
      bestDps: "Fire Mage, Fury Warrior, Arcane Mage",
      tankSwap: "Hold steady and rotate defensive cooldowns during Boiling Scream + melee spikes.",
      pots: ["Greater Nature Protection Potion x3–5", "Elixir of Poison Resistance x5"],
      resists: {
        "Rogue:*": "Boss resists Deadly Poison & Instant Poison.",
        "Druid:Balance": "Boss resists Nature spells (Wrath, Insect Swarm).",
        "Shaman:Elemental": "Boss resists Nature spells (Lightning Bolt, Chain Lightning).",
        "Hunter:*": "Boss resists Serpent Sting & Viper Sting."
      },
      subs: [
        {
          type: "BOSS", label: "Gharalis the Abyssal",
          priority: "Mitigate Boiling Scream initial hit + periodic ticks and stay clear of abyssal ground zones.",
          abilities: [
            ["Boiling Scream", "Heavy initial Nature/Shadow burst followed by a high-ticking raid-wide DoT."],
            ["Abyssal Slam", "Heavy tank strike paired with creeping acid/void zones."]
          ]
        }
      ]
    },
    {
      name: "Kathris the Haunted",
      bestDps: "Fire Mage, Fury Warrior, Combat Rogue",
      tankSwap: "Keep boss anchored through fears (Tremor Totem / Fear Ward / Berserker Rage).",
      pots: ["Greater Shadow Protection Potion x3–5", "Restorative Potion x3–5"],
      resists: {
        "Priest:Shadow": "Boss has elevated Shadow resistance.",
        "Warlock:*": "Boss has elevated Shadow resistance.",
        "Warrior:*": "Haunting Ghosts are spectral/incorporeal — Bleeds (Rend, Deep Wounds) ineffective on ghosts.",
        "Rogue:*": "Haunting Ghosts are spectral — Bleeds (Rupture, Garrote) ineffective on ghosts."
      },
      subs: [
        {
          type: "BOSS", label: "Kathris the Haunted",
          priority: "Spread for Soul Tether; use fear breaks; burn boss hard below 10% HP.",
          abilities: [
            ["Soul Tether", "Links players with Shadow damage beams requiring spread positioning."],
            ["Terrifying Screech", "AoE Fear affecting nearby players."]
          ]
        },
        {
          type: "ADD", label: "Haunting Ghosts (30% / 20% / 10% HP)",
          priority: "Spawn at 30%, 20%, and 10% boss HP — kite/CC away from boss; ignore 10% wave and burn boss.",
          abilities: [
            ["Spectral Harvest", "Ghosts walk toward Kathris and empower him if they reach him."]
          ]
        }
      ]
    },
    {
      name: "Anara Chillwind",
      bestDps: "Fire Mage, Fury Warrior, Combat Rogue",
      tankSwap: "IMMEDIATE taunt swap when tank gets Lunar/Umbral Mark — debuffed tank must run 20 yds clear of all players BEFORE dispel!",
      pots: ["Greater Frost Protection Potion x3–5", "Greater Arcane Protection Potion x3–5", "Free Action Potion x2–3"],
      resists: {
        "Mage:Frost": "Boss resists Frost damage (Frost Spec resisted).",
        "Mage:Arcane": "Boss has elevated Arcane resistance.",
        "Druid:Balance": "Boss has elevated Arcane resistance (Starfire, Moonfire).",
        "Shaman:*": "Boss resists Frost Shock & Frostbrand Weapon.",
        "Hunter:*": "Boss resists Frost Trap & Freezing Trap."
      },
      subs: [
        {
          type: "BOSS", label: "Anara Chillwind",
          priority: "Tank runs 20 yds away before dispel; spread for Starfall & Singularity.",
          abilities: [
            ["Lunar / Umbral Mark (Tank)", "Detonates for massive raid-wide Arcane/Frost AoE when dispelled (tank must run 20 yds clear first)."],
            ["Starfall", "Heavy raid-wide Arcane/Nature bombardment (reduced 35% & resistible post-Dec 11 hotfix)."],
            ["Singularity", "Gravity pull + Arcane burst (reduced 35% & resistible post-Dec 11 hotfix)."],
            ["Lunar Venting / Fire", "Targeted ground fire and pulsing lunar AoE."]
          ]
        }
      ]
    },
    {
      name: "Elder Minderel",
      bestDps: "Fire Mage, Fury Warrior, Combat Rogue",
      tankSwap: "Hold Minderel steady while off-tank/DPS control Ala'ro and break Crystallize ice blocks.",
      pots: ["Greater Arcane Protection Potion x3–5", "Greater Frost Protection Potion x3–5"],
      resists: {
        "Mage:Frost": "Boss resists Frost damage (Frost Spec resisted).",
        "Mage:Arcane": "Boss has elevated Arcane resistance.",
        "Druid:Balance": "Boss has elevated Arcane resistance (Starfire, Moonfire).",
        "Shaman:*": "Boss resists Frost Shock & Frostbrand Weapon."
      },
      subs: [
        {
          type: "BOSS", label: "Elder Minderel & Ala'ro",
          priority: "Break Crystallize ice blocks immediately so trapped players aren't stunned/immune to heals.",
          abilities: [
            ["Crystallize", "Encases a player in an ice block (stunned & immune to healing until DPS breaks the crystal)."],
            ["Lunar Cascade / Moonfire", "Rapid Arcane/Nature direct and periodic damage on random targets."]
          ]
        }
      ]
    },
    {
      name: "Tracker Stillwind",
      bestDps: "Fury Warrior, Combat Rogue, Fire Mage",
      tankSwap: "Hold aggro cleanly on boss and beast adds; push hard against the 4:30 hard berserk.",
      pots: ["Free Action Potion x3–5", "Magic Resistance Potion x3–5"],
      resists: { "Paladin:*": "Exorcism immune (Humanoid / Beast)." },
      subs: [
        {
          type: "BOSS", label: "Tracker Stillwind",
          priority: "Strict 4-minute 30-second hard berserk — avoid snare traps and burn high DPS.",
          abilities: [
            ["Volley & Snare Traps", "Ranged physical/nature volleys and immobilizing traps across the arena."],
            ["Hard Berserk (4:30)", "Hard 4-minute 30-second DPS race timer."]
          ]
        }
      ]
    },
    {
      name: "Council of Thorns",
      bestDps: "Affliction Warlock, Shadow Priest, Fire Mage",
      tankSwap: "Separate or stack Council members per raid assignment; swap on tank debuffs.",
      pots: ["Greater Nature Protection Potion x3–5", "Restorative Potion x3–5"],
      resists: {
        "Rogue:*": "Bosses resist Deadly Poison & Instant Poison.",
        "Druid:Balance": "Bosses resist Nature spells (Wrath, Insect Swarm).",
        "Shaman:Elemental": "Bosses resist Nature spells (Lightning Bolt, Chain Lightning).",
        "Hunter:*": "Bosses resist Serpent Sting & Viper Sting."
      },
      subs: [
        {
          type: "BOSS", label: "Council of Thorns",
          priority: "Follow kill order, interrupt Tranquility/Regrowth heals immediately, and dispel Thorny Grasp roots.",
          abilities: [
            ["Tranquility / Regrowth", "Interruptible Nature healing spells cast by Council druids."],
            ["Thorny Grasp", "Dispellable root and Nature DoT applied to multiple targets."]
          ]
        }
      ]
    },
    {
      name: "Nythus the Dreambound",
      bestDps: "Fire Mage, Fury Warrior, Combat Rogue",
      tankSwap: "Hold threat through sleep/dream mechanics and rotate defensives on Shadow Burst.",
      pots: ["Greater Shadow Protection Potion x3–5", "Restorative Potion x3–5"],
      resists: {
        "Priest:Shadow": "Boss has elevated Shadow resistance.",
        "Warlock:*": "Boss has elevated Shadow resistance."
      },
      subs: [
        {
          type: "BOSS", label: "Nythus the Dreambound",
          priority: "Dispel Dream Fog / Nightmare sleeps rapidly and mitigate Shadow AoE.",
          abilities: [
            ["Dream Fog / Nightmare", "Puts players to sleep and deals pulsing Shadow/Nature raid damage."],
            ["Shadow Burst", "Heavy tank and splash Shadow damage."]
          ]
        }
      ]
    },
    {
      name: "The Wild King (Final Boss)",
      bestDps: "Fury Warrior, Fire Mage, Arcane Mage",
      tankSwap: "Rotate tanks and major defensive cooldowns across Wild God form transitions.",
      pots: ["Greater Stoneshield Potion x4–5", "Magic Resistance Potion x4–5", "Major Mana Potions & Runes x5+"],
      resists: {
        "Mage:Fire": "Resists Fire spells during Fire-aligned Wild God phase.",
        "Warlock:Destruction": "Resists Fire spells during Fire-aligned Wild God phase.",
        "Shaman:*": "Resists matching elemental shocks/totems during active Wild God elemental phases.",
        "Paladin:*": "Exorcism immune (Wild God / Beast)."
      },
      subs: [
        {
          type: "BOSS", label: "The Wild King",
          priority: "Draws power from Nordrassil to cycle through multiple Wild God forms — pace mana early and save burst for final phase.",
          abilities: [
            ["Aspect of the Wild Gods", "Cycles through multiple Wild God forms (Bear/Cat/Stag/Moonkin physical & elemental phases), alternating heavy tank bursts and raid-wide elemental AoE."]
          ]
        }
      ]
    }
  ]
};
