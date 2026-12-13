const CLASSES = {
  Druid: {
    color: "#FF7D0A", roles: ["Tank", "Healer", "Melee DPS", "Caster DPS"],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF7D0A" stroke-width="2"><path d="M12 3c-4 4-6 8-6 11a6 6 0 0 0 12 0c0-3-2-7-6-11z"/></svg>`,
    specs: {
      "Balance": {
        defaultRole: "Caster DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Greater Arcane Elixir","x6"],["Elixir of Nature Power","x6"],["Elixir of the Owl","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Major Mana Potion","x20"],["Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Greater Arcane Elixir","x5"],["Elixir of Nature Power","x5"]],
          "Food & Weapon Enhancements": [["Baked Salmon","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x20"]]
        }
      },
      "Feral (Cat)": {
        defaultRole: "Melee DPS",
        best: {
          "Flask & Elixirs": [["Flask of Distilled Wisdom","x2"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Juju Might","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Swiftstrike Steak","x20"],["Dragonbreath Chili","x20"],["Dense Weightstone","x4"]],
          "Combat Potions & Runes": [["Major Frenzy Potion","x15"],["Major Mana Potion","x15"],["Demonic Rune","x15"],["Thistle Tea","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Agility","x5"],["Elixir of Greater Strength","x5"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Dense Weightstone","x4"]],
          "Combat Potions & Runes": [["Frenzy Potion","x15"]]
        }
      },
      "Feral (Bear)": {
        defaultRole: "Tank",
        best: {
          "Flask & Elixirs": [["Flask of the Titans","x2"],["Elixir of the Phalanx","x6"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Gift of Arthas","x10"]],
          "Food & Weapon Enhancements": [["Savory Turtle Stew","x20"],["Dense Weightstone","x4"]],
          "Combat Potions & Runes": [["Greater Stoneshield Potion","x20"],["Mighty Rage Potion","x15"],["Major Healing Potion","x10"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Superior Defense","x5"],["Elixir of Greater Strength","x5"]],
          "Food & Weapon Enhancements": [["Tender Wolf Steak","x20"]],
          "Combat Potions & Runes": [["Stoneshield Potion","x15"]]
        }
      },
      "Restoration": {
        defaultRole: "Healer",
        best: {
          "Flask & Elixirs": [["Flask of Distilled Wisdom","x2"],["Greater Mageblood Elixir","x10"],["Greater Cleric's Elixir","x6"]],
          "Food & Weapon Enhancements": [["Sage's Tea","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Major Mana Potion","x25"],["Dark / Demonic Rune","x20"]]
        },
        budget: {
          "Flask & Elixirs": [["Mageblood Potion","x5"]],
          "Food & Weapon Enhancements": [["Nightfin Soup","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x25"]]
        }
      }
    }
  },
  Hunter: {
    color: "#ABD473", roles: ["Physical Ranged", "Melee DPS"],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ABD473" stroke-width="2"><path d="M4 20L20 4"/><path d="M5 4c6 0 15 9 15 15"/></svg>`,
    specs: {
      "Beast Mastery": {
        defaultRole: "Physical Ranged",
        best: {
          "Flask & Elixirs": [["Flask of Natural Aggression","x2"],["Elixir of the Mongoose","x6"],["Juju Might","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Swiftstrike Steak","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Major Frenzy Potion","x15"],["Major Mana Potion","x20"],["Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Agility","x5"],["Winterfall Firewater","x10"]],
          "Food & Weapon Enhancements": [["Grilled Squid","x20"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x20"]]
        }
      },
      "Marksmanship": {
        defaultRole: "Physical Ranged",
        best: {
          "Flask & Elixirs": [["Flask of Natural Aggression","x2"],["Elixir of the Mongoose","x6"],["Juju Might","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Swiftstrike Steak","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Major Frenzy Potion","x15"],["Major Mana Potion","x20"],["Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Agility","x5"],["Winterfall Firewater","x10"]],
          "Food & Weapon Enhancements": [["Grilled Squid","x20"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x20"]]
        }
      },
      "Survival": {
        defaultRole: "Melee DPS",
        best: {
          "Flask & Elixirs": [["Flask of Natural Precision","x2"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Juju Might","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Swiftstrike Steak","x20"],["Dragonbreath Chili","x20"],["Dense Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Major Frenzy Potion","x15"],["Major Mana Potion","x15"],["Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Agility","x5"],["Elixir of Greater Strength","x5"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Dense Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Frenzy Potion","x15"]]
        }
      }
    }
  },
  Mage: {
    color: "#69CCF0", roles: ["Caster DPS"],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#69CCF0" stroke-width="2"><polygon points="12 2 15 9 22 9 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9 9 9"/></svg>`,
    specs: {
      "Arcane": {
        defaultRole: "Caster DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Greater Arcane Elixir","x6"],["Elixir of the Owl","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Major Mana Potion","x20"],["Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Greater Arcane Elixir","x5"]],
          "Food & Weapon Enhancements": [["Baked Salmon","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x25"]]
        }
      },
      "Fire": {
        defaultRole: "Caster DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Greater Arcane Elixir","x6"],["Elixir of Fire Power","x10"],["Elixir of the Owl","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Major Mana Potion","x20"],["Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Greater Arcane Elixir","x5"],["Elixir of Fire Power","x8"]],
          "Food & Weapon Enhancements": [["Baked Salmon","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x20"]]
        }
      },
      "Frost": {
        defaultRole: "Caster DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Greater Arcane Elixir","x6"],["Elixir of Frost Power","x10"],["Elixir of the Owl","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Major Mana Potion","x20"],["Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Greater Arcane Elixir","x5"],["Elixir of Frost Power","x8"]],
          "Food & Weapon Enhancements": [["Baked Salmon","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x20"]]
        }
      }
    }
  },
  Paladin: {
    color: "#F58CBA", roles: ["Tank", "Healer", "Melee DPS"],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F58CBA" stroke-width="2"><rect x="6" y="3" width="12" height="6" rx="1"/><line x1="12" y1="9" x2="12" y2="21"/></svg>`,
    specs: {
      "Holy": {
        defaultRole: "Healer",
        best: {
          "Flask & Elixirs": [["Flask of Distilled Wisdom","x2"],["Greater Mageblood Elixir","x10"],["Greater Cleric's Elixir","x6"],["Elixir of the Owl","x10"]],
          "Food & Weapon Enhancements": [["Sage's Tea","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Major Mana Potion","x25"],["Dark / Demonic Rune","x20"]]
        },
        budget: {
          "Flask & Elixirs": [["Mageblood Potion","x5"]],
          "Food & Weapon Enhancements": [["Nightfin Soup","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x25"]]
        }
      },
      "Protection": {
        defaultRole: "Tank",
        best: {
          "Flask & Elixirs": [["Flask of the Titans","x2"],["Elixir of the Phalanx","x6"],["Greater Arcane Elixir","x6"],["Elixir of Holy Power","x10"],["Gift of Arthas","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Greater Stoneshield Potion","x15"],["Major Spellblasting Potion","x15"],["Major Mana Potion","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Superior Defense","x5"],["Arcane Elixir","x5"]],
          "Food & Weapon Enhancements": [["Tender Wolf Steak","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Stoneshield Potion","x15"]]
        }
      },
      "Retribution": {
        defaultRole: "Melee DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Greater Arcane Elixir","x6"],["Elixir of Holy Power","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Dragonbreath Chili","x20"],["Elemental Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Major Mana Potion","x15"],["Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Strength","x5"],["Elixir of Greater Agility","x5"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Dense Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x15"]]
        }
      }
    }
  },
  Priest: {
    color: "#FFFFFF", roles: ["Healer", "Caster DPS"],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M12 11v10M8 15h8"/></svg>`,
    specs: {
      "Discipline": {
        defaultRole: "Healer",
        best: {
          "Flask & Elixirs": [["Flask of Distilled Wisdom","x2"],["Greater Mageblood Elixir","x10"],["Greater Cleric's Elixir","x6"],["Elixir of the Owl","x10"]],
          "Food & Weapon Enhancements": [["Sage's Tea","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Major Mana Potion","x25"],["Dark / Demonic Rune","x20"]]
        },
        budget: {
          "Flask & Elixirs": [["Mageblood Potion","x5"]],
          "Food & Weapon Enhancements": [["Nightfin Soup","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x25"]]
        }
      },
      "Holy": {
        defaultRole: "Healer",
        best: {
          "Flask & Elixirs": [["Flask of Distilled Wisdom","x2"],["Greater Mageblood Elixir","x10"],["Greater Cleric's Elixir","x6"],["Elixir of the Owl","x10"]],
          "Food & Weapon Enhancements": [["Sage's Tea","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Major Mana Potion","x25"],["Dark / Demonic Rune","x20"]]
        },
        budget: {
          "Flask & Elixirs": [["Mageblood Potion","x5"]],
          "Food & Weapon Enhancements": [["Nightfin Soup","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x25"]]
        }
      },
      "Shadow": {
        defaultRole: "Caster DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Greater Arcane Elixir","x6"],["Elixir of Shadow Power","x10"],["Elixir of the Owl","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Major Mana Potion","x20"],["Dark / Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Shadow Power","x8"],["Greater Arcane Elixir","x5"]],
          "Food & Weapon Enhancements": [["Baked Salmon","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x25"]]
        }
      }
    }
  },
  Rogue: {
    color: "#FFF569", roles: ["Melee DPS"],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF569" stroke-width="2"><path d="M5 19L19 5M19 19L5 5"/></svg>`,
    specs: {
      "Assassination": {
        defaultRole: "Melee DPS",
        best: {
          "Flask & Elixirs": [["Flask of Natural Precision","x2"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Juju Might","x10"]],
          "Food & Weapon Enhancements": [["Swiftstrike Steak","x20"],["Dragonbreath Chili","x20"],["Instant / Deadly Poison","x2 stacks"]],
          "Combat Potions & Runes": [["Major Frenzy Potion","x15"],["Thistle Tea","x20"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Agility","x5"],["Elixir of Greater Strength","x5"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Instant / Deadly Poison","x2 stacks"]],
          "Combat Potions & Runes": [["Thistle Tea","x15"]]
        }
      },
      "Combat": {
        defaultRole: "Melee DPS",
        best: {
          "Flask & Elixirs": [["Flask of Natural Precision","x2"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Juju Might","x10"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Dragonbreath Chili","x20"],["Elemental Sharpening Stone (OH)","x4"],["Instant Poison","x1 stack"]],
          "Combat Potions & Runes": [["Major Frenzy Potion","x15"],["Thistle Tea","x20"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Agility","x5"],["Elixir of Greater Strength","x5"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Dense Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Thistle Tea","x15"]]
        }
      },
      "Subtlety": {
        defaultRole: "Melee DPS",
        best: {
          "Flask & Elixirs": [["Flask of Natural Precision","x2"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Juju Might","x10"]],
          "Food & Weapon Enhancements": [["Swiftstrike Steak","x20"],["Dragonbreath Chili","x20"],["Instant / Deadly Poison","x2 stacks"]],
          "Combat Potions & Runes": [["Major Frenzy Potion","x15"],["Thistle Tea","x20"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Agility","x5"],["Elixir of Greater Strength","x5"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Instant / Deadly Poison","x2 stacks"]],
          "Combat Potions & Runes": [["Thistle Tea","x15"]]
        }
      }
    }
  },
  Shaman: {
    color: "#0070DE", roles: ["Healer", "Melee DPS", "Caster DPS"],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070DE" stroke-width="2"><polygon points="13 2 4 14 12 14 11 22 20 10 12 10"/></svg>`,
    specs: {
      "Elemental": {
        defaultRole: "Caster DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Greater Arcane Elixir","x6"],["Elixir of Nature Power","x10"],["Elixir of the Owl","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Major Mana Potion","x20"],["Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Greater Arcane Elixir","x5"],["Elixir of Nature Power","x8"]],
          "Food & Weapon Enhancements": [["Baked Salmon","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x25"]]
        }
      },
      "Enhancement": {
        defaultRole: "Melee DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Greater Arcane Elixir","x6"],["Elixir of Nature / Fire Power","x10"]],
          "Food & Weapon Enhancements": [["Bat Hachee","x20"],["Dragonbreath Chili","x20"],["Shadow Oil","x2"]],
          "Combat Potions & Runes": [["Major Mana Potion","x20"],["Demonic Rune","x15"],["Major Frenzy Potion","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Strength","x5"],["Elixir of Greater Agility","x5"],["Arcane Elixir","x5"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Shadow Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x20"]]
        }
      },
      "Restoration": {
        defaultRole: "Healer",
        best: {
          "Flask & Elixirs": [["Flask of Distilled Wisdom","x2"],["Greater Mageblood Elixir","x10"],["Greater Cleric's Elixir","x6"],["Elixir of the Owl","x10"]],
          "Food & Weapon Enhancements": [["Sage's Tea","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Major Mana Potion","x25"],["Dark / Demonic Rune","x20"]]
        },
        budget: {
          "Flask & Elixirs": [["Mageblood Potion","x5"]],
          "Food & Weapon Enhancements": [["Nightfin Soup","x20"],["Lesser Mana Oil","x2"]],
          "Combat Potions & Runes": [["Superior Mana Potion","x25"]]
        }
      }
    }
  },
  Warlock: {
    color: "#9482C9", roles: ["Caster DPS"],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9482C9" stroke-width="2"><circle cx="12" cy="11" r="7"/><path d="M9 18v3h6v-3"/></svg>`,
    specs: {
      "Affliction": {
        defaultRole: "Caster DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Greater Arcane Elixir","x6"],["Elixir of Shadow Power","x10"],["Elixir of the Owl","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Dark / Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Shadow Power","x8"],["Greater Arcane Elixir","x5"]],
          "Food & Weapon Enhancements": [["Baked Salmon","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Healthstone","x1"]]
        }
      },
      "Demonology": {
        defaultRole: "Caster DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Greater Arcane Elixir","x6"],["Elixir of Shadow Power","x10"],["Elixir of the Owl","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Dark / Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Shadow Power","x8"],["Greater Arcane Elixir","x5"]],
          "Food & Weapon Enhancements": [["Baked Salmon","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Healthstone","x1"]]
        }
      },
      "Destruction": {
        defaultRole: "Caster DPS",
        best: {
          "Flask & Elixirs": [["Flask of Supreme Power","x2"],["Greater Arcane Elixir","x6"],["Elixir of Fire / Shadow Power","x10"],["Elixir of the Owl","x10"],["Greater Mageblood Elixir","x10"]],
          "Food & Weapon Enhancements": [["Lobster Stew","x20"],["Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Spellblasting Potion","x15"],["Dark / Demonic Rune","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Fire / Shadow Power","x8"],["Greater Arcane Elixir","x5"]],
          "Food & Weapon Enhancements": [["Baked Salmon","x20"],["Lesser Wizard Oil","x2"]],
          "Combat Potions & Runes": [["Major Healthstone","x1"]]
        }
      }
    }
  },
  Warrior: {
    color: "#C79C6E", roles: ["Tank", "Melee DPS"],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C79C6E" stroke-width="2"><path d="M12 3l7 4v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V7l7-4z"/></svg>`,
    specs: {
      "Arms": {
        defaultRole: "Melee DPS",
        best: {
          "Flask & Elixirs": [["Flask of Natural Precision","x2"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Juju Might","x10"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Dragonbreath Chili","x20"],["Elemental Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Mighty Rage Potion","x20"],["Major Frenzy Potion","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Strength","x5"],["Elixir of Greater Agility","x5"]],
          "Food & Weapon Enhancements": [["Tender Wolf Steak","x20"],["Dense Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Great Rage Potion","x20"]]
        }
      },
      "Fury": {
        defaultRole: "Melee DPS",
        best: {
          "Flask & Elixirs": [["Flask of Natural Precision","x2"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Juju Might","x10"]],
          "Food & Weapon Enhancements": [["Smoked Desert Dumplings","x20"],["Dragonbreath Chili","x20"],["Elemental Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Mighty Rage Potion","x20"],["Major Frenzy Potion","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Greater Strength","x5"],["Elixir of Greater Agility","x5"]],
          "Food & Weapon Enhancements": [["Tender Wolf Steak","x20"],["Dense Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Great Rage Potion","x20"]]
        }
      },
      "Protection": {
        defaultRole: "Tank",
        best: {
          "Flask & Elixirs": [["Flask of the Titans","x2"],["Elixir of the Phalanx","x6"],["Elixir of the Mongoose","x6"],["Juju Power","x10"],["Gift of Arthas","x10"]],
          "Food & Weapon Enhancements": [["Savory Turtle Stew","x20"],["Dragonbreath Chili","x20"],["Elemental Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Greater Stoneshield Potion","x20"],["Mighty Rage Potion","x15"]]
        },
        budget: {
          "Flask & Elixirs": [["Elixir of Superior Defense","x5"],["Elixir of Greater Strength","x5"]],
          "Food & Weapon Enhancements": [["Tender Wolf Steak","x20"],["Dense Sharpening Stone","x4"]],
          "Combat Potions & Runes": [["Stoneshield Potion","x15"],["Great Rage Potion","x15"]]
        }
      }
    }
  }
};
