"use strict";

/* =========================================================================
 * MINECRAFT CONSTANTS & CALCULATION LOGIC (1:1 port of craf.py)
 * ========================================================================= */
(() => {
  const { Dec, num, formatSI } = globalThis.SteveCalc;

  const WIND_CHARGE = num("43,101,533,964,574,783,145,246,720");
  const GUNPOWDER = num("1,133,622,939,626,517,160,787,968");

  const ARROW = num("1.88");
  const BLAZE_POWDER = num("15.63");
  const BLUE_CARPET = num("1,177.78");
  const BLUE_DYE = num("311.11");
  const BOLT_ARMOUR_TRIM_TEMPLATE = num("11,830.35");
  const BOOK = num("135,456.09");
  const BUNDLE = num("135,440.08");
  const CHEST = num("1,430.00");
  const DIAMOND = num("388.89");
  const ELYTRA = num("34.19852");
  const GLASS = num("1,600");
  const GOLDEN_APPLE = num("154,638.81");
  const GOLD_INGOT = num("2,146.67");
  const LAPIS = num("311.11");
  const LEAD = num("31.91");
  const NAME_TAG = num("22.36");
  const NETHERITE_INGOT = num("94,426.67");
  const NETHER_STAR_NEUTRON = num("105,000,000,000,000,000");
  const NETHER_STAR_SMALLEST = num("150,000,000,000,000,000,000,000,000,000");
  const SHULKERBOX = num("1,900.25");
  const SPONGE = num("200");
  const TRIDENT = num("2,138.24");

  const BEESTINGER = num("0.00484");
  const DARK_OAK_BOAT = num("1,191.67");
  const DARK_OAK_BOAT_CHEST = DARK_OAK_BOAT.add(CHEST);
  const LLAMA = num("230");
  const MINECART_CHEST = num("5,802.22");
  const PARROT = num("1");
  const STEVE_WEIGHT_CLOTHES = num("412.95");
  const STEVE_WEIGHT_FLUID = num("15,678.21");

  const DENSITY_LAVA = num("2,562.5");
  const DENSITY_WATER = num("1,025");
  const VOLUME_LIQUID_MAX = {
    "default - default": num("1,836,566,308.12"),
    "default - min": num("425,619,336,312.58"),
    "max - default": num("301,271,066,333.77"),
    "max - min": num("2,192,795,385,255.13")
  };

  const GRAVITY = num("3.2623798107");
  const MAX_LEVEL = num("238,609,312");
  const MAX_LEVEL_MASS = num("60,825,295,411,690,900");
  const RENAME_MAX_1 = num("509,833,289.850");
  const RENAME_MAX_39 = num("19,883,438,569.946");

  const GOLDEN_APPLE_TDF = num("1855679.54");
  const SPLASH_WIND_TDF = num("425,963,661,711,571,335,518,355,456");

  const LIMIT_ARRAY = num("4,294,967,296");
  const LIMIT_USERNAME = num("12,680,220,578,500,976,539,002,674");
  const LIMIT_UUID = num("5,316,911,983,139,663,491,615,228,241,121,378,304");

  const WORMHOLE = {
    "block": num("476,091,786,038,484,426,261,517,829.49242"),
    "painting": num("1,346,755,290,243,046,355,378,776,809.73450"),
    "painting-hyper": num("1,354,636,802,256,071,985,674,902,236.93871"),
    "xp": num("112,103,694,214,884,064,066,643,692.97155"),
    "food": num("238,046,976,625,485,489,647,004,180.21366"),
    "parrot": num("126,680,540,940,122,738,688,701,436.85480"),
    "steve": num("352,874,150,979,103,520,312,242,482.35770"),
    "armour": {
      "helmet": num("297,556,195,923,879,049,354,688,881.23099"),
      "chestplate": num("320,478,539,885,114,652,005,004,270.11072"),
      "leggings": num("216,626,081,541,722,508,348,141,378.12205"),
      "boots": num("241,773,667,000,737,040,848,927,977.46580")
    }
  };

  const ARMOUR_WORMHOLE_VALS = Object.values(WORMHOLE.armour);
  const ARMOUR_WORMHOLE_MAX = Dec.max(...ARMOUR_WORMHOLE_VALS);
  const ARMOUR_WORMHOLE_SUM = ARMOUR_WORMHOLE_VALS.reduce((a, b) => a.add(b), Dec.ZERO);

  const ARMOUR_REAGENTS = {
    enchantmentsTableSum: MAX_LEVEL.mul(16).add(MAX_LEVEL.mul(16)).add(MAX_LEVEL.mul(12)).add(MAX_LEVEL.mul(16)),
    enchantmentsAnvilSum: num("173,342,782,824.795").add("193,736,051,009.204").add("168,244,466,814.692").add("176,401,774,367.785"),
    lapisSum: LAPIS.mul(19).add(LAPIS.mul(19)).add(LAPIS.mul(17)).add(LAPIS.mul(19)),
    booksSum: BOOK.mul(4).add(BOOK.mul(2)).add(BOOK.mul(4)).add(BOOK.mul(2)),
    dupes: { helmet: 19, chestplate: 19, leggings: 17, boots: 19 }
  };

  const TRIDENT_REAGENTS = {
    enchantmentsTable: MAX_LEVEL.mul(13).add("6,442,450,896"),
    enchantmentsAnvil: num("152,439,683,041.212"),
    lapis: num(16),
    books: num(1),
    dupes: 15
  };

  function calculateDetailed(rules) {
    if (rules["endpoem"] === 1) {
      return { kind: "boundless", rawResult: "boundless", triggers: ["endpoem"] };
    }

    const infinityChecks = [
      ["cows", 1],
      ["water", 4],
      ["lava", 4],
      ["dye", 2],
      ["max-entities", 2],
      ["max-players", 3],
      ["count-enderchests", 3],
      ["potions", 3],
      ["eating", 3]
    ];
    const activeInfinity = infinityChecks
      .filter(([key, threshold]) => rules[key] >= threshold)
      .map(([key]) => key);

    if (activeInfinity.length > 0) {
      return { kind: "infinity", rawResult: "infinity", triggers: activeInfinity };
    }

    let inv_mass = num(0);
    let total_mass = num(0);

    const xp_mass = rules["xp"] ? 1 : 0;
    const rename = rules["anvil-rename"] ? RENAME_MAX_1.mul(xp_mass) : num(0);
    const rename_39 = rules["anvil-rename"] ? RENAME_MAX_39.mul(xp_mass) : num(0);

    let item_wormhole = num(0);
    switch (rules["wormhole-size"]) {
      case 0: item_wormhole = WORMHOLE["block"]; break;
      case 1: item_wormhole = WORMHOLE["painting"]; break;
      case 2: item_wormhole = WORMHOLE["painting-hyper"]; break;
    }

    let held_items = num(0);
    let held_stacks = num(0);
    let main_wormhole = 0;
    let llama = LLAMA.add(rename).add(NAME_TAG).add(BLUE_CARPET).add(CHEST);

    if (rules["count-main"]) {
      switch (rules["wormhole-main"]) {
        case 0:
          held_stacks = held_stacks.add(27);
          break;
        case 1:
        case 2:
          inv_mass = inv_mass.add(item_wormhole);
          main_wormhole = 1;
          llama = llama.add(item_wormhole);
          break;
        case 3:
          inv_mass = inv_mass.add(item_wormhole.mul(27));
          llama = llama.add(item_wormhole.mul(15));
          break;
      }
    }

    if (rules["count-hotbar"]) {
      switch (rules["wormhole-separate-hotbar"]) {
        case 0:
          held_stacks = held_stacks.add(8);
          break;
        case 1:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(item_wormhole);
            main_wormhole = 1;
          }
          break;
        case 2:
          inv_mass = inv_mass.add(item_wormhole);
          break;
        case 3:
          inv_mass = inv_mass.add(item_wormhole.mul(8));
          break;
      }
    }

    if (rules["count-hand"]) {
      switch (rules["wormhole-separate-hand"]) {
        case 0: held_stacks = held_stacks.add(1); break;
        case 1: held_items = held_items.add(1); break;
        case 2:
          held_items = held_items.add(1);
          inv_mass = inv_mass.add(item_wormhole);
          break;
        case 3:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(item_wormhole);
            main_wormhole = 1;
          }
          break;
        case 4:
          inv_mass = inv_mass.add(item_wormhole);
          break;
      }
    }

    if (rules["count-offhand"]) {
      switch (rules["wormhole-separate-offhand"]) {
        case 0: held_stacks = held_stacks.add(1); break;
        case 1: held_items = held_items.add(1); break;
        case 2:
          held_items = held_items.add(1);
          inv_mass = inv_mass.add(item_wormhole);
          break;
        case 3:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(item_wormhole);
            main_wormhole = 1;
          }
          break;
        case 4:
          inv_mass = inv_mass.add(item_wormhole);
          break;
      }
    }

    if (rules["count-crafting"]) {
      switch (rules["wormhole-separate-crafting"]) {
        case 0: held_stacks = held_stacks.add(4); break;
        case 1:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(item_wormhole);
            main_wormhole = 1;
          }
          break;
        case 2: inv_mass = inv_mass.add(item_wormhole); break;
        case 3: inv_mass = inv_mass.add(item_wormhole.mul(4)); break;
      }
    }

    if (rules["count-cursor"]) {
      switch (rules["wormhole-separate-cursor"]) {
        case 0: held_stacks = held_stacks.add(1); break;
        case 1:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(item_wormhole);
            main_wormhole = 1;
          }
          break;
        case 2: inv_mass = inv_mass.add(item_wormhole); break;
      }
    }

    let liquid_volume = num(0);
    switch (rules["top"] + rules["bottom"]) {
      case 0: liquid_volume = VOLUME_LIQUID_MAX["default - default"]; break;
      case 1: liquid_volume = rules["top"] ? VOLUME_LIQUID_MAX["max - default"] : VOLUME_LIQUID_MAX["default - min"]; break;
      case 2: liquid_volume = VOLUME_LIQUID_MAX["max - min"]; break;
    }

    let water = num(0);
    switch (rules["water"]) {
      case 1: water = num("0.875").mul(DENSITY_WATER); break;
      case 2: water = DENSITY_WATER.mul(1); break;
      case 3: water = liquid_volume.mul(DENSITY_WATER); break;
    }
    const water_bottle = water.div(3);

    let splash_wind = num(0);
    if (rules["count-potions"]) {
      switch (rules["wormhole-separate-potions"]) {
        case 0: {
          const potion_wind = (rules["count-windcharge"] ? WIND_CHARGE.mul(3) : num(0)).add(water_bottle);
          splash_wind = (rules["count-gunpowder"] ? GUNPOWDER : num(0)).add(potion_wind);
          switch (rules["potions"]) {
            case 0: inv_mass = inv_mass.add(potion_wind); break;
            case 1: inv_mass = inv_mass.add(SPLASH_WIND_TDF); break;
            case 2: inv_mass = inv_mass.add(num("0.1").mul(splash_wind).mul(180 * 20)); break;
          }
          break;
        }
        case 1:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(WORMHOLE["steve"]);
            main_wormhole = 1;
          }
          break;
        case 2:
          inv_mass = inv_mass.add(WORMHOLE["steve"]);
          break;
      }
    }

    if (rules["count-arrows"] || rules["count-tridents"] || rules["count-beestingers"]) {
      let arrow = num(0);
      if (rules["count-arrows"]) {
        arrow = ARROW.add(rename).add(splash_wind.div(8));
      }

      let trident = num(0);
      if (rules["count-tridents"]) {
        trident = TRIDENT.add(rename_39);
        if (rules["enchanting-xp"]) trident = trident.add(TRIDENT_REAGENTS.enchantmentsTable.mul(xp_mass));
        if (rules["enchanting-lapis"]) trident = trident.add(TRIDENT_REAGENTS.lapis);
        if (rules["anvil-enchant-xp"]) trident = trident.add(TRIDENT_REAGENTS.enchantmentsAnvil.mul(xp_mass));
        if (rules["anvil-book"]) trident = trident.add(TRIDENT_REAGENTS.books);
      }

      const stinger = rules["count-beestingers"] ? BEESTINGER : num(0);
      switch (rules["wormhole-separate-arrows"]) {
        case 0:
          inv_mass = inv_mass.add(Dec.max(trident, arrow, stinger).mul(58));
          break;
        case 1:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(WORMHOLE["steve"]);
            main_wormhole = 1;
          }
          break;
        case 2:
          inv_mass = inv_mass.add(WORMHOLE["steve"]);
          break;
      }
    }

    let netherite = GOLD_INGOT;
    let elytra_swap = num(0);
    if (rules["count-armour"]) {
      switch (rules["wormhole-separate-armour"]) {
        case 0: {
          switch (rules["netherite"]) {
            case 2: netherite = GOLD_INGOT.mul(4); break;
            case 3: netherite = NETHERITE_INGOT; break;
          }
          const helmet = Dec.max(GOLD_INGOT.mul(5), DIAMOND.mul(5).add(netherite));
          const chestplate = Dec.max(GOLD_INGOT.mul(8), DIAMOND.mul(8).add(netherite));
          const leggings = Dec.max(GOLD_INGOT.mul(7), DIAMOND.mul(7).add(netherite));
          const boots = Dec.max(GOLD_INGOT.mul(4), DIAMOND.mul(4).add(netherite));

          let armour = helmet.add(chestplate).add(leggings).add(boots).add(rename_39.mul(4));
          if (rules["enchanting-xp"]) armour = armour.add(ARMOUR_REAGENTS.enchantmentsTableSum.mul(xp_mass));
          if (rules["enchanting-lapis"]) armour = armour.add(ARMOUR_REAGENTS.lapisSum);
          if (rules["anvil-enchant-xp"]) armour = armour.add(ARMOUR_REAGENTS.enchantmentsAnvilSum.mul(xp_mass));
          if (rules["anvil-book"]) armour = armour.add(ARMOUR_REAGENTS.booksSum);

          switch (rules["armour-trim"]) {
            case 1: armour = armour.add(netherite.mul(4)); break;
            case 2: armour = armour.add(netherite.add(BOLT_ARMOUR_TRIM_TEMPLATE).mul(4)); break;
          }

          if (rules["anvil-dupeitem"]) {
            armour = armour
              .add(helmet.mul(ARMOUR_REAGENTS.dupes.helmet))
              .add(chestplate.mul(ARMOUR_REAGENTS.dupes.chestplate))
              .add(leggings.mul(ARMOUR_REAGENTS.dupes.leggings))
              .add(boots.mul(ARMOUR_REAGENTS.dupes.boots));
          }

          inv_mass = inv_mass.add(armour);
          elytra_swap = ELYTRA.sub(chestplate);
          break;
        }
        case 1:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(ARMOUR_WORMHOLE_MAX);
            main_wormhole = 1;
          }
          break;
        case 2:
          inv_mass = inv_mass.add(ARMOUR_WORMHOLE_MAX);
          break;
        case 3:
          inv_mass = inv_mass.add(ARMOUR_WORMHOLE_SUM);
          break;
      }
    }

    if (rules["count-stomach"]) {
      switch (rules["wormhole-separate-stomach"]) {
        case 0:
          switch (rules["eating"]) {
            case 0: inv_mass = inv_mass.add(GOLDEN_APPLE); break;
            case 1: inv_mass = inv_mass.add(GOLDEN_APPLE_TDF); break;
            case 2: inv_mass = inv_mass.add(GOLDEN_APPLE.mul(num("300").div(num("1.6")))); break;
          }
          break;
        case 1:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(WORMHOLE["food"]);
            main_wormhole = 1;
          }
          break;
        case 2:
          inv_mass = inv_mass.add(WORMHOLE["food"]);
          break;
      }
    }

    if (rules["count-parrots"]) {
      switch (rules["wormhole-separate-parrots"]) {
        case 0: {
          const parrot = PARROT.add(rename).add(NAME_TAG);
          if (!rules["count-boatshape"]) {
            inv_mass = inv_mass.add(parrot.mul(2));
          }
          break;
        }
        case 1:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(WORMHOLE["parrot"]);
            main_wormhole = 1;
          }
          break;
        case 2:
          inv_mass = inv_mass.add(WORMHOLE["parrot"]);
          break;
        case 3:
          inv_mass = inv_mass.add(WORMHOLE["parrot"].mul(2));
          break;
      }
    }

    if (rules["count-xpbar"]) {
      switch (rules["wormhole-separate-xpbar"]) {
        case 0:
          if (xp_mass) inv_mass = inv_mass.add(MAX_LEVEL_MASS);
          break;
        case 1:
          if (main_wormhole < 1) {
            inv_mass = inv_mass.add(WORMHOLE["xp"]);
            main_wormhole = 1;
          }
          break;
        case 2:
          inv_mass = inv_mass.add(WORMHOLE["xp"]);
          break;
        case 3:
          inv_mass = inv_mass.add(WORMHOLE["xp"].mul(MAX_LEVEL));
          break;
      }
    }

    let heaviest_stack = num(0);
    if (held_items.gt(0) || held_stacks.gt(0) || !rules["wormhole-chests"]) {
      const blue_ice = water.mul(81);
      let wet_sponge = num(0);
      switch (rules["sponges"]) {
        case 1: wet_sponge = water.add(SPONGE); break;
        case 2: wet_sponge = water.mul(118).add(SPONGE); break;
      }

      let lava = num(0);
      switch (rules["lava"]) {
        case 1: lava = num("0.875").mul(DENSITY_LAVA); break;
        case 2: lava = DENSITY_LAVA.mul(1); break;
        case 3: lava = liquid_volume.mul(DENSITY_LAVA); break;
      }
      const obsidian = lava;
      let ender_chest = obsidian.mul(8).add(BLAZE_POWDER);
      if (rules["wormhole-enderchests"]) {
        ender_chest = ender_chest.add(item_wormhole);
      }

      let netherstar = num(0);
      switch (rules["netherstars"]) {
        case 1: netherstar = NETHER_STAR_NEUTRON; break;
        case 2: netherstar = NETHER_STAR_SMALLEST; break;
      }
      const beacon = netherstar.add(GLASS.mul(5)).add(obsidian.mul(3));

      const heaviest_stackable = Dec.max(
        blue_ice,
        wet_sponge,
        ender_chest,
        beacon,
        netherite.mul(9)
      );
      let heaviest_item = splash_wind.add(rename);
      heaviest_stack = heaviest_item;
      if (heaviest_stackable.mul(64).gt(splash_wind)) {
        heaviest_item = heaviest_stackable.add(rename);
        heaviest_stack = heaviest_item.mul(64);
      }

      const dye = rules["dye"] ? BLUE_DYE : num(0);
      if (rules["count-bundles"]) {
        switch (rules["wormhole-bundles"]) {
          case 0:
            heaviest_item = heaviest_stack.add(BUNDLE).add(dye);
            heaviest_stack = heaviest_item;
            break;
          case 1:
            heaviest_stack = BUNDLE.add(item_wormhole);
            break;
        }
      }

      if (rules["count-shulkers"]) {
        switch (rules["wormhole-shulkers"]) {
          case 0:
            heaviest_stack = SHULKERBOX.add(dye).add(heaviest_stack.mul(27));
            break;
          case 1:
            heaviest_stack = SHULKERBOX.add(item_wormhole);
            break;
        }
      }

      if (!rules["wormhole-enderchests"]) {
        switch (rules["count-enderchests"]) {
          case 1:
            inv_mass = inv_mass.add(ender_chest.add(rename).mul(64));
            held_items = held_items.add(26);
            break;
          case 2:
            heaviest_stack = ender_chest.add(rename).mul(64).add(heaviest_stack.mul(27));
            break;
        }
      }

      inv_mass = inv_mass.add(heaviest_stack.mul(held_stacks).add(heaviest_item.mul(held_items)));
    }

    let player_mass = inv_mass;
    switch (rules["player-weight"]) {
      case 1: player_mass = player_mass.add(STEVE_WEIGHT_CLOTHES); break;
      case 2: player_mass = player_mass.add(STEVE_WEIGHT_FLUID); break;
    }

    let player_limit = num(0);
    let entity_limit = num(0);
    switch (rules["max-players"]) {
      case 0: player_limit = LIMIT_ARRAY; break;
      case 1: player_limit = LIMIT_USERNAME; break;
      case 2: player_limit = LIMIT_UUID; break;
    }
    switch (rules["max-entities"]) {
      case 0: entity_limit = LIMIT_ARRAY; break;
      case 1: entity_limit = LIMIT_UUID; break;
    }
    if (player_limit.gt(entity_limit)) player_limit = entity_limit;

    let boat = DARK_OAK_BOAT_CHEST;
    let minecart = MINECART_CHEST;
    switch (rules["wormhole-chests"]) {
      case 0:
        boat = boat.add(heaviest_stack.mul(27));
        minecart = minecart.add(heaviest_stack.mul(27));
        break;
      case 1:
        boat = boat.add(item_wormhole);
        minecart = minecart.add(item_wormhole);
        break;
    }

    total_mass = rules["count-self"] ? player_mass : inv_mass;
    if (rules["count-boatshape"]) {
      const extraPlayers = player_limit.sub(1).mul(player_mass);
      const extraMinecarts = Dec.max(0, entity_limit.sub(player_limit).sub(2)).mul(minecart);
      total_mass = total_mass.add(boat.add(LEAD).add(extraPlayers).add(extraMinecarts));
    }

    const half = num("0.5");
    const v784sq = num("78.4").pow2();
    const attack_llama = half.mul(llama).mul(v784sq);
    const attack_fall = half.mul(player_mass).mul(v784sq);
    const attack_elytra = half.mul(player_mass.add(elytra_swap)).mul(v784sq);
    const attack_dolphin = half.mul(player_mass).mul(num(90).pow2());
    const attack_kbba = half.mul(llama.add(boat).add(player_mass.mul(2))).mul(num("72.73").pow2());
    const attack_trident = half.mul(player_mass).mul(num(632).pow2());

    const heightSpan = (rules["top"] ? 2032 : 320) - (rules["bottom"] ? -2032 : -64);
    const boatLayers = Math.floor(heightSpan / 2) + 1;
    const max_boats = num("1,904,129,819,504,876").mul(boatLayers);
    const boatGroupMass = DARK_OAK_BOAT.add(player_mass.mul(2)).add(llama);

    const attack_punch = boatGroupMass.mul(num("16.0")).mul(Dec.min(max_boats, entity_limit.idiv(3))).div(num("2.0"));
    const attack_mace = num("157,500,363").mul(attack_punch);
    const attack_pig_launcher = half.mul(boatGroupMass).mul(num("19,501,158,331,609,112").pow2());
    const attack_tnt_cannon = half.mul(player_mass).mul(num("312,024,651,837,896,920").pow2());
    const attack_wind_charge = half.mul(boatGroupMass).mul(num("624,037,069,724,317,000").pow2());

    const kgf = total_mass.mul(GRAVITY);
    const tuple = [
      kgf,
      attack_llama,
      attack_fall,
      attack_elytra,
      attack_dolphin,
      attack_kbba,
      attack_trident,
      attack_punch,
      attack_mace,
      attack_pig_launcher,
      attack_tnt_cannon,
      attack_wind_charge
    ];

    return {
      kind: "finite",
      rawResult: tuple,
      kgf,
      newtons: kgf.mul(num("9.80665")),
      lbf: kgf.mul(num("2.20462")),
      elantras: kgf.div(num(1196)),
      total_mass,
      inv_mass,
      player_mass,
      llama,
      heaviest_stack,
      attacks: [
        attack_llama,
        attack_fall,
        attack_elytra,
        attack_dolphin,
        attack_kbba,
        attack_trident,
        attack_punch,
        attack_mace,
        attack_pig_launcher,
        attack_tnt_cannon,
        attack_wind_charge
      ]
    };
  }

  function formatRawConsoleOutput(res) {
    const lines = ["Final Totals", "=========="];
    if (res.kind !== "finite") {
      lines.push(res.rawResult);
      return lines.join("\n");
    }
    const [
      kgf,
      attack_llama,
      attack_fall,
      attack_elytra,
      attack_dolphin,
      attack_kbba,
      attack_trident,
      attack_punch,
      attack_mace,
      attack_pig_launcher,
      attack_tnt_cannon,
      attack_wind_charge
    ] = res.rawResult;

    lines.push(`${kgf.toFixed(0, true)}  kgf`);
    lines.push(formatSI(kgf.mul(num("9.80665")), "N"));
    lines.push(`${kgf.mul(num("2.20462")).toSciPython(3)} lbf`);
    lines.push(`${kgf.div(num(1196)).toFixed(0, true)} 2005 Hyundai Elantras`);
    lines.push("");
    lines.push(`Kinetically Dropped Llama Attack Of Doom: ${formatSI(attack_llama, "J")}`);
    lines.push(`Kinetically Dropped Steve Attack Of Doom: ${formatSI(attack_fall, "J")}`);
    lines.push(`Kinetic Kamikaze Attack: ${formatSI(attack_elytra, "J")}`);
    lines.push(`Steve Torpedo Attack: ${formatSI(attack_dolphin, "J")}`);
    lines.push(`Kinetic Boat Bombardment Attack: ${formatSI(attack_kbba, "J")}`);
    lines.push(`Kinetic Riptide Kamikaze Attack: ${formatSI(attack_trident, "J")}`);
    lines.push(`PUNCH: ${formatSI(attack_punch, "J")}`);
    lines.push(`Max Mace Attack: ${formatSI(attack_mace, "J")}`);
    lines.push(`Maximum Pig-Launcher Attack: ${formatSI(attack_pig_launcher, "J")}`);
    lines.push(`Tnt Cannon Attack: ${formatSI(attack_tnt_cannon, "J")}`);
    lines.push(`Wind Charge Bombardment Attack: ${formatSI(attack_wind_charge, "J")}`);
    return lines.join("\n");
  }

  Object.assign(globalThis.SteveCalc, {
    calculateDetailed,
    formatRawConsoleOutput
  });
})();
