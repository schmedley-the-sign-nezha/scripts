"use strict";

/* =========================================================================
 * DEFAULT RULINGS & EXTENSIBLE PRESETS (js/presets.js)
 *
 * This file is the single place to configure:
 *   1. DEFAULT_RULES — The baseline values for all 61 rulings (from craf.py).
 *                      IMPORTANT: Keep all 61 keys in DEFAULT_RULES in their
 *                      existing order so 17-character Share Seeds stay compatible.
 *   2. PRESET_LIST   — All preset buttons displayed at the top of the page.
 *                      Adding, editing, or reordering entries here updates
 *                      the UI buttons automatically — no HTML changes needed!
 *
 * -------------------------------------------------------------------------
 * HOW TO ADD A NEW PRESET
 * -------------------------------------------------------------------------
 * Append a new object to PRESET_LIST below. You have 3 easy options:
 *
 * Option A — Override specific rules on top of DEFAULT_RULES:
 *   {
 *     id: "neutron-beacons",
 *     label: "Neutron Star Beacons",
 *     overrides: {
 *       "netherstars": 1,
 *       "wormhole-shulkers": 0
 *     }
 *   }
 *
 * Option B — Paste a 17-character Seed directly from the website UI:
 *   (Configure rules on the page -> click "Copy Seed" -> paste here!)
 *   {
 *     id: "my-custom-seed",
 *     label: "My Custom Build",
 *     seed: "1D2T-VEUH-WNQW-XVDJ7"
 *   }
 *
 * Option C — Programmatic builder function (e.g. loop over keys):
 *   {
 *     id: "custom-logic",
 *     label: "Custom Logic",
 *     build: (defaults) => ({
 *       ...disableAllWormholes(defaults),
 *       "count-self": 1
 *     })
 *   }
 * ========================================================================= */
(() => {
  const DEFAULT_RULES = {
    /* =====================================================================
     * SECTION 1: GENERAL RULINGS
     * ===================================================================== */

    // Does The End poem describe Steve? (0 = no, 1 = yes -> boundless)
    "endpoem": 0,

    // Are cows infinitely massive? (0 = no, 1 = yes -> infinity)
    "cows": 0,

    // What are Nether Stars?
    // 0 = condensed souls / crystal / other
    // 1 = a neutron star of the size seen in-game
    // 2 = the smallest stable stellar mass, compressed
    "netherstars": 0,

    // What is the maximum allowable number of entities?
    // 0 = array limitation, 1 = UUID limitation, 2 = limitless (infinity)
    "max-entities": 1,

    // What is the maximum allowable number of players?
    // 0 = server limitation, 1 = username limitation, 2 = UUID limitation, 3 = limitless (infinity)
    "max-players": 1,

    // How much do players weigh?
    // 0 = weightless, 1 = clothing/body measurements (412.95 kg), 2 = fluid dynamics (15,678.21 kg)
    "player-weight": 2,

    // How much liquid is in source blocks?
    // 0 = nothing, 1 = 0.875 m³, 2 = 1 m³, 3 = max flowing pyramid, 4 = infinite (infinity)
    "lava": 1,
    "water": 1,

    // How many source blocks does a wet sponge hold after deleting them?
    // 0 = none, 1 = 1, 2 = 118
    "sponges": 2,

    // Does XP have mass? (0 = no, 1 = yes)
    "xp": 1,

    // Does renaming add XP to the item/mob? (0 = no, 1 = yes)
    "anvil-rename": 1,

    // Does enchanting at a table or using an anvil add XP to the item? (0 = no, 1 = yes)
    "enchanting-xp": 1,
    "anvil-enchant-xp": 1,

    // Does enchanting at a table or using an anvil add material components (lapis / book) to the item? (0 = no, 1 = yes)
    "enchanting-lapis": 1,
    "anvil-book": 1,

    // Does combining two items at an anvil conserve the mass of both? (0 = no, 1 = yes)
    "anvil-dupeitem": 0,

    // How much mass is added to armour when applying a trim?
    // 0 = none, 1 = just trim material, 2 = both trim material and template
    "armour-trim": 2,

    // How much does netherite weigh?
    // 0 = weightless, 1 = same as gold, 2 = same as 4 gold, 3 = platinum-gold (94,426.67 kg)
    "netherite": 3,

    // How many food items / potions can Steve be digesting at a time?
    // 0 = 1, 1 = max according to TDF, 2 = as many as consumable in a timer, 3 = limitless (infinity)
    "eating": 1,
    "potions": 1,

    // If repeatedly dyed, how many times does dye add mass to an item?
    // 0 = not at all, 1 = once, 2 = limitlessly (infinity)
    "dye": 1,

    // What are the bottom and top height limits of the vanilla overworld?
    // 0 = current version default (-64 / 320), 1 = max custom height (-2032 / 2032)
    "bottom": 1,
    "top": 1,

    /* =====================================================================
     * SECTION 2: WORMHOLE STUFF
     * ===================================================================== */

    // How large are wormholes that can fit standard items?
    // 0 = block sized, 1 = painting sized, 2 = painting sized (using hyper paintings)
    "wormhole-size": 2,

    // Do the following containers have wormholes? (0 = no, 1 = yes)
    "wormhole-bundles": 0,
    "wormhole-chests": 1,
    "wormhole-enderchests": 1,
    "wormhole-shulkers": 1,

    // Single/body inventory slots wormhole behavior:
    // 0 = outside of the pocket universe
    // 1 = shares a wormhole with other slots
    // 2 = singular separate wormhole
    "wormhole-separate-arrows": 0,
    "wormhole-separate-cursor": 1,
    "wormhole-separate-potions": 0,
    "wormhole-separate-stomach": 2,

    // Multi-slot inventory groups wormhole behavior:
    // 0 = outside of the pocket universe
    // 1 = shares a wormhole with other slots
    // 2 = singular separate wormhole
    // 3 = every slot of this type contains its own wormhole
    "wormhole-main": 1,
    "wormhole-separate-armour": 0,
    "wormhole-separate-crafting": 2,
    "wormhole-separate-hotbar": 2,
    "wormhole-separate-parrots": 0,
    "wormhole-separate-xpbar": 2,

    // Active hand & offhand wormhole behavior:
    // 0 = outside of the pocket universe
    // 1 = 1 item outside, rest of stack shares a wormhole with other slots
    // 2 = 1 item outside, rest of stack has a separate wormhole
    // 3 = everything inside a single shared wormhole
    // 4 = everything inside a single separate wormhole
    "wormhole-separate-hand": 1,
    "wormhole-separate-offhand": 1,

    /* =====================================================================
     * SECTION 3: WHAT EVEN COUNTS?
     * ===================================================================== */

    // Do the following things add any mass at all? (0 = no, 1 = yes)
    "count-armour": 1,
    "count-arrows": 1,
    "count-beestingers": 1,
    "count-boatshape": 0,
    "count-bundles": 1,
    "count-crafting": 1,
    "count-cursor": 1,
    "count-gunpowder": 1,
    "count-hand": 1,
    "count-hotbar": 1,
    "count-main": 1,
    "count-offhand": 1,
    "count-parrots": 1,
    "count-potions": 1,
    "count-self": 0, // Does Steve count as lifting himself?
    "count-shulkers": 1,
    "count-stomach": 1,
    "count-tridents": 1,
    "count-windcharge": 1,
    "count-xpbar": 1,

    // To what degree do ender chests add mass?
    // 0 = not at all
    // 1 = a single time (shared inventory counted once if no wormhole)
    // 2 = multiple instances count separately (not inside itself or shulkers)
    // 3 = counts inside itself and shulkers (infinity)
    "count-enderchests": 0
  };

  // Helper: returns a copy of defaults with all wormhole-* rules set to 0
  function disableAllWormholes(defaults) {
    const r = { ...defaults };
    for (const k of Object.keys(r)) {
      if (k.startsWith("wormhole-")) r[k] = 0;
    }
    return r;
  }

  /* =======================================================================
   * PRESET_LIST — Add new presets here!
   * ======================================================================= */
  const PRESET_LIST = [
    {
      id: "default",
      label: "Default (craf.py)",
      overrides: {}
    },
    {
      id: "no-wormholes",
      label: "No Wormholes (Shulker Stacking)",
      build: (defaults) => disableAllWormholes(defaults)
    },
    {
      id: "max-finite",
      label: "Maximum Finite",
      build: (defaults) => {
        const r = disableAllWormholes(defaults);
        for (const k of Object.keys(r)) {
          if (k.startsWith("count-") && k !== "count-enderchests") r[k] = 1;
        }
        return {
          ...r,
          "netherstars": 2,
          "max-entities": 1,
          "max-players": 2,
          "lava": 3,
          "water": 3,
          "anvil-dupeitem": 1,
          "eating": 2,
          "potions": 2,
          "count-enderchests": 2
        };
      }
    },
    {
      id: "grounded",
      label: "Minimal / Grounded",
      build: (defaults) => ({
        ...disableAllWormholes(defaults),
        "player-weight": 1,
        "sponges": 1,
        "xp": 0,
        "anvil-rename": 0,
        "enchanting-xp": 0,
        "anvil-enchant-xp": 0,
        "enchanting-lapis": 0,
        "anvil-book": 0,
        "armour-trim": 1,
        "eating": 0,
        "potions": 0,
        "bottom": 0,
        "top": 0,
        "count-windcharge": 0,
        "count-gunpowder": 0
      })
    },
    {
      id: "infinity",
      label: "Infinity (∞)",
      overrides: {
        "water": 4
      }
    },
    {
      id: "boundless",
      label: "End Poem (Boundless)",
      overrides: {
        "endpoem": 1
      }
    }

    /* --- EXAMPLE: Uncomment to add your own preset! ---
    ,
    {
      id: "my-preset",
      label: "My Custom Preset",
      // Either paste a Seed copied from the website:
      // seed: "1D2T-VF0T-TTYF-BS6KJ",
      // Or override specific rule keys:
      overrides: {
        "netherstars": 1,
        "count-self": 1
      }
    }
    */
  ];

  // Merges DEFAULT_RULES -> optional seed -> optional build() -> optional overrides
  function resolvePresetRules(preset) {
    let base = { ...DEFAULT_RULES };
    if (typeof preset.seed === "string" && typeof globalThis.SteveCalc?.decodeSeedToRules === "function") {
      const decoded = globalThis.SteveCalc.decodeSeedToRules(preset.seed);
      if (decoded) base = { ...base, ...decoded };
    }
    if (typeof preset.build === "function") {
      base = { ...base, ...preset.build({ ...DEFAULT_RULES }) };
    }
    if (preset.rules && typeof preset.rules === "object") {
      base = { ...base, ...preset.rules };
    }
    if (preset.overrides && typeof preset.overrides === "object") {
      base = { ...base, ...preset.overrides };
    }
    return base;
  }

  const PRESETS = {};
  for (const preset of PRESET_LIST) {
    PRESETS[preset.id] = () => resolvePresetRules(preset);
  }

  globalThis.SteveCalc = Object.assign(globalThis.SteveCalc || {}, {
    DEFAULT_RULES,
    PRESET_LIST,
    PRESETS,
    resolvePresetRules
  });
})();
