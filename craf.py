import math, decimal

RULES = {
  
  ##################################
  ### SECTION 1: GENERAL RULINGS ###
  ##################################

  # Does The End poem describe Steve?
  # 0 - no
  # 1 - yes 
  'endpoem': 0,

  # Are cows infinitely massive?
  # 0 - no
  # 1 - yes
  'cows': 0,

  # What are Nether Stars?
  # 0 - condensed souls / crystal / other
  # 1 - a neutron star of the size seen in-game
  # 2 - the smallest stable stellar mass, compressed
  'netherstars': 0,

  # What is the maximum allowable number of entities?
  # 0 - array limitation
  # 1 - UUID limitation
  # 2 - limitless
  'max-entities': 1,

  # What is the maximum allowable number of players?
  # 0 - server limitation
  # 1 - username limitation
  # 2 - UUID limitation
  # 3 - limitless
  'max-players': 1,

  # How much do players weigh?
  # 0 - weightless
  # 1 - based on clothing/body measurements
  # 2 - based on fluid dynamics
  'player-weight': 2,

  # How much liquid is in source blocks?
  # 0 - nothing
  # 1 - 0.875 m3
  # 2 - 1 m3
  # 3 - the maximum amount that can flow into a pyramid
  # 4 = infinite
  'lava': 1, 
  'water': 1,

  # How many source blocks does a wet sponge hold after deleting them?
  # 0 - none
  # 1 - 1
  # 2 - 118
  'sponges': 2, 
  
  # Does xp have mass?
  # 0 - no 
  # 1 - yes
  'xp': 1,

  # Does renaming add xp to the item/mob?
  # 0 - no
  # 1 - yes
  'anvil-rename': 1,

  # Does enchanting at a table or using an anvil add the xp to the item?
  # 0 - no
  # 1 - yes
  'enchanting-xp': 1,
  'anvil-enchant-xp': 1,

  # Does enchanting at a table or using an anvil add the material components to the item?
  # 0 - no
  # 1 - yes
  'enchanting-lapis': 1,
  'anvil-book': 1,

  # Does combining two items at an anvil conserve the mass of both?
  # 0 - no
  # 1 - yes
  'anvil-dupeitem': 0,

  # How much mass is added to armour when applying a trim?
  # 0 - none 
  # 1 - just the mass of the trim material
  # 2 - both the trim and the template
  'armour-trim': 2,

  # How much does netherite weigh?
  # 0 - nothing / magic weightless metal
  # 1 - same as gold (lossy crafting)
  # 2 - same as 4 gold (scrap unweighable)
  # 3 - platinum-gold
  'netherite': 3,
  
  # How many potions/food items can Steve be digesting at a time?
  # 0 - 1
  # 1 - max according to the TDF
  # 2 - as many as he can eat in a timer
  # 3 - limitless
  'eating': 1, 
  'potions': 1,

  # If repeatedly dyed, how many times does the dye add mass to an item?
  # 0 - not at all
  # 1 - once
  # 2 - limitlessly
  'dye': 1,

  # What are the height limits of the vanilla overworld?
  # 0 - current version default limits
  # 1 - max custom height
  'bottom': 1,
  'top': 1,


  #################################
  ### SECTION 2: WORMHOLE STUFF ###
  #################################

  # How large are wormholes that can fit standard items?
  # 0 - block sized
  # 1 - painting sized
  # 2 - painting sized (but using hyper paintings)
  'wormhole-size': 2, 

  # Do the following containers have wormholes?
  # 0 - no
  # 1 - yes
  'wormhole-bundles': 0,
  'wormhole-chests': 1,
  'wormhole-enderchests': 1,
  'wormhole-shulkers': 1, 

  # Do the following inventory slots have wormholes?
  # 0 - outside of the the pocket universe
  # 1 - shares a wormhole with other slots
  # 2 - singular separate wormhole
  'wormhole-separate-arrows': 0, 
  'wormhole-separate-cursor': 1,  
  'wormhole-separate-potions': 0,
  'wormhole-separate-stomach': 2,
  
  # Do the following inventory slots have wormholes?
  # 0 - outside of the the pocket universe
  # 1 - shares a wormhole with other slots
  # 2 - singular separate wormhole
  # 3 - every slot of this type contains a wormhole
  'wormhole-main': 1,
  'wormhole-separate-armour': 0,
  'wormhole-separate-crafting': 2, 
  'wormhole-separate-hotbar': 2, 
  'wormhole-separate-parrots': 0, 
  'wormhole-separate-xpbar': 2, 

  # Do the following inventory slots have wormholes?
  # 0 - outside of the the pocket universe
  # 1 - a single item is outside the pocket universe, the rest of the stack shares a wormhole with other slots
  # 2 - a single item is outside the pocket universe, the rest of the stack has a separate wormhole    
  # 3 - everything is inside a single shared wormhole 
  # 4 - everything is inside a single separate wormhole
  'wormhole-separate-hand': 1, 
  'wormhole-separate-offhand': 1,


  ####################################
  ### SECTION 3: WHAT EVEN COUNTS? ###
  ####################################

  # Do the following things add any mass at all? (including via wormholes)
  # 0 - no
  # 1 - yes
  'count-armour': 1,
  'count-arrows': 1,
  'count-beestingers': 1, 
  'count-boatshape': 0,
  'count-bundles': 1,
  'count-crafting': 1,
  'count-cursor': 1,
  'count-gunpowder': 1, 
  'count-hand': 1, 
  'count-hotbar': 1,
  'count-main': 1,
  'count-offhand': 1,
  'count-parrots': 1,
  'count-potions': 1,
  'count-self': 0, #does Steve count as lifting himself?
  'count-shulkers': 1,
  'count-stomach': 1,
  'count-tridents': 1,
  'count-windcharge': 1,
  'count-xpbar': 1,

  # To what degree do ender chests add mass?
  # 0 - not at all
  # 1 - a single time (shared inventory counted once if no wormhole)
  # 2 - multiple instances count separately (not inside itself or shulkers)
  # 3 - counts inside itself and shulkers
  'count-enderchests': 0,
}



