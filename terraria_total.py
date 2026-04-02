import math, decimal, itertools, functools

RULES = {
  # How do "Endless" items work?
  # 0 = Self replication / Pocket dimension / Portal,
  # 1 = Infinite mass
  'endless' : 0,

  # How much do lunar fragments weigh?
  # 0 = The Weight of their volume of their phenomena
  # 1 = The exact weight of their volume of air
  # 2 = The full mass of their respective phenomena
  # 3 = The nebula one has the mass of a galaxy
  'lunarfragments' : 0,

  # How does the portal gun's terminal velocity increase work?
  # 0 = No change to gravity
  # 1 = Quadrupling gravity
  'portalgun' : 0,

  # Does mana have mass?
  # 0 = No
  # 1 = Yes
  'manamass' : 1,

  # How much do fallen stars weigh?
  # 0 = Only the weight of their mana
  # 1 = The weight of rocks plus their mana
  # 2 = The weight of cosmic stars their size
  # 3 = The weight of condensed cosmic stars
  'fallenstars' : 1,

  # How much do platinum coins weigh?
  # 0 = The weight of their volume in platinum
  # 1 = The weight of 1 million copper coins
  'platinumcoins' : 1,

  # Do extra inventory items count towards carry weight?
  # 0 = No
  # 1 = Only the Piggybank / Safe
  # 2 = All of them
  'extrainventoryitems' : 0,

  # Do consumables add weight?
  # 0 = No
  # 1 = Only once each
  # 2 = Yes
  'potions' : 2,

  # How do music boxes transform?
  # 0 = Idk, magic?
  # 1 = They hold all needed components at all times
  'musicbox' : 0,

  # What about all these things?
  # 0 = No
  # 1 = Yes
  'permanentboosters' : 1,
  'itemsonhead' : 1,
  'armour' : 1,
  'vanityarmour' : 1,
  'accessories' : 1,
  'vanityaccessories': 1,
  'dyes' : 1,
  'loadouts': 1,
  'misctools': 1,
  'ammo' : 1,
  'coins' : 1,
  'trashslot' : 1,
  'cursorslot' : 1,
  'maininventory' : 1
}

###################################################################################################
#
# PROGRAM BELOW, DO NOT CHANGE UNLESS YOU INTEND TO REWRITE IT
#
###################################################################################################

def num(input):
  return decimal.Decimal(str(input).replace(",", ""))


PLATINUM_COIN = num('6,500.48573849')
PLATINUM_COIN_CRAFT = num('2,706,918,688.12')

FALLEN_STAR_METEORITE = num('5,250')
FALLEN_STAR_STAR_SMALL = num('924.2')
FALLEN_STAR_STAR_FULL = num('1,753,530,377,947,054,091,760,846,859,042.18')
NEBULA_FRAGMENT_FULL = num('8,767,651,889,735,270,458,804,234,295,210,911')
NEBULA_FRAGMENT_GALAXY = num('6,575,738,917,301,452,844,103,175,721,408,309,160,000,000,000,000,000')
VORTEX_FRAGMENT_FULL = num('438,382,000,000,000,000,000,000,000,000')
LUMINITE_BAR = num('1,589.89794856')

ENDLESS_QUIVER = num('815,918.4')

HALLOWED_HEADGEAR = num('33,705.8365094')
TITANIUM_HEADGEAR = num('20,668.6733')
DIAMOND_ROBE = num('25,482.3671769')
RUBY_ROBE = num('1,516.9444')
FORBIDDEN_TREADS = num('2,158.84466667')
PLATINUM_HELMET = num('141,913.230956')
PLATINUM_CHAINMAIL = num('212,869.846434')
PLATINUM_GREAVES = num('177,391.538695')
GOLD_HELMET = num('127,827.7951')
GOLD_CHAINMAIL = num('191,741.6926')
GOLD_GREAVES = num('159,784.7438')
CAPRICORN_HELMET_BASE = num('11,880')
CAPRICORN_CHESTPLATE_BASE = num('1.45')
CAPRICORN_TAIL_BASE = num('1.45')

SHIFTING_PEARLSANDS_DYE = num('8,000')
WATER_BOTTLE = num('825.4048656')

DESERT_FOSSIL = num('1,280')

BOULDER = num('8,640')
FRIENDLY_BOULDER = BOULDER
FAIRY_BELL = num('2,252')
TERRA_FART_KART = num('92,815.5')
DRILL_CONTAINMENT_UNIT = num('370,976.187996')
SLASHERS_MYSTERIOUS_SKULL_BASE = num('26,353')
RUBY_HOOK = num('2,273.31668493')
LUNAR_HOOK_FULL = num('52,620,000,000,000,000,000,000,000,000,000,000')
LUNAR_HOOK_GALAXY = num('39,465,000,000,000,000,000,000,000,000,000,000,000,000,000')

BIRD_FRIEND = num('3.2')

LIFE_CRYSTAL = num('1780.2128')
LIFE_FRUIT = num('94.9546416')
DEMON_HEART = num('109,807.5')
ARTISAN_LOAF = num('3')
AMBROSIA = num('5')
GALAXY_PEARL = num('2.4')
GUMMY_WORM = num('89,462')
MINECRAFT_UPGRADE_KIT = num('500')

PARALLEL_METABOLIZATION = num('46,3591,393.16')
PARALLEL_METABOLIZATION_STAR_FULL = num('49,688,675,562,250,057,865,194,752,704,512')
SUPER_MANA_POTION_BASE = num('114,477.4')
GOLDEN_DELIGHT = num('89,462')

MANA = num('228.8')
GRAVITY = num('5.60699096044')
LOAD_MULTIPLIER = num('12,582,912')

ACCESSORY = {
  'Terraspark Boots' : num('81,632.01'),
  'Lava Waders' : num('81,606.5'),
  'PDA' : num('71,225.059422'),
  'GPS' : num('71,208.259422'),
  'Platinum Watch' : num('71,206.759422'),
  'Gold Watch' : num('64,111.0448776'),
  'Tungsten Watch' : num('63,952.0550827'),
  'Music Box (Day Remix)' : num('60,000'),
  'Molten Skull Rose' : num('54,401.5'),
  'Silver Watch' : num('35,015.912419'),
  'Copper Watch' : num('29,822.245787'),
  'Ankh Shield' : num('27,254.72'),
  'Obsidian Shield' : num('27,250'),
  'Obsidian Water Walking Boots' : num('27,205')
}

ACCESSORY_MANA = {
   'Band of Starpower': num('0'), 
   'Mana Regeneration Band': num('0.2'),
   'Magic Cuffs': num('0.5'),
   'Celestial Cuffs': num('20.5'),
}

ACCESSORY_MUSIC_BOX = {
   'Music Box (Journeys Beginning)': num('223,200'),
   'Music Box (Title)': num('223,200'),
   'Music Box (Alt Title)': num('93,000'),
}

POTIONS = {
  'Flask of Ichor' : num('108,510.9698656'),
  'Gravitation' : num('7,325.3248656'),
  'Featherfall' : num('7,322.7248656'),
  'Spelunker (Platinum Ore)' : num('5,266.225'),
  'Ironskin (Lead Ore)' : num('3,159.8648656'),
  'Obsidian Skin' : num('2,029.5948656'),
  'Fishing' : num('1,546.8948656'),
  'Swiftness' : num('1,274.0248656'),
  'Thorns' : num('1,274.0048656'),
  'Torch God\'s Flavor' : num('1,181.0048656'),
  'Gills' : num('1,618.8948656'),
  'Sonar' : num('1,618.8948656'),
  'Inferno' : num('1,011.1048656'),
  'Calming' : num('1,008.7048656'),
  'Mining' : num('1,044.8668656'),
  'Summoning' : num('911.6048656'),
  'Love' : num('891.3048656'),
  'Archery' : num('874.7648656'),
  'Ammo Reservation' : num('874.6048656'),
  'Heartreach' : num('863.1048656'),
  'Wrath' : num('857.0048656'),
  'Endurance' : num('852.0248656'),
  'Biome Sight' : num('849.4248656'),
  'Lifeforce' : num('843.9948656'),
  'Luck' : num('838.7948656'),
  'Water Walking' : num('834.8948656'),
  'Hunter' : num('834.7248656'),
  'Warmth' : num('834.6048656'),
  'Rage' : num('829.5048656'),
  'Crate' : num('828.7948656'),
  'Flipper' : num('828.7948656'),
  'Titan' : num('1787.9048656'),
  'Regeneration' : num('828.4048656'),
  'Builder' : num('828.1248656'),
  'Dangersense' : num('827.3148656'),
  'Night Owl' : num('826.7248656'),
  'Battle (Vertebra)' : num('826.3548656'),
  'Invisibility' : num('826.2248656'),
  'Stink' : num('826.0048656'),
  'Shine' : num('954.1048656'),
  'Sake' : num('2.8')
}
MANA_REGENERATION_BASE = num('826.305')
MAGIC_POWER_BASE = num('826.205')

@functools.cache
def get_pareto(items, k):
    if k == 0: return [(0, 0)]
    combos = list(itertools.combinations(items, k))
    res = [(sum(x[0] for x in c), sum(x[1] for x in c)) for c in combos]
    res.sort(key=lambda x: (-x[0], -x[1]))
    pareto = []
    max_m = -1
    for w, m in res:
        if m > max_m:
            pareto.append((w, m))
            max_m = m
    return pareto

def total(rules = RULES):
    if rules['endless']: return math.inf

    fallen_star = 0
    match rules['fallenstars']:
        case 3: fallen_star = FALLEN_STAR_STAR_FULL
        case 2: fallen_star = FALLEN_STAR_STAR_SMALL
        case 1: fallen_star = FALLEN_STAR_METEORITE
        case _: fallen_star = MANA * 4
    mana_capacity = (fallen_star / 4) if rules['manamass'] else 0
    super_mana_potion = SUPER_MANA_POTION_BASE + fallen_star
    magic_power_potion = MAGIC_POWER_BASE + fallen_star
    mana_regeneration_potion = MANA_REGENERATION_BASE + fallen_star
    rainbow_boulder = BOULDER + 20*fallen_star
    capricorn_helmet = CAPRICORN_HELMET_BASE + 5*fallen_star
    capricorn_chestplate = CAPRICORN_CHESTPLATE_BASE + 5*fallen_star
    capricorn_tail = CAPRICORN_TAIL_BASE + 5*fallen_star
    slashers_mysterious_skull = SLASHERS_MYSTERIOUS_SKULL_BASE + 5*fallen_star

    nebula_fragment = 0
    vortex_fragment = 0
    match rules['lunarfragments']:
        case 3:
            nebula_fragment = NEBULA_FRAGMENT_GALAXY
            vortex_fragment = VORTEX_FRAGMENT_FULL
        case 2:
            nebula_fragment = NEBULA_FRAGMENT_FULL
            vortex_fragment = VORTEX_FRAGMENT_FULL
    
    nebula_helmet = nebula_fragment*10 + LUMINITE_BAR*8
    nebula_breastplate = nebula_fragment*20 + LUMINITE_BAR*16
    nebula_leggings = nebula_fragment*15 + LUMINITE_BAR*12
    vortex_helmet = vortex_fragment*10 + LUMINITE_BAR*8
    vortex_breastplate = vortex_fragment*20 + LUMINITE_BAR*16
    vortex_leggings = vortex_fragment*15 + LUMINITE_BAR*12

    desert_fossil = DESERT_FOSSIL
    match rules['platinumcoins']:
        case 0: desert_fossil += 11*PLATINUM_COIN
        case 1: desert_fossil += 11*PLATINUM_COIN_CRAFT

    dye = max(SHIFTING_PEARLSANDS_DYE, WATER_BOTTLE + 10 * nebula_fragment)

    inv = 0
    slot_count = 50*(min(1,rules['maininventory'])) + rules['cursorslot'] + rules['trashslot']
    slot_count += 39*min(4, 2*rules['extrainventoryitems'])
    if slot_count > 0:
        if rules['portalgun']:
            slot_count -= 1
            inv += 10
        main_item = max(nebula_breastplate, ENDLESS_QUIVER, desert_fossil, rainbow_boulder)
        inv += main_item * 9999 * slot_count

    if rules['ammo']:
        ammo = max(fallen_star, ENDLESS_QUIVER)
        ammo *= 4 * 9999
        inv += ammo

    if rules['coins']:
        coins = PLATINUM_COIN_CRAFT if rules['platinumcoins'] else PLATINUM_COIN
        coins *= 4 * 9999
        inv += coins

    helmets_data = [(nebula_helmet, 0), (vortex_helmet, 0), (PLATINUM_HELMET, 0), (GOLD_HELMET, 0), (HALLOWED_HEADGEAR, 100), (HALLOWED_HEADGEAR, 100),(TITANIUM_HEADGEAR, 100), (capricorn_helmet, 0)]
    shirts_data = [(nebula_breastplate, 0), (vortex_breastplate, 0), (PLATINUM_CHAINMAIL, 0), (GOLD_CHAINMAIL, 0), (DIAMOND_ROBE, 80), (RUBY_ROBE, 60), (capricorn_chestplate, 0)]
    pants_data = [(nebula_leggings, 0), (vortex_leggings, 0), (PLATINUM_GREAVES, 0), (GOLD_GREAVES, 0), (FORBIDDEN_TREADS, 40), (capricorn_tail, 0)]

    armour_count = rules['armour'] + rules['vanityarmour']
    helmets_pareto = get_pareto(tuple(helmets_data), min(armour_count, len(helmets_data)))
    shirts_pareto = get_pareto(tuple(shirts_data), min(armour_count, len(shirts_data)))
    pants_pareto = get_pareto(tuple(pants_data), min(armour_count, len(pants_data)))

    active_slots = rules['accessories'] * 7
    vanity_slots = rules['vanityaccessories'] * 7

    accessories = list(ACCESSORY.values()) + (list(ACCESSORY_MUSIC_BOX.values()) if rules['musicbox'] else [])
    
    active_data = tuple([(v, 20) for v in accessories] + [(v, 40) for v in ACCESSORY_MANA.values()])
    active_pareto = get_pareto(active_data, min(active_slots, len(active_data)))

    vanity_data = tuple([(v, 0) for v in accessories] + [(v, 0) for v in ACCESSORY_MANA.values()])
    vanity_pareto = get_pareto(vanity_data, min(vanity_slots, len(vanity_data)))

    max_loadout_weight = 0
    for hw, hm in helmets_pareto:
        for sw, sm in shirts_pareto:
            for pw, pm in pants_pareto:
                for aw, am in active_pareto:
                    for vw, vm in vanity_pareto:
                        base_w = hw + sw + pw + aw + vw
                        if rules['dyes']:
                            dye_count = 3 * min(1, rules['armour'] + rules['vanityarmour'])
                            dye_count += 7 * (rules['accessories'] + rules['vanityaccessories'])
                            base_w += dye_count * dye
                    
                        if rules['loadouts']: 
                            base_w *= 3
                    
                        mana_bonus = hm + sm + pm + am
                        if rules['manamass']:
                            mana_bonus += 20 # Clairvoyance
    
                        total_w = base_w + (min(200, mana_bonus) * mana_capacity)
                        if total_w > max_loadout_weight:
                            max_loadout_weight = total_w

    loadouts = max_loadout_weight

    misc_tools = 0
    if rules['misctools']:
        misc_tools = FRIENDLY_BOULDER + FAIRY_BELL + TERRA_FART_KART
        match rules['lunarfragments']:
            case 3: misc_tools += LUNAR_HOOK_GALAXY
            case 2: misc_tools += LUNAR_HOOK_FULL
            case _: misc_tools += RUBY_HOOK
        misc_tools += max(slashers_mysterious_skull, DRILL_CONTAINMENT_UNIT)
        if rules['dyes']: misc_tools += dye * 5

    buffs = 0
    buff_slots = 44
    if rules['manamass']:
        buff_slots -=1 #Clairvoyance
    if rules['potions']:
        if rules['potions'] > 1:
            buff_slots -= 2
            match rules['fallenstars']:
                case 3: buffs += PARALLEL_METABOLIZATION_STAR_FULL
                case _: buffs += PARALLEL_METABOLIZATION
        else:
            buff_slots -= 2
            buffs += super_mana_potion + GOLDEN_DELIGHT
        potions = POTIONS.copy()
        potions['Magic Power'] = magic_power_potion
        potions['Mana Regeneration'] = mana_regeneration_potion
        buffs += sum(sorted(potions.values(), reverse=True)[:buff_slots])
        buff_slots = 0
    if buff_slots > 0 and rules['itemsonhead']: buffs += BIRD_FRIEND * 3

    permanent_boosters = 0
    if rules['permanentboosters']:
        permanent_boosters += 16 * LIFE_CRYSTAL
        permanent_boosters += 10 * (5 * fallen_star) 
        permanent_boosters += 21 * LIFE_FRUIT
        permanent_boosters += ARTISAN_LOAF + AMBROSIA + GUMMY_WORM + GALAXY_PEARL + DEMON_HEART + MINECRAFT_UPGRADE_KIT

    gravity = GRAVITY * (4 if rules['portalgun'] else 1)
    return (inv + loadouts + misc_tools + buffs + permanent_boosters) * gravity * LOAD_MULTIPLIER


def format_notation(value, precision=3):
   if value == 0:
       return f"0.{'0' * precision}e+00"
   exponent = int(math.floor(math.log10(abs(value)) // 3 * 3))
   main = num(value) / num(10 ** exponent)
   return f"{main:.{precision}f}e{exponent:+03d}"


def format_si(value, unit="N", precision=3):
   prefixes = [
       (1e30, "Q"),  # quetta
       (1e27, "R"),  # ronna
       (1e24, "Y"),  # yotta
       (1e21, "Z"),  # zetta
       (1e18, "E"),  # exa
       (1e15, "P"),  # peta
       (1e12, "T"),  # tera
       (1e9,  "G"),  # giga
       (1e6,  "M"),  # mega
       (1e3,  "k"),  # kilo
   ]
   abs_value = abs(value)
   if abs_value >= prefixes[0][0]:
       (factor, prefix) = prefixes[0]
       scaled = num(value) / num(factor)
       return f"{format_notation(scaled, precision)} {prefix}{unit}"
   for (factor, prefix) in prefixes[1:]:
       if abs_value >= factor:
           return f"{num(value) / num(factor):,.{precision}f} {prefix}{unit}"
   return f"{num(value):,.{precision}f} {unit}"


def units(name, lbf):
   print(name,"\n==========")
   if(lbf == math.inf): print('∞')
   else:
       print(f"{lbf:,.0f}", " lbf")
       print(format_si(lbf * num('4.44822162')))
       print(f"{format_notation(lbf / num('2.20462'))} kgf")
       print(f"{lbf / num('2636.72866'):,.0f} 2005 Hyundai Elantras")


units('Under these rules, the Terrarian can lift:', total())