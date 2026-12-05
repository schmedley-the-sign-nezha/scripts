"use strict";

/* =========================================================================
 * UI SCHEMA (61 RULINGS, SCALES) & COMPACT BASE36 SEED CODEC
 * ========================================================================= */
(() => {
  const { DEFAULT_RULES } = globalThis.SteveCalc;

  const WORMHOLE_3_OPTS = [
    "0 — Outside of the pocket universe",
    "1 — Shares a wormhole with other slots",
    "2 — Singular separate wormhole"
  ];

  const WORMHOLE_4_OPTS = [
    "0 — Outside of the pocket universe",
    "1 — Shares a wormhole with other slots",
    "2 — Singular separate wormhole",
    "3 — Every slot of this type contains a wormhole"
  ];

  const WORMHOLE_HAND_OPTS = [
    "0 — Outside of the pocket universe",
    "1 — 1 item outside, rest of stack shares a wormhole",
    "2 — 1 item outside, rest of stack has a separate wormhole",
    "3 — Everything is inside a single shared wormhole",
    "4 — Everything is inside a single separate wormhole"
  ];

  const LIQUID_OPTS = [
    "0 — Nothing",
    "1 — 0.875 m³",
    "2 — 1 m³",
    "3 — Maximum amount that can flow into a pyramid",
    "4 — Infinite (∞)"
  ];

  const DIGEST_OPTS = [
    "0 — 1",
    "1 — Max according to the TDF",
    "2 — As many as he can consume in a timer",
    "3 — Limitless (∞)"
  ];

  const SECTIONS = [
    {
      id: "sec-general",
      title: "Section 1: General Rulings",
      groups: [
        {
          label: "Cosmology, Mobs & Limits",
          type: "list",
          items: [
            {
              key: "endpoem",
              label: "Does The End poem describe Steve?",
              opts: ["0 — No", "1 — Yes (Result: Boundless)"]
            },
            {
              key: "cows",
              label: "Are cows infinitely massive?",
              opts: ["0 — No", "1 — Yes (∞)"]
            },
            {
              key: "netherstars",
              label: "What are Nether Stars?",
              opts: [
                "0 — Condensed souls / crystal / other",
                "1 — A neutron star of the size seen in-game (1.05 × 10¹⁷ kg)",
                "2 — The smallest stable stellar mass, compressed (1.5 × 10²⁹ kg)"
              ]
            },
            {
              key: "max-entities",
              label: "What is the maximum allowable number of entities?",
              opts: [
                "0 — Array limitation (4,294,967,296)",
                "1 — UUID limitation (5.317 × 10³⁶)",
                "2 — Limitless (∞)"
              ]
            },
            {
              key: "max-players",
              label: "What is the maximum allowable number of players?",
              opts: [
                "0 — Server limitation (4,294,967,296)",
                "1 — Username limitation (1.268 × 10²⁵)",
                "2 — UUID limitation (5.317 × 10³⁶)",
                "3 — Limitless (∞)"
              ]
            },
            {
              key: "player-weight",
              label: "How much do players weigh?",
              opts: [
                "0 — Weightless (0 kg)",
                "1 — Based on clothing/body measurements (412.95 kg)",
                "2 — Based on fluid dynamics (15,678.21 kg)"
              ]
            }
          ]
        },
        {
          label: "Liquids, Materials & World Height",
          type: "list",
          items: [
            { key: "lava", label: "How much liquid is in lava source blocks?", opts: LIQUID_OPTS },
            { key: "water", label: "How much liquid is in water source blocks?", opts: LIQUID_OPTS },
            {
              key: "sponges",
              label: "How many source blocks does a wet sponge hold after deleting them?",
              opts: ["0 — None", "1 — 1", "2 — 118"]
            },
            {
              key: "armour-trim",
              label: "How much mass is added to armour when applying a trim?",
              opts: [
                "0 — None",
                "1 — Just the mass of the trim material",
                "2 — Both the trim and the template"
              ]
            },
            {
              key: "netherite",
              label: "How much does netherite weigh?",
              opts: [
                "0 — Nothing / magic weightless metal",
                "1 — Same as gold (lossy crafting)",
                "2 — Same as 4 gold (scrap unweighable)",
                "3 — Platinum-gold (94,426.67 kg)"
              ]
            },
            { key: "eating", label: "How many food items can Steve be digesting at a time?", opts: DIGEST_OPTS },
            { key: "potions", label: "How many potions can Steve be digesting at a time?", opts: DIGEST_OPTS },
            {
              key: "dye",
              label: "If repeatedly dyed, how many times does the dye add mass to an item?",
              opts: ["0 — Not at all", "1 — Once", "2 — Limitlessly (∞)"]
            },
            {
              key: "bottom",
              label: "Bottom height limit of the vanilla overworld?",
              opts: ["0 — Current version default limits (-64)", "1 — Max custom height (-2032)"]
            },
            {
              key: "top",
              label: "Top height limit of the vanilla overworld?",
              opts: ["0 — Current version default limits (320)", "1 — Max custom height (2032)"]
            }
          ]
        },
        {
          label: "XP, Enchanting Table & Anvil",
          type: "checkboxes",
          items: [
            { key: "xp", label: "Does XP have mass?" },
            { key: "anvil-rename", label: "Does renaming add XP to the item/mob?" },
            { key: "enchanting-xp", label: "Does enchanting at a table add XP to the item?" },
            { key: "anvil-enchant-xp", label: "Does enchanting at an anvil add XP to the item?" },
            { key: "enchanting-lapis", label: "Does enchanting at a table add lapis mass to the item?" },
            { key: "anvil-book", label: "Does anvil enchanting add book mass to the item?" },
            { key: "anvil-dupeitem", label: "Does combining two items at an anvil conserve the mass of both?" }
          ]
        }
      ]
    },
    {
      id: "sec-wormholes",
      title: "Section 2: Wormhole Stuff",
      groups: [
        {
          label: "Wormhole Size",
          type: "list",
          items: [
            {
              key: "wormhole-size",
              label: "How large are wormholes that can fit standard items?",
              opts: [
                "0 — Block sized (4.761 × 10²⁶ kg)",
                "1 — Painting sized (1.347 × 10²⁷ kg)",
                "2 — Painting sized, using hyper paintings (1.355 × 10²⁷ kg)"
              ]
            }
          ]
        },
        {
          label: "Do the following containers have wormholes?",
          type: "checkboxes",
          items: [
            { key: "wormhole-bundles", label: "Bundles have wormholes" },
            { key: "wormhole-chests", label: "Chests have wormholes" },
            { key: "wormhole-enderchests", label: "Ender chests have wormholes" },
            { key: "wormhole-shulkers", label: "Shulker boxes have wormholes" }
          ]
        },
        {
          label: "Do the following inventory slots have wormholes?",
          type: "list",
          items: [
            { key: "wormhole-main", label: "Main inventory (27 slots)", opts: WORMHOLE_4_OPTS },
            { key: "wormhole-separate-hotbar", label: "Hotbar slots (8)", opts: WORMHOLE_4_OPTS },
            { key: "wormhole-separate-hand", label: "Active hand slot", opts: WORMHOLE_HAND_OPTS },
            { key: "wormhole-separate-offhand", label: "Offhand slot", opts: WORMHOLE_HAND_OPTS },
            { key: "wormhole-separate-crafting", label: "2×2 Inventory crafting grid", opts: WORMHOLE_4_OPTS },
            { key: "wormhole-separate-cursor", label: "Cursor slot", opts: WORMHOLE_3_OPTS },
            { key: "wormhole-separate-armour", label: "Armour slots (4)", opts: WORMHOLE_4_OPTS },
            { key: "wormhole-separate-stomach", label: "Stomach (digesting food)", opts: WORMHOLE_3_OPTS },
            { key: "wormhole-separate-potions", label: "Active potions", opts: WORMHOLE_3_OPTS },
            { key: "wormhole-separate-arrows", label: "Stuck arrows / tridents / bee stingers", opts: WORMHOLE_3_OPTS },
            { key: "wormhole-separate-parrots", label: "Shoulder parrots (2)", opts: WORMHOLE_4_OPTS },
            { key: "wormhole-separate-xpbar", label: "XP bar", opts: WORMHOLE_4_OPTS }
          ]
        }
      ]
    },
    {
      id: "sec-counts",
      title: "Section 3: What Even Counts?",
      groups: [
        {
          label: "Ender Chests",
          type: "list",
          items: [
            {
              key: "count-enderchests",
              label: "To what degree do ender chests add mass?",
              opts: [
                "0 — Not at all",
                "1 — A single time (shared inventory counted once if no wormhole)",
                "2 — Multiple instances count separately (not inside itself or shulkers)",
                "3 — Counts inside itself and shulkers (∞)"
              ]
            }
          ]
        },
        {
          label: "Do the following things add any mass at all? (including via wormholes)",
          type: "checkboxes",
          bulkControls: true,
          items: [
            { key: "count-main", label: "Main inventory (27 slots)" },
            { key: "count-hotbar", label: "Hotbar (8 slots)" },
            { key: "count-hand", label: "Main hand" },
            { key: "count-offhand", label: "Offhand" },
            { key: "count-armour", label: "Worn armour" },
            { key: "count-crafting", label: "2×2 Crafting grid" },
            { key: "count-cursor", label: "Cursor slot" },
            { key: "count-bundles", label: "Bundles" },
            { key: "count-shulkers", label: "Shulker boxes" },
            { key: "count-stomach", label: "Stomach contents" },
            { key: "count-potions", label: "Potions" },
            { key: "count-windcharge", label: "Wind charge mass" },
            { key: "count-gunpowder", label: "Gunpowder mass" },
            { key: "count-arrows", label: "Stuck arrows" },
            { key: "count-tridents", label: "Stuck tridents" },
            { key: "count-beestingers", label: "Stuck bee stingers" },
            { key: "count-parrots", label: "Shoulder parrots" },
            { key: "count-xpbar", label: "XP bar" },
            { key: "count-self", label: "Does Steve count as lifting himself?" },
            { key: "count-boatshape", label: "Boat/lead entity chain construct" }
          ]
        }
      ]
    }
  ];

  const ATTACK_NAMES = [
    "Kinetically Dropped Llama Attack Of Doom",
    "Kinetically Dropped Steve Attack Of Doom",
    "Kinetic Kamikaze Attack",
    "Steve Torpedo Attack",
    "Kinetic Boat Bombardment Attack",
    "Kinetic Riptide Kamikaze Attack",
    "PUNCH",
    "Max Mace Attack",
    "Maximum Pig-Launcher Attack",
    "Tnt Cannon Attack",
    "Wind Charge Bombardment Attack"
  ];

  const COSMIC_BENCHMARKS = [
    { mass: 1e7, name: "the Eiffel Tower (~10⁷ kg)" },
    { mass: 6e9, name: "the Great Pyramid of Giza (~6 × 10⁹ kg)" },
    { mass: 1.6e14, name: "Mount Everest (~1.6 × 10¹⁴ kg)" },
    { mass: 7.342e22, name: "Earth's Moon (7.34 × 10²² kg)" },
    { mass: 5.972e24, name: "planet Earth (5.97 × 10²⁴ kg)" },
    { mass: 1.898e27, name: "planet Jupiter (1.90 × 10²⁷ kg)" },
    { mass: 1.989e30, name: "our Sun (1.99 × 10³⁰ kg)" },
    { mass: 2.98e42, name: "the entire Milky Way galaxy (~3 × 10⁴² kg)" },
    { mass: 1.5e53, name: "the entire observable universe (~1.5 × 10⁵³ kg)" }
  ];

  const RULE_META_BY_KEY = new Map();
  for (const sec of SECTIONS) {
    for (const grp of sec.groups) {
      for (const item of grp.items) {
        RULE_META_BY_KEY.set(item.key, item);
      }
    }
  }

  // Canonical mixed-radix seed specification (pinned to DEFAULT_RULES key order)
  const SEED_SPEC = Object.keys(DEFAULT_RULES).map((key) => {
    const meta = RULE_META_BY_KEY.get(key);
    return { key, radix: meta.opts ? meta.opts.length : 2 };
  });

  const SEED_SPACE_M = SEED_SPEC.reduce((acc, s) => acc * BigInt(s.radix), 1n);
  const SEED_CHECK_MOD = 17n;
  const SEED_CHECK_REM = 7n;

  function formatSeedChunks(raw17) {
    const p = raw17.toUpperCase().padStart(17, "0");
    return `${p.slice(0, 4)}-${p.slice(4, 8)}-${p.slice(8, 12)}-${p.slice(12, 17)}`;
  }

  function encodeRulesToSeed(rules) {
    let packed = 0n;
    for (const { key, radix } of SEED_SPEC) {
      packed = packed * BigInt(radix) + BigInt(rules[key]);
    }
    const payload = packed * SEED_CHECK_MOD + SEED_CHECK_REM;
    return formatSeedChunks(payload.toString(36));
  }

  function decodeSeedToRules(rawInput) {
    if (typeof rawInput !== "string") return null;
    let cleaned = rawInput.trim();
    if (!cleaned) return null;

    const hashIdx = cleaned.indexOf("#");
    if (hashIdx !== -1) cleaned = cleaned.slice(hashIdx + 1);
    if (cleaned.toLowerCase().startsWith("seed=")) cleaned = cleaned.slice(5);
    else if (cleaned.toLowerCase().startsWith("s=")) cleaned = cleaned.slice(2);

    cleaned = cleaned.replace(/[\s\-_]/g, "").toUpperCase();
    if (!/^[0-9A-Z]{1,17}$/.test(cleaned)) return null;

    let payload = 0n;
    for (let i = 0; i < cleaned.length; i++) {
      const d = parseInt(cleaned[i], 36);
      payload = payload * 36n + BigInt(d);
    }

    if (payload < SEED_CHECK_REM || payload % SEED_CHECK_MOD !== SEED_CHECK_REM) {
      return null;
    }
    let packed = (payload - SEED_CHECK_REM) / SEED_CHECK_MOD;
    if (packed >= SEED_SPACE_M) return null;

    const vals = new Array(SEED_SPEC.length);
    for (let i = SEED_SPEC.length - 1; i >= 0; i--) {
      const rBig = BigInt(SEED_SPEC[i].radix);
      vals[i] = Number(packed % rBig);
      packed /= rBig;
    }
    const decoded = {};
    for (let i = 0; i < SEED_SPEC.length; i++) {
      decoded[SEED_SPEC[i].key] = vals[i];
    }
    return decoded;
  }

  Object.assign(globalThis.SteveCalc, {
    SECTIONS,
    ATTACK_NAMES,
    COSMIC_BENCHMARKS,
    RULE_META_BY_KEY,
    SEED_SPEC,
    encodeRulesToSeed,
    decodeSeedToRules
  });
})();