###################################################################################################
#
# MASS VALUES, DO NOT ALTER UNLESS YOU INTEND TO CHANGE THE MASSES OF ITEMS
#
###################################################################################################

decimal.getcontext().prec = 100
def num(input):
    return decimal.Decimal(str(input).replace(",", ""))

# NOTE - these are the stable values for the rulings set by the series. 
# If the rulings have been significantly changed, run breeze_rod_iteration_final.m with desired values
# and replace these with the new outputs 
WIND_CHARGE = num('43,101,533,964,574,783,145,246,720')
GUNPOWDER = num('1,133,622,939,626,517,160,787,968')

ARROW = num('1.88')
BLAZE_POWDER = num('15.63')
BLUE_CARPET = num('1,177.78')
BLUE_DYE = num('311.11')
BOLT_ARMOUR_TRIM_TEMPLATE = num('11,830.35')
BOOK = num('135,456.09')
BUNDLE = num('135,440.08')
CHEST = num('1,430.00')
DIAMOND = num('388.89')
ELYTRA = num('34.19852')
GLASS = num('1,600')
GOLDEN_APPLE = num('154,638.81')
GOLD_INGOT = num('2,146.67')
LAPIS = num('311.11')
LEAD = num('31.91')
NAME_TAG = num('22.36')
NETHERITE_INGOT = num('94,426.67')
NETHER_STAR_NEUTRON = num('105,000,000,000,000,000')
NETHER_STAR_SMALLEST = num('150,000,000,000,000,000,000,000,000,000')
SHULKERBOX = num('1,900.25')
SPONGE = num('200')  
TRIDENT = num('2,138.24')

BEESTINGER = num('0.00484')
DARK_OAK_BOAT = num('1,191.67')
DARK_OAK_BOAT_CHEST = DARK_OAK_BOAT + CHEST
LLAMA = num('230')
MINECART_CHEST = num('5,802.22')
PARROT = num('1')
STEVE_WEIGHT_CLOTHES = num('412.95') 
STEVE_WEIGHT_FLUID = num('15,678.21')

DENSITY_LAVA = num('2,562.5')
DENSITY_WATER = num('1,025')
VOLUME_LIQUID_MAX = {
    'default - default': num('1,836,566,308.12'),
    'default - min': num('425,619,336,312.58'),
    'max - default': num('301,271,066,333.77'),
    'max - min': num('2,192,795,385,255.13') ,
}

GRAVITY = num('3.2623798107')   
MAX_LEVEL = num('238,609,312')
MAX_LEVEL_MASS = num('60,825,295,411,690,900')
RENAME_MAX_1 = num('509,833,289.850')
RENAME_MAX_39 = num('19,883,438,569.946')

GOLDEN_APPLE_TDF = num('1855679.54')
SPLASH_WIND_TDF = num('425,963,661,711,571,335,518,355,456')

LIMIT_ARRAY = num('4,294,967,296')
LIMIT_USERNAME = num('12,680,220,578,500,976,539,002,674')
LIMIT_UUID = num('5,316,911,983,139,663,491,615,228,241,121,378,304')

WORMHOLE = {
    'block': num('476,091,786,038,484,426,261,517,829.49242'),
    'painting': num('1,346,755,290,243,046,355,378,776,809.73450'),
    'painting-hyper': num('1,354,636,802,256,071,985,674,902,236.93871'),
    'xp': num('112,103,694,214,884,064,066,643,692.97155'),
    'food': num('238,046,976,625,485,489,647,004,180.21366'),
    'parrot': num('126,680,540,940,122,738,688,701,436.85480'),
    'steve': num('352,874,150,979,103,520,312,242,482.35770'), # Arrows/Tridents/Potions wormhole needs to be wide enough to fit Steve's body from any angle, since they can hit him from anywhere
    'armour': {
        'helmet': num('297,556,195,923,879,049,354,688,881.23099'),
        'chestplate': num('320,478,539,885,114,652,005,004,270.11072'),
        'leggings': num('216,626,081,541,722,508,348,141,378.12205'),
        'boots': num('241,773,667,000,737,040,848,927,977.46580'),
    }
}

ARMOUR_REAGENTS = {
    'enchantments-table': {
        'helmet': 16 * MAX_LEVEL,
        'chestplate': 16 * MAX_LEVEL,
        'leggings': 12 * MAX_LEVEL,
        'boots': 16 * MAX_LEVEL,
    },
    'enchantments-anvil': {
        'helmet': num('173,342,782,824.795'), 
        'chestplate': num('193,736,051,009.204'),
        'leggings': num('168,244,466,814.692'),
        'boots': num('176,401,774,367.785'),
    },
    'lapis': {
        'helmet': 19 * LAPIS,
        'chestplate': 19 * LAPIS,
        'leggings': 17 * LAPIS,
        'boots': 19 * LAPIS,
    },
    'books': {
        'helmet': 4 * BOOK,
        'chestplate': 2 * BOOK,
        'leggings': 4 * BOOK,
        'boots': 2 * BOOK,
    }, 
    'dupes': {
        'helmet': 19,
        'chestplate': 19,
        'leggings': 17,
        'boots': 19,
    },
}    

TRIDENT_REAGENTS = {
    'enchantments-table': 13 * MAX_LEVEL + num('6,442,450,896'),
    'enchantments-anvil': num('152,439,683,041.212'),
    'lapis': 16,
    'books': 1,
    'dupes': 15,
}



###################################################################################################
#
# PROGRAM BELOW, DO NOT ALTER UNLESS YOU INTEND TO REWRITE IT
#
###################################################################################################

def total(rules):
    if rules['endpoem'] == 1:
        return 'boundless'
    
    infinity = [
        [rules['cows'],1],
        [rules['water'],4],
        [rules['lava'],4],
        [rules['dye'],2],
        [rules['max-entities'],2],
        [rules['max-players'],3],
        [rules['count-enderchests'],3],
        [rules['potions'],3],
        [rules['eating'],3],
    ]
    for i in infinity:
        if i[0] >= i[1]: return 'infinity'
    
    inv_mass = num(0)
    total_mass = num(0)

    xp_mass = 1 if rules['xp'] else 0
    rename = (xp_mass * RENAME_MAX_1) if rules['anvil-rename'] else 0
    rename_39 = (xp_mass * RENAME_MAX_39) if rules['anvil-rename'] else 0

    item_wormhole = num(0)
    match(rules['wormhole-size']):
        case 0: item_wormhole = WORMHOLE['block']
        case 1: item_wormhole = WORMHOLE['painting']
        case 2: item_wormhole = WORMHOLE['painting-hyper']    

    held_items = num(0)
    held_stacks = num(0)
    main_wormhole = num(0)
    llama = LLAMA + rename + NAME_TAG + BLUE_CARPET + CHEST
    if rules['count-main']:
        match(rules['wormhole-main']):
            case 0: held_stacks += 27
            case 1|2: 
                inv_mass += item_wormhole 
                main_wormhole = 1
                llama += item_wormhole
            case 3: 
                inv_mass += item_wormhole * 27
                llama += item_wormhole * 15

    if rules['count-hotbar']: 
        match(rules['wormhole-separate-hotbar']):
            case 0: held_stacks += 8
            case 1: 
                if main_wormhole < 1:
                    inv_mass += item_wormhole 
                    main_wormhole = 1
            case 2: inv_mass += item_wormhole
            case 3: inv_mass += item_wormhole * 8

    if rules['count-hand']:
        match(rules['wormhole-separate-hand']):
            case 0: held_stacks += 1
            case 1: held_items += 1
            case 2: 
                held_items +=1
                inv_mass += item_wormhole
            case 3: 
                if main_wormhole < 1:
                    inv_mass += item_wormhole 
                    main_wormhole = 1    
            case 4: inv_mass += item_wormhole

    if rules['count-offhand']:
        match(rules['wormhole-separate-offhand']):
            case 0: held_stacks += 1
            case 1: held_items += 1
            case 2: 
                held_items +=1
                inv_mass += item_wormhole
            case 3: 
                if main_wormhole < 1:
                    inv_mass += item_wormhole 
                    main_wormhole = 1    
            case 4: inv_mass += item_wormhole    

    if rules['count-crafting']:
        match(rules['wormhole-separate-crafting']):
            case 0: held_stacks += 4
            case 1: 
                if main_wormhole < 1:
                    inv_mass += item_wormhole 
                    main_wormhole = 1    
            case 2: inv_mass += item_wormhole
            case 3: inv_mass += item_wormhole * 4

    if rules['count-cursor']:
        match(rules['wormhole-separate-cursor']):
            case 0: held_stacks += 1
            case 1: 
                if main_wormhole < 1:
                    inv_mass += item_wormhole 
                    main_wormhole = 1    
            case 2: inv_mass += item_wormhole

    liquid_volume = num(0)
    match(rules['top'] + rules['bottom']):
        case 0: liquid_volume = VOLUME_LIQUID_MAX['default - default']
        case 1: liquid_volume = VOLUME_LIQUID_MAX['max - default'] if rules['top'] else VOLUME_LIQUID_MAX['default - min']
        case 2: liquid_volume = VOLUME_LIQUID_MAX['max - min'] 

    water = num(0)
    match(rules['water']):
        case 1: water = num(0.875) * DENSITY_WATER
        case 2: water = 1 * DENSITY_WATER
        case 3: water = liquid_volume * DENSITY_WATER
    water_bottle = water / 3
    
    splash_wind = num(0)
    if rules['count-potions']:
        match(rules['wormhole-separate-potions']):
            case 0:
                potion_wind = (WIND_CHARGE * 3 if rules['count-windcharge'] else 0) + water_bottle
                splash_wind = (GUNPOWDER if rules['count-gunpowder'] else 0) + potion_wind
                match(rules['potions']):
                    case 0: inv_mass += potion_wind #due to splashing, regular potions are better if you only get 1
                    case 1: inv_mass += SPLASH_WIND_TDF
                    case 2: inv_mass += num('0.1') * splash_wind * (180 * 20) 
            case 1: 
                if main_wormhole < 1:
                    inv_mass += WORMHOLE['steve']
                    main_wormhole = 1    
            case 2: inv_mass += WORMHOLE['steve']

    if rules['count-arrows'] or rules['count-tridents'] or rules['count-beestingers']:
        arrow = num(0)
        if rules['count-arrows']: arrow = ARROW + rename + (splash_wind / 8) # dragon breath neutrally buoyant in air, so splash/lingering have same effective weight
        
        trident = num(0)
        if rules['count-tridents']: 
            trident = TRIDENT + rename_39
            trident += (xp_mass * TRIDENT_REAGENTS['enchantments-table']) if rules['enchanting-xp'] else 0
            trident += TRIDENT_REAGENTS['lapis'] if rules['enchanting-lapis'] else 0
            trident += (xp_mass * TRIDENT_REAGENTS['enchantments-anvil']) if rules['anvil-enchant-xp'] else 0
            trident += TRIDENT_REAGENTS['books'] if rules['anvil-book'] else 0

        stinger = BEESTINGER if rules['count-beestingers'] else 0
        match(rules['wormhole-separate-arrows']):
            case 0: inv_mass += 58 * max(trident, arrow, stinger)
            case 1:
                if main_wormhole < 1:
                    inv_mass += WORMHOLE['steve']
                    main_wormhole = 1   
            case 2: inv_mass += WORMHOLE['steve']

    netherite = GOLD_INGOT #if netherite is ruled to be too light, gold will sub in as the heaviest metal
    elytra_swap = num(0)
    if rules['count-armour']:
        match(rules['wormhole-separate-armour']):
            case 0:
                match(rules['netherite']):
                    case 2: netherite = GOLD_INGOT*4
                    case 3: netherite = NETHERITE_INGOT
                helmet = max(GOLD_INGOT * 5, DIAMOND * 5 + netherite)
                chestplate = max(GOLD_INGOT * 8, DIAMOND * 8 + netherite)
                leggings = max(GOLD_INGOT * 7, DIAMOND * 7 + netherite)
                boots = max(GOLD_INGOT * 4, DIAMOND * 4 + netherite)
                
                armour = helmet + chestplate + leggings + boots + (4 * rename_39)
                armour += (xp_mass * sum(ARMOUR_REAGENTS['enchantments-table'].values())) if rules['enchanting-xp'] else 0
                armour += sum(ARMOUR_REAGENTS['lapis'].values()) if rules['enchanting-lapis'] else 0
                armour += (xp_mass * sum(ARMOUR_REAGENTS['enchantments-anvil'].values())) if rules['anvil-enchant-xp'] else 0
                armour += sum(ARMOUR_REAGENTS['books'].values()) if rules['anvil-book'] else 0

                match(rules['armour-trim']):
                    case 1: armour += 4 * netherite
                    case 2: armour += 4 * (netherite + BOLT_ARMOUR_TRIM_TEMPLATE)

                if rules['anvil-dupeitem']:
                    armour += ARMOUR_REAGENTS['dupes']['helmet'] * helmet
                    armour += ARMOUR_REAGENTS['dupes']['chestplate'] * chestplate
                    armour += ARMOUR_REAGENTS['dupes']['leggings'] * leggings
                    armour += ARMOUR_REAGENTS['dupes']['boots'] * boots
                
                inv_mass += armour
                elytra_swap = ELYTRA - chestplate
            case 1: 
                if main_wormhole < 1:
                    inv_mass += max(WORMHOLE['armour'].values())
                    main_wormhole = 1    
            case 2: inv_mass += max(WORMHOLE['armour'].values())
            case 3: inv_mass += sum(WORMHOLE['armour'].values())

    if rules['count-stomach']:
        match(rules['wormhole-separate-stomach']):
            case 0:
                match(rules['eating']):
                    case 0: inv_mass += GOLDEN_APPLE
                    case 1: inv_mass += GOLDEN_APPLE_TDF
                    case 2: inv_mass += GOLDEN_APPLE * (num('300') / num('1.6'))
            case 1: 
                if main_wormhole < 1:
                    inv_mass += WORMHOLE['food']
                    main_wormhole = 1
            case 2: inv_mass += WORMHOLE['food'] 

    if rules['count-parrots']:
        match(rules['wormhole-separate-parrots']):
            case 0: 
                parrot = PARROT + rename + NAME_TAG
                inv_mass += (2 * parrot) if not rules['count-boatshape'] else 0 # parrots cannot fit on the boat shape
            case 1:
                if main_wormhole < 1:
                    inv_mass += WORMHOLE['parrot']
                    main_wormhole = 1
            case 2: inv_mass += WORMHOLE['parrot']
            case 3: inv_mass += 2 * WORMHOLE['parrot']

    if rules['count-xpbar']:
        match(rules['wormhole-separate-xpbar']):
            case 0: inv_mass += MAX_LEVEL_MASS if xp_mass else 0
            case 1:
                if main_wormhole < 1:
                    inv_mass += WORMHOLE['xp']
                    main_wormhole = 1
            case 2: inv_mass += WORMHOLE['xp']
            case 3: inv_mass += WORMHOLE['xp'] * MAX_LEVEL


    heaviest_stack = num(0)
    if held_items > 0 or held_stacks > 0 or not rules['wormhole-chests']:
        blue_ice = 81 * water
        wet_sponge = num(0)
        match(rules['sponges']):
            case 1: wet_sponge = water + SPONGE
            case 2: wet_sponge = 118 * water + SPONGE

        lava = num(0)
        match(rules['lava']):
            case 1: lava = num(0.875) * DENSITY_LAVA
            case 2: lava = 1 * DENSITY_LAVA
            case 3: lava = liquid_volume * DENSITY_LAVA
        obsidian = lava
        ender_chest = (obsidian * 8) + BLAZE_POWDER #ender pearl mass unknown
        ender_chest += item_wormhole if rules['wormhole-enderchests'] else 0

        netherstar = num(0)
        match(rules['netherstars']):
            case 1: netherstar = NETHER_STAR_NEUTRON
            case 2: netherstar = NETHER_STAR_SMALLEST
        beacon = netherstar + (5 * GLASS) + (3 * obsidian)

        heaviest_stackable = max(
            blue_ice,
            wet_sponge,
            ender_chest,
            beacon,
            netherite * 9,
        )
        heaviest_item = splash_wind + rename
        heaviest_stack = heaviest_item
        if(64 * heaviest_stackable > splash_wind):
            heaviest_item = heaviest_stackable + rename
            heaviest_stack = 64 * heaviest_item
        
        dye = BLUE_DYE if rules['dye'] else 0
        if rules['count-bundles']:
            match rules['wormhole-bundles']:
                case 0: 
                    heaviest_item = heaviest_stack + BUNDLE + dye
                    heaviest_stack = heaviest_item
                case 1: heaviest_stack = BUNDLE + item_wormhole

        if rules['count-shulkers']: 
            match rules['wormhole-shulkers']:
                case 0: heaviest_stack = SHULKERBOX + dye + (27 * heaviest_stack)
                case 1: heaviest_stack = SHULKERBOX + item_wormhole

        if not rules['wormhole-enderchests']:            
            match(rules['count-enderchests']):
                case 1: 
                    inv_mass += 64 * (ender_chest + rename)
                    held_items += 26
                case 2: 
                    heaviest_stack = (64 * (ender_chest + rename)) + (27 * heaviest_stack)

        inv_mass += (heaviest_stack * held_stacks) + (heaviest_item * held_items)

    player_mass = inv_mass
    match(rules['player-weight']):
        case 1: player_mass += STEVE_WEIGHT_CLOTHES
        case 2: player_mass += STEVE_WEIGHT_FLUID
    
    player_limit = num(0)
    entity_limit = num(0)
    match(rules['max-players']):
        case 0: player_limit = LIMIT_ARRAY
        case 1: player_limit = LIMIT_USERNAME
        case 2: player_limit = LIMIT_UUID
    match(rules['max-entities']):
        case 0: entity_limit = LIMIT_ARRAY
        case 1: entity_limit = LIMIT_UUID
    if player_limit > entity_limit: player_limit = entity_limit
    
    boat, minecart = DARK_OAK_BOAT_CHEST, MINECART_CHEST
    match(rules['wormhole-chests']):
        case 0:
            boat += 27 * heaviest_stack
            minecart += 27 * heaviest_stack
        case 1:
            boat += item_wormhole
            minecart += item_wormhole

    total_mass = player_mass if rules['count-self'] else inv_mass
    if rules['count-boatshape']:
        total_mass += boat + LEAD + ((player_limit - 1) * player_mass) + (max(0, entity_limit - player_limit - 2) * minecart)


    attack_llama = num(0.5) * llama * (num(78.4) ** 2)
    attack_fall = num(0.5) * player_mass * (num(78.4) ** 2)
    attack_elytra = num(0.5) * (player_mass + elytra_swap) * (num(78.4) ** 2)
    attack_dolphin = num(0.5) * player_mass * (num(90) ** 2)
    attack_kbba = num(0.5) * (llama + boat + (2 * player_mass)) * (num(72.73) ** 2)
    attack_trident = num(0.5) * player_mass * (num(632) ** 2)
    
    max_boats = num('1,904,129,819,504,876') * (((2032 if rules['top'] else 320) - (-2032 if rules['bottom'] else -64)) // 2 + 1)
    attack_punch = ((DARK_OAK_BOAT + 2 * player_mass + llama) * num(16.0) * min(max_boats, entity_limit // 3)) / num(2.0)
    attack_mace = num('157,500,363') * attack_punch
    attack_pig_launcher = num(0.5) * (DARK_OAK_BOAT + 2 * player_mass + llama) * (num('19,501,158,331,609,112') ** 2)
    attack_tnt_cannon = num(0.5) * player_mass * (num('312,024,651,837,896,920') ** 2)
    attack_wind_charge = num(0.5) * (DARK_OAK_BOAT + 2 * player_mass + llama) * (num('624,037,069,724,317,000') ** 2)
    
    return (total_mass * GRAVITY, 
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
            attack_wind_charge)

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

def output_totals(totals):
    print("Final Totals\n==========")
    if isinstance(totals, str):
        print(totals)
        return
    kgf, attack_llama, attack_fall, attack_elytra, attack_dolphin, attack_kbba, attack_trident, attack_punch, attack_mace, attack_pig_launcher, attack_tnt_cannon, attack_wind_charge = totals
    print(f"{kgf:,.0f}", " kgf")
    print(format_si(kgf * num(9.80665)))
    print(f"{kgf * num(2.20462):.3e} lbf")
    print(f"{kgf / num(1196):,.0f} 2005 Hyundai Elantras")
    print()
    print(f"Kinetically Dropped Llama Attack Of Doom: {format_si(attack_llama, 'J')}")
    print(f"Kinetically Dropped Steve Attack Of Doom: {format_si(attack_fall, 'J')}")
    print(f"Kinetic Kamikaze Attack: {format_si(attack_elytra, 'J')}")
    print(f"Steve Torpedo Attack: {format_si(attack_dolphin, 'J')}")
    print(f"Kinetic Boat Bombardment Attack: {format_si(attack_kbba, 'J')}")
    print(f"Kinetic Riptide Kamikaze Attack: {format_si(attack_trident, 'J')}")
    print(f"PUNCH: {format_si(attack_punch, 'J')}")
    print(f"Max Mace Attack: {format_si(attack_mace, 'J')}")
    print(f"Maximum Pig-Launcher Attack: {format_si(attack_pig_launcher, 'J')}")
    print(f"Tnt Cannon Attack: {format_si(attack_tnt_cannon, 'J')}")
    print(f"Wind Charge Bombardment Attack: {format_si(attack_wind_charge, 'J')}")

output_totals(total(RULES))