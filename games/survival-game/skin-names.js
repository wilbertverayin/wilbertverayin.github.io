/* Names per theme, in the order of the tables in data.js. The last word picks the picture in skins.js, or ":picture" names it. Black ink has no entry: it keeps data.js and names.js. */
const PICKUPS = ['mana', 'life', 'ward', 'frenzy', 'greed', 'cleanse', 'curse', 'fruit', 'cell', 'chest', 'black', 'relic', 'shop'];
const SKINS = {
  space: {
    trade: 'pilot', words: { mana: 'stardust', cells: 'fuel rods', cell: 'fuel rod', merchant: 'space trader', orbs: 'life packs' },
    pickups: `Stardust:spark, Life pack:heart, Force field:shield, Solar flare:sun, Tractor pull:magnet, Shock front:burst, Alien curse:alien, Medical bay:helmet, Fuel rod, Cargo chest:chest, Royal chest:chest, Star chest:chest, Space trader:rover`,
    spells: `Shooting star, Flare bomb:sun, Solar strike:bolt, Meteor strike:asteroid, Spiral galaxy, Ion arc:rod, Probe burst:probe, Rocket burner:engine, Comet rain:comet, Gravity wave:wave, Scout rocket, Orbiting planets:planet, Sunbeam:telescope, Static field:aura, Deep freeze:snow, Molten crater, Moon blade:moon, Force shield, Stealth mode:ghost, Power station:station, Supernova:burst`,
    passives: `Reactor power:sword, Quick cycle:clock, Reinforced hull:heart, Ion boots:boot, Wide dish:grow, Long orbit:hourglass, Targeting computer:target, Tractor beam:magnet, Weak point:skull, Star core:fuse`,
    fusions: `Clone crew, Star festival, Long comet, Solar eruption, Toxic nebula, Ion storm, Wrath of the sun
Pillar of light, Triple impact, Falling sky, Three galaxies, Galaxy engine, Overload, Ion breath
Probe swarm, Star seeds, Hyper burner, Five engines, Burning orbit, Absolute zero, Endless comets
Burning comets, Cosmic flood, Steam nebula, Full fleet, Light speed, Cutting wings, Planet parade
Twin moons, Searchlights, Live wire, Rainbow ray, Field collapse, Cold field, Repulsor
Crystal stars, Shockwave, Lava lake, Rolling craters, Endless eclipse, Berserk moon, Great moon blade
One great sunbeam, Standing suns, Seven cuts, Marching meteors, Rogue star, Forked arc, Eye of the galaxy
Gravity well, Black hole, Chain reaction, Orbiting fields, Cursed orbit, Ring of moons, Breaking ice
Loose arc, Shattered shield, Seven jumps, Endless ring, Open airlock, Hive fleet, Clockwork cosmos`,
    items: `Oxygen tank, Cloaked saucer:ufo, Jar of moon dust:jar, Specimen pod:capsule, Alien egg:asteroid, Red crystal, Aiming scope:telescope, Medical tank:tank, Pocket rocket:rocket, Greenhouse planet:planet, Mission map, Cracked visor:helmet, Flare gun:raygun, Copper coil:rod
Ice comet:comet, Scout probe, Spare moon:moon, Prism:crystal, Alien stare:alien, Stardust tank:tank, Long signal:satellite, Pocket map, Alien trap:web, Ration pack:capsule, Small gear:wheel, Mission timer:clock, Bubble shield, Pocket galaxy:galaxy
Lucky star, Spiked asteroid:asteroid, Scanner:lens, Silver badge, Night lantern, Hull plating:shield, Green crystal, Stone robot, Pulse raygun, Power cell:rod, Command badge, Paired orbits:orbit, Blue flame engine:engine, Captain's cap:hat
Drifting astronaut:helmet, Rocket fuel:tank, Radar dish, Recovery pod:capsule, Alien mask:mask, Blessed planet:planet, North star, Fire engine:engine, Tutor robot:robot, Clear crystal, Laser cutter:raygun, Magnetic satellite:magnet, Glowing asteroid, Star map
Repulsor engine:engine, Full moon, Long clock:hourglass, Stopped clock, Space cobweb:web, Spare heart, Star wand:rod, Quick comet:comet, Night alien:alien, Heavy asteroid, Boiling crater:crater, Storm cloud, Weather satellite, Light pistol:raygun
Phoenix rocket, Lightning rod:bolt, Star chart:map, Spinning planet:swirl, Crossed wires:orbit, Twin probe:probe, Dragon engine, Ice crown, Signal dish, Saw wheel, Acid crater, Rising sun:sun, Twin lantern, Far telescope
Mirror helmet, Moon flag, Silver moon, Three-eyed alien:alien, First raygun:raygun, Frozen planet, Star jar, Alarm bell:bell, Second heart, Amber crystal, Giant planet, Trickle tank:tank, Escape pod:capsule, Bounty badge
Galaxy map, Cyborg robot, Thinking robot:robot, Mixing jar, Halo ring, Serpent galaxy:galaxy, Jet boots:boot, Tall antenna:dish, Focus lens, Wolf moon:moon, Reactor rod:rod, Last star:star, Gene capsule, Chain reactor:comet
Opening raygun, War rocket, Clear sky:sun, Dragon comet, Titan robot, Endless orbit, Burning heart, Dark matter:hole, First sun:sun, Mutant slime:crater, Charged shield:shield, Moss asteroid, Flight clock, Split probe:probe
Hungry chest:chest, One-eyed probe:eye, Confetti star, Garden planet:planet, Music satellite:satellite, Ship key, Peacock nebula:galaxy, Bedtime moon, Plate armour:shield, Space ghost, Molten core:asteroid, Grabbing glove, Marker flag:target, Coiled engine
Stacked satellites:satellite, Salt ring, Moon imp:alien, Pointed hat, Toy robot, Star fountain:crater, Lucky coin, Hobby rocket, Needle laser:sword, Docking bell, Time warp:hole, Many-headed alien, Old telescope, Dark planet
Magnified star:lens, Navigation compass:target, Toy rover, Fairy ring, Wanted badge, Wolf mask, Deep hole, Lucky wheel, Punch card:cube, Bunch of stars:spark, Pixie dust:spark, Dark crystal:crystal, Greedy alien:alien, Treasure hold:chest
Winged boots:boot, Third eye, Reaper moon, Endless map, Family planet, Puzzle cube, Joker mask, Mother planet:planet, Painted chest:chest, Gold crown, Total eclipse:moon, Star sword, Crossing orbits:orbit, Velvet glove`,
  },
  sea: {
    trade: 'diver', words: { mana: 'plankton', cells: 'pearls', cell: 'pearl', merchant: 'hermit crab', orbs: 'sea hearts' },
    pickups: `Plankton:bubble, Sea heart, Turtle guard:turtle, Shark rush:shark, Golden tide:wave, Clear water:drop, Siren's curse:mask, Sea apple:urchin, Pearl, Treasure chest:chest, Royal chest:chest, Star chest:chest, Hermit crab`,
    spells: `Bubble shot:bubble, Puffer bomb:urchin, Lightning strike:bolt, Falling anchor, Whirlpool:swirl, Eel jolt:eel, Ink shots:squid, Steam jet:cloud, Freezing rain:drop, Tidal wave, Minnow school:fish, Jelly ring:jelly, Lighthouse beam:lantern, Stinging net:net, Polar burst:snow, Boiling coral, Harpoon volley:harpoon, Turtle shell, Ink cloud:octopus, Whale song:whale, Depth charge:burst`,
    passives: `Sharp tooth:sword, Quick fins:clock, Thick blubber:heart, Strong current:boot, Swelling tide:grow, Long breath:hourglass, Keen eye:target, Long tentacle:magnet, Soft belly:skull, Sea craft:fuse`,
    fusions: `School of divers, Bubble festival, Swordfish line, Bursting reef, Red tide, Tempest, Neptune's anger
Lighthouse strike, Three wrecks, Raining anchors, Three currents, Maelstrom, Short circuit, Eel's breath
Ink spray, Spawning burst, Deep vent, Five vents, Burning oil, Polar sea, Endless sleet
Boiling sleet, Flood tide, Steam wave, Great shoal, Marlin run, Sawfish dance, Jelly parade
Two moons, Searchlights, Live cable, Rainbow reef, Overcharged net, Cold current, Pushing tide
Ice flowers, Cracking ice, Lava trench, Rolling vents, Harpoon storm, Feeding frenzy, King harpoon
The great beacon, Standing beacons, Seven harpoons, Marching anchors, Wandering puffer, Branching jolt, Eye of the sea
Heavy whirl, The abyss, Chain spawning, Circling nets, One cursed spot, Ring of fins, Breaking icebergs
Loose current, Bursting shell, Seven dives, Endless song, Open waters, Hive of the reef, Clockwork ocean`,
    items: `Diver's helmet, Slippery eel:eel, Swollen bubble:bubble, Fishing net, Pickled squid:jar, Red coral, Brass hook, Medicine bottle:bottle, Swift sail:sail, Healing kelp, Message bottle, Broken shell, Galley fire:lantern, Copper wire:hook
Frozen dewdrop:drop, Jar of minnows:jar, Drifting jelly, Lighthouse lens, Gull's eye:eye, Blue pearl, Humming shell:shell, Tide map, Whaling harpoon, Smoked fish:fish, Ship's wheel, Sand timer:hourglass, Bubble shield:bubble, Spinning shell
Lucky starfish, Spiny urchin, Reading lens, Silver anchor, Deep lantern, Old turtle shell:turtle, Green pearl, Whale heart:heart, Flint harpoon:harpoon, Eel jar:jar, Coral crown:crown, Paired shells:shell, Blue lantern, Captain's hat
Following wind:sail, Powder keg:chest, Spy lens, Healing sponge:coral, Tiki mask, Stained glass:bottle, Seven-point starfish, Boiling crab:crab, Wise turtle:turtle, Clear pearl, Crab claw:crab, Lodestone:magnet, Glowing coral, Pirate map
Rolling boulder:pearl, Moon jelly, Ship's bell, Stopped clock, Tangled net, Spare heart, Shoal trident, Bosun's bell, Black catfish:fish, Heavy anchor, Boiling jar:jar, Storm bottle, Weather compass, Coral wand:trident
Fire coral:coral, Storm trident:trident, Star compass:compass, Whirling starfish:starfish, Long eel:eel, Seed urchin:urchin, Dragon's snout:eel, Ice crown, Conch shell, Saw-toothed wheel:wheel, Smouldering coral:coral, Sunrise harpoon:harpoon, Twin lantern, Spyglass:lens
Mirror pearl, Signal flag:sail, Silver pearl, Two-faced mask:mask, First hook:hook, Frozen kelp:kelp, Star jar:jar, Thunder bell:bell, Second heart, Amber:drop, Giant lens:lens, Moon pearl:pearl, Anchor chain:anchor, Hunter's net
Sunken map, Cold fish, Wise octopus, Mixing bottle, Holy ring, Snake eel, Racing marlin:fish, Tall mast:sail, Focus lens, Wolf hour:moon, Glowing jelly, Last bite:tooth, Sample net:net, Chain of urchins:urchin
Opening shot:harpoon, Shark tooth:tooth, Calm sun:sun, Manta wing:sail, Giant whale, Endless eel, Burning heart, Black hook:hook, First wave:wave, Weed killer:jar, Lantern of brine:lantern, Moss kelp, Tide clock:clock, Split shell:shell
Biting chest:chest, Captain's lens, Party bubbles:bubble, Sea leaf:kelp, Music shell:shell, Jailer's key, Peacock starfish, Tiny seahorse:fish, Pot helmet:helmet, Ghost jelly, Molten pearl:pearl, Grasping octopus, Marked chart:map, Coiled eel
Stacked coral, Salt ring, Ship's crab, Pointed squid:squid, Clockwork diver:helmet, Tide pool:shell, Lucky coin, Sea horse:fish, Needlefish:harpoon, Church bell, Racing clock:clock, Many-headed octopus, Tattered sail:sail, Black pearl:pearl
Magnifier:lens, Navigator's compass, Toy boat:sail, Fairy ring, Wanted poster:map, Wolf shark:shark, Deep whale, Lucky net:net, Punched shell:cube, Bunch of kelp:kelp, Pixie bubble:bubble, Dark coral, Greedy crab, Sunken hoard:chest
Flying fish:fish, Third eye, Reaper's hook, Endless map, Family of shells:shell, Puzzle cube, Joker mask, Mother whale, Painted chest:chest, Gold crown, Dark moon, Sunken sword, Crossing currents:compass, Velvet squid:squid`,
  },
  neon: {
    trade: 'runner', words: { mana: 'data', cells: 'chips', cell: 'chip', merchant: 'vendor bot', orbs: 'repair kits' },
    pickups: `Data:pixel, Repair kit:heart, Firewall:shield, Power surge:bolt, Magnet pull:magnet, Clean sweep:portal, Malware:virus, Full charge:battery, Chip, Data chest:chest, Royal chest:chest, Star chest:chest, Vendor bot:robot`,
    spells: `Pulse laser, Plasma bomb:flame, Sky strike:bolt, Orbital drop:target, Data twister:swirl, Arc spark:plug, Node burst:node, Afterburner:rocket, Pixel rain:pixel, Sound wave:speaker, Wingman:wing, Orbit drones:drone, Prism beam:prism, Static field:aura, Freeze pulse:snow, Toxic spill:portal, Light blade, Hard-light shield:shield, Ghost mode:ghost, Power ring, System wipe:burst`,
    passives: `Raw power:sword, Overclock:clock, Spare battery:heart, Speed boost:boot, Wide signal:grow, Long cycle:hourglass, Aim assist:target, Data magnet:magnet, Exploit:skull, Fusion core:fuse`,
    fusions: `Clone squad, Plasma festival, Rail gun, Meltdown, Toxic cloud, Lightning loop, Satellite barrage
Tower of light, Triple impact, Falling sky, Three cyclones, Vortex engine, Overload, Arc breath
Node spray, Seed bomb, Hyper burner, Five engines, Wild flame, Zero kelvin, Endless rain
Burning pixels, Bass flood, Steam wave, Swarm mode, Long shot, Scissor wing, Drone parade
Twin moons, Searchlights, Live wire, Full spectrum, Grid collapse, Cold loop, Repulsor
Crystal bloom, Shock rift, Acid lake, Rolling portals, Blade storm, Berserk mode, Master blade
The big laser, Standing lasers, Seven cuts, Marching strikes, Rogue plasma, Forked arc, Eye of the storm
Gravity coil, Black hole, Chain reaction, Orbiting grids, Bad sector, Ring of drones, Breaking glass
Loose arc, Shatter wall, Seven jumps, Endless power, Open source, Hive mind, Machine god`,
    items: `Armor battery, Stealth cloak:ghost, Wider signal:antenna, Loot magnet, Test virus:virus, Red chip, Aim visor, Repair drone, Turbo wing:wing, Repair core, Patch disc:disc, Cracked prism:prism, Heat sink:core, Copper plug:plug
Cooling fan, Wing drone, Spare drone:drone, Spare prism, Night visor, Blue chip, Echo speaker, Quick chip:chip, Boss trap:web, Energy bar:battery, Tiny gear, Fast timer:clock, Force shield, Storm fan:fan
Lucky clover chip:chip, Spike node, Extra slot:cursor, Safe lock:lock, Search light:laser, Plate shield, Green chip, Clay robot, Rail slug:laser, Grid battery, Ring antenna:ring, Sync timer:hourglass, Blue flame, Power visor:visor
Slipstream:wing, Pixel bomb:burst, Scan target, Repair cube:cube, Party visor, Long signal:antenna, Star node, Fire drone, Training disc:disc, Clear diamond, Cutter blade:blade, Horseshoe magnet, Glowing core, Random deck:disc
Repulsor fan:fan, Cold moon:moon, Long clock:hourglass, Stopped clock, Lag field:grid, Spare heart, Wing controller:wing, Quick whistle:speaker, Black cat.exe:ghost, Heavy gear, Heat reactor:core, Storm battery, Weather dish:antenna, Light wand:laser
Flame rounds:flame, Storm antenna, Orbital map:target, Cyclone fan:fan, Tesla coil:plug, Multi node, Burner rocket:rocket, Frost crown, Bass speaker:speaker, Saw gear, Acid leak:portal, Dawn blade, Twin rocket:rocket, Zoom visor
Mirror prism, Beacon:antenna, Silver chip, Three-way plug:plug, First laser:laser, Frozen pixel:snow, Star core, Alarm bell:bell, Backup heart, Data hoard:cube, Mega antenna, Trickle charger:pulse, Damage limiter:lock, Hunter's mark:target
City grid, Cold robot, Smart robot, Mixer core, Halo ring, Toxic virus:virus, Jet boots:boot, Sky antenna:antenna, Tight laser, Wolf hour:clock, Green core, Last click:cursor, Gene chip, Chain reaction chip:bolt
Opening shot:bolt, War blade, Clean shield:shield, Dragon wing:wing, Titan robot, Endless loop:portal, Burning heart, Thin blade:blade, First pulse, Purge fan:fan, Data shield, Overfill battery:battery, Scheduler:clock, Split node
Fake chest:chest, Monocle:visor, Confetti pixel, Fresh battery, Shuffle speaker:speaker, Master key, Peacock eye:eye, Mini robot, Panel shield:shield, Phase ghost, Hot core, Grabber cable:plug, Tracking mark:target, Charge coil:battery
Stacked cubes:cube, Salt ring, Garden robot, Wizard visor, Toy robot, Data fountain:portal, Lucky coin, Magic rocket:rocket, Pinpoint laser:laser, Tower bell, Warp clock, Hydra virus, Old visor, Dark disc:disc
Magnifier:lens, Course plotter:cursor, Dollhouse.zip:cube, Fusion ring, Black list:lock, Wolf visor, Deep web:web, Lucky disc, Punch grid, Coupon code:chip, Pixie drone, Dark diamond, Hoarder bot:robot, Loot vault:chest
Winged boots:boot, Third eye, Reaper blade, Endless log:disc, Family node, Puzzle cube, Joker visor, Mother core, Painted chest:chest, Gold crown, Total eclipse:moon, Root sword, Cross grid, Velvet glitch:ghost`,
  },
  paper: {
    trade: 'gardener', words: { mana: 'pollen', cells: 'seeds', cell: 'seed', merchant: 'snail pedlar', orbs: 'red berries' },
    pickups: `Pollen:pollen, Red berry, Ladybird luck:ladybird, Bee rage:bee, Harvest wind:basket, Spring rain:cloud, Spider's curse:spider, Garden apple, Seed, Garden chest:chest, Royal chest:chest, Star chest:chest, Snail pedlar:snail`,
    spells: `Seed shot:seed, Pumpkin bomb:pumpkin, Lightning strike:bolt, Falling apple, Whirlwind:swirl, Kite spark:kite, Dandelion puff:dandelion, Garden torch:lantern, Acorn hail:acorn, Watering can:can, Helper bees:bee, Circling butterflies:butterfly, Sunbeam:sun, Buzzing hive:aura, Morning frost:snow, Hot jam:jar, Swinging shears, Garden gate:fence, Leaf cloak:leaf, Mushroom ring:mushroom, Spring clean:burst`,
    passives: `Strong hands:sword, Quick hands:clock, Hearty supper:heart, Good boots:boot, Wide brim:grow, Long summer:hourglass, Sharp eye:target, Long reach:magnet, Soft spot:skull, Green fingers:fuse`,
    fusions: `Paper children, Seed festival, Long thorn, Pumpkin patch, Spore fog, Summer storm, Angry sky
Beam of heaven, Three windfalls, Orchard rain, Three gusts, Leaf whirl, Crossed strings, Kite lightning
Hay fever, Seed storm, Bonfire breath, Five torches, Grass fire, Midwinter, Endless acorns
Roasted acorns, Burst banks, Warm rain, Busy hive, Long flight, Cutting wings, Butterfly parade
Two great moths, Many sunbeams, Live string, Rainbow, Angry nest, Cold nest, Scarecrow
Snow flowers, Frost heave, Jam lake, Rolling jam, Full sunrise, Hedge frenzy, Giant shears
One great sunbeam, Standing beams, Seven snips, Marching apples, Runaway pumpkin, Forked string, Eye of the wind
Heavy whirl, Rabbit hole, Chain bloom, Circling nests, One bad spot, Ring of wings, Breaking frost
Loose strings, Bursting gate, Seven burrows, Endless ring, Open gate, One garden, Clockwork garden`,
    items: `Wool glove, Grey scarf:feather, Growing pot:pot, Seed basket, Pressed flower, Red berry, Sharp thorn:rake, Honey jar, Swift broom:rake, Ginger root:carrot, Folded note:leaf, Painted feather, Matchbox:lantern, Wire fence
Frosted leaf:leaf, Bee jar:jar, Paper butterfly:butterfly, Dew drop:drop, Crow feather, Blue berry, Wind bell, Quick bee, Beetle trap:web, Lunch basket, Small cog:wheel, Sand timer:hourglass, Mushroom shield:mushroom, Weather vane:windmill
Lucky clover:leaf, Thorny flower, Reading lens, Silver charm:star, Spare lantern, Beetle shell:ladybird, Green berry, Clay pot, Flint:stone, Buzzing jar:jar, Old branch:rake, Twin bell, Blue lantern, Velvet hat
Paper fan:kite, Bursting pumpkin, Opera lens, Tea pot:pot, Party mask, Church window:web, Star flower, Fire chilli:carrot, Owl's nest:nest, Clear stone, Garden shears, Horseshoe magnet:magnet, Glowing mushroom, Seed packets:seed
Rolling stone, Moon flower, Pocket clock, Stopped clock, Spider web, Spare heart, Glow stick:bee, Whistle:feather, Black cat:feather, Heavy mallet:shovel, Iron pot, Storm kite:kite, Weather cloud, Glass bell
Fire tongs:rake, Lightning kite:kite, Star map, Palm fan:leaf, Tangled strings:web, Puff mushroom, Torch oil:lantern, Ice acorn:acorn, Garden hose:can, Pinwheel:windmill, Beeswax:pot, Sun flower, Twin lantern, Spyglass:lens
Hand mirror:lens, Garden stake:fence, Silver berry, Loud robin:bird, Slingshot:stone, Frozen leaf, Firefly jar, Loud bell, Evergreen leaf, Amber:stone, Giant mushroom, Moon lily:flower, Latched gate:fence, Hunter's boot
Garden map, Cold glove, Talking bird, Alembic:can, Daisy ring, Snake skin:leaf, Racing boots:boot, Tall kite:kite, Focus lens, Wolf hour:clock, Glowing pumpkin:pumpkin, Last straw:rake, Field notes:leaf, Popping seeds:seed
Opening shears, Wood shovel, Clear sky:sun, Dragonfly feather, Giant ladybird, Endless snail shell:snail, Burning heart, Black widow:spider, First light:sun, Weed killer:can, Lantern shade:lantern, Moss stone, Harvest almanac:basket, Split seed
Toothy chest:chest, Single lens, Confetti flower, Oak leaf, Singing bird, Ring of keys:key, Peacock feather, Bedtime snail:snail, Pan lid:shield, Bed sheet:ghost, Hot coal:stone, Climbing vine:web, Chalk mark:target, Coiled snail:snail
Stacked stone, Salt ring, Garden gnome:hat, Pointed hat:hat, Tin bucket:can, Bird bath:nest, Lucky coin, Hobby kite, Hat pin:sword, Church bell, Fast windmill, Many-headed weed:dandelion, Old straw hat:hat, Black mushroom
Magnifier:lens, Path finder:map, Doll's garden:fence, Fairy mushroom, Black list:web, Wolf mask:mask, Deep well:hole, Lucky basket, Patterned leaf:leaf, Bunch of flowers:flower, Pixie butterfly, Dark flower, Hoarding squirrel:acorn, Treasure trove:chest
Winged boots:boot, Third eye, Hand rake, Endless diary:leaf, Family nest:nest, Hedge cube, Jester hat, Mother root:pumpkin, Painted chest:chest, Gold crown, Dark moon, Sword in the stone:sword, Crossed paths:fence, Velvet glove`,
  },
  library: {
    trade: 'reader', words: { mana: 'ink', cells: 'stamps', cell: 'stamp', merchant: 'library cat', orbs: 'warm hearts' },
    pickups: `Ink:drop, Warm heart, Warding page:page, Raven's rage:raven, Collector's hand:scroll, Hush:moon, Bat curse:bat, Healing potion, Stamp, Old chest:chest, Royal chest:chest, Star chest:chest, Library cat:cat`,
    spells: `Flying quill, Candle toss:candle, Thunder tale:bolt, Falling globe:globe, Whirling pages:swirl, Spark key, Card fan:card, Dragon's breath:flame, Crystal hail:crystal, Ink wave:inkwell, Raven messenger:raven, Floating books:book, Lens of light:spectacles, Humming ward:aura, Winter bell:snow, Spilled potion, Flying bookmark, Wall of books:shelf, Bat cloak:bat, Rune ring, Lights out:lamp`,
    passives: `Bright mind:sword, Quick quill:clock, Warm coat:heart, Soft slippers:boot, Wide margins:grow, Long chapter:hourglass, Sharp spectacles:target, Long arm:magnet, Plot hole:skull, Alchemy:fuse`,
    fusions: `Hall of mirrors, Firework chapter, Golden quill, Bonfire of books, Black plague, Stormy night, Wrath of heaven
Judgement lamp, Three worlds, Falling worlds, Three chapters, Vortex of pages, Crossed keys, Lightning verse
Card storm, Last trick, Dragon's roar, Five dragons, Burning shelves, Winter's tale, Endless winter
Burning crystals, Flood of ink, Boiling ink, A murder of ravens, Raven's dive, Scissor beaks, Book parade
Two great books, Every window, Wandering light, Seven colours, Shattering hum, Cold hum, Silence please
Crystal flowers, Cracked bell, Cauldron lake, Rolling brew, Final chapter, Mad reader, The last bookmark
The great lens, Standing light, Seven cuts, Marching worlds, Wandering flame, Forked spark, Eye of the story
Heavy chapter, Bottomless page, House of cards, Circling wards, Cursed spot, Ring of covers, Breaking ink
Loose sparks, Falling shelf, Seven doors, Endless rune, Open recipe, One mind, Clockwork mind`,
    items: `Wool blanket:chair, Grey scarf:bat, Lamp oil:lamp, Book bag:book, Pressed moth:page, Red potion, Brass key, Cough potion, Swift broom:quill, Healing candle:candle, Folded letter, Coloured glass:mirror, Matchbox:candle, Copper wire:key
Snow globe, Raven cage:raven, Paper lantern:book, Spare spectacles, Crow feather:quill, Blue inkwell:inkwell, Wind chime:bell, Pocket book, Mouse trap:web, Midnight snack:mouse, Small cog:wheel, Hourglass:hourglass, Umbrella ward:shield, Weather page:page
Lucky bookmark:bookmark, Thorned rose:quill, Reading spectacles, Silver charm:star, Spare lamp, Leather armour:book, Green inkwell, Clay heart:heart, Steel nib:quill, Humming battery:lamp, Old wand, Tuning fork:bell, Blue candle, Velvet cape:mask
Paper bat:bat, Firecracker:burst, Opera spectacles, Cup of tea:potion, Party mask:mask, Church window:mirror, Star wand, Fire salamander:candle, Wise raven, Clear crystal:crystal, Paper knife:sword, Horseshoe magnet:magnet, Glowing crystal, Tarot deck:card
Sliding shelf:shelf, Moon pendant:moon, Pocket clock, Stopped clock, Cobweb:web, Spare heart, Raven wand:wand, Whistle:quill, Black cat, Judge's gavel:stamp, Iron cauldron:potion, Storm lamp, Barometer:globe, Glass wand
Phoenix feather:candle, Thunder wand:wand, Star chart:globe, Palm fan:page, Tangled keys:key, Double dealing:card, Dragon scroll, Icicle crystal, Conch shell:inkwell, Spinning saw:wheel, Hot sealing wax:potion, Sundial:sun, Twin candle, Spyglass:lens
Hand mirror, Standing bookmark:bookmark, Silver stamp:stamp, Three-headed cat, First quill, Frozen letter:letter, Star potion, Loud bell, Second life:heart, Amber:drop, Giant lens:lens, Moonlit inkwell:inkwell, Chained book:book, Hunter's ledger:book
Secret map, Cold skull, Whispering book, Alchemist's flask:potion, Halo ring, Snake scroll:scroll, Rolling skates:boot, Lightning rod:lamp, Narrow spectacles:spectacles, Wolf hour:hourglass, Green potion, Last page:page, Field notes:book, Chain letter
Opening letter, Bookbinder's axe:sword, Clear sky:sun, Dragon quill, Giant mouse:mouse, Endless scroll, Burning heart, Black quill, First candle, Poison:skull, Lamp shade:lamp, Mossy cushion:chair, Old calendar:page, Split card:card
Toothy chest:chest, Monocle:spectacles, Confetti card, Healing page, Music scroll, Ring of keys:key, Peacock quill, Bedtime book, Plate shield:shield, Bedsheet ghost, Hot coal:candle, Grasping ivy:web, Red stamp:stamp, Charged coil:crystal
Stacked shelves:shelf, Salt ring, House imp:mouse, Pointed hat, Tin soldier:sword, Ink fountain:inkwell, Lucky coin, Hobby horse:chair, Hat pin:quill, Church bell, Fast hourglass, Many-headed bat:bat, Merlin's hat:hat, Black book
Magnifier:lens, Drawing compass:compass, Doll house:chair, Fairy ring, Black list:letter, Wolf mask, Deep mirror:mirror, Lucky dip:card, Punched card:cube, Discount stamp:stamp, Pixie dust:potion, Dark candle, Hoarding mouse:mouse, Treasure trove:chest
Winged shoes:boot, Third eye, Reaper skull, Endless diary:book, Family tree:scroll, Puzzle cube:cube, Joker card, Mother earth:globe, Painted chest:chest, Gold crown, Dark moon, Storybook sword, Crossroads map:map, Velvet mask`,
  },
  candy: {
    trade: 'baker', words: { mana: 'sugar', cells: 'coins', cell: 'coin', merchant: 'cupcake baker', orbs: 'jam hearts' },
    pickups: `Sugar:cube, Jam heart, Jawbreaker shield:shield, Sugar rush:soda, Sweet tooth:lollipop, Fresh mint, Sour bear, Magic cherry, Chocolate coin:coin, Candy chest:chest, Royal chest:chest, Star chest:chest, Cupcake baker:cupcake`,
    spells: `Sprinkle shot:sprinkle, Gumdrop bomb:gumdrop, Fizzy bolt, Falling cookie:cookie, Cotton candy whirl:swirl, Sour zap:toffee, Jellybean burst:jellybean, Hot syrup, Mint hail:mint, Soda wave:soda, Gummy bear, Circling macarons:macaron, Candy cane beam:cane, Popcorn crackle:popcorn, Ice cream chill:cone, Caramel puddle:fudge, Flying waffle, Marshmallow wall:marshmallow, Sugar ghost, Donut ring:donut, Party popper`,
    passives: `Strong mint:sword, Quick fizz:clock, Filling pie:heart, Sugar legs:boot, Bigger scoop:grow, Long chew:hourglass, Sweet aim:target, Sticky fingers:magnet, Weak crust:skull, Master icing:fuse`,
    fusions: `Gingerbread family, Sprinkle party, Long cane, Gumdrop avalanche, Sour cloud, Soda storm, Sugar high
Tower of fizz, Triple batch, Cookie rain, Three swirls, Cotton twister, Sour overload, Sour breath
Bean spray, Bean shower, Caramel blast, Five syrups, Burnt sugar, Mint winter, Endless mints
Hot mints, Soda flood, Fizzing steam, Bear party, Bear dash, Bear claws, Macaron parade
Two giant macarons, Cane crossfire, Twisting cane, Rainbow cane, Popcorn riot, Frozen popcorn, Popcorn push
Ice cream flowers, Brain freeze, Fudge lake, Rolling fudge, Waffle sunrise, Waffle frenzy, King waffle
One giant cane, Standing canes, Seven waffles, Marching cookies, Runaway gumdrop, Forked toffee, Eye of the swirl
Heavy swirl, Bottomless bowl, Chain of beans, Circling popcorn, One sticky spot, Ring of macarons, Breaking ice pops
Loose toffee, Bursting mallow, Seven hops, Endless donut, Open recipe, One big batch, Clockwork bakery`,
    items: `Warm pie:pie, Slippery gumdrop:gumdrop, Rising cupcake:cupcake, Candy scoop:spoon, Sour sample:bear, Red cherry, Sharpened cane:cane, Cough syrup, Speedy soda:soda, Ginger cookie, Fortune cookie:cookie, Cracked lollipop:lollipop, Hot fudge:fudge, Sour cane:cane
Snow cone, Bear jar, Paper macaron, Clear mint, Liquorice bean:jellybean, Blue berry, Long whistle, Recipe book:spoon, Sticky trap:web, Lunch waffle:waffle, Small pretzel:pretzel, Quick mint:clock, Bubble gum shield:gum, Swirl lollipop
Lucky mint, Prickly toffee, Extra spoon:spoon, Silver mint, Glowing gum, Hard shell toffee:toffee, Green jellybean, Jelly heart, Hard jellybean:jellybean, Popping soda:soda, Frosted donut:donut, Twin cherry, Blue gumdrop, Velvet cake:cake
Airy marshmallow:marshmallow, Cherry popper, Candy lens:lens, Hot soda, Party mask, Glazed pretzel, Star sprinkle, Fire toffee:toffee, Bedtime cookie:cookie, Clear gumdrop, Pie cutter:sword, Sugar magnet:magnet, Glowing jellybean, Mixed sprinkle
Heavy donut:donut, Moon cookie:moon, Slow lollipop:hourglass, Stopped clock, Sticky syrup, Spare heart, Bear spoon, Loud whistle, Black cat drop:jellybean, Rock cake:cake, Melting fudge, Shocking sherbet:bolt, Weather lollipop:lollipop, Glass cane:cane
Toasted marshmallow:marshmallow, Thunder cane:cane, Star cookie, Spun sugar:swirl, Sour laces:toffee, Double jellybean, Chilli syrup:syrup, Frosted crown:crown, Wave whistle, Spinning donut, Bubbling syrup, Dawn waffle, Twin cupcake, Far lens
Mirror macaron, Flag topper:popper, Silver sprinkle, Triple cone, First sprinkle:sprinkle, Frozen berry, Star jar, Loud popper, Second heart:heart, Amber syrup:syrup, Mega sundae, Sipping soda, Knotted pretzel:pretzel, Counting cookie
Candy map, Cold cone, Smart cookie:cookie, Mixing bowl:icing, Glazed ring, Sour berry:berry, Roller skates:boot, Tall sundae, Focused cane:cane, Wolf hour cake:cake, Glowing green gum:gum, Last cherry, Taste spoon:spoon, Chain popping corn:popcorn
Opening pop:popper, Hard pretzel:pretzel, Clear soda:sun, Dragonfruit chew:toffee, Titan cookie, Endless pretzel:pretzel, Burning heart, Black cherry, First cake, Bitter mint:mint, Sugar shield, Soft marshmallow, Advent cookie, Split macaron
Hungry chest:chest, Round monocle:lens, Confetti sprinkle, Fresh berry, Music box:popper, Ring of canes:cane, Peacock lollipop, Mini cupcake:cupcake, Waffle shield, Marshmallow ghost, Hot truffle, Twisted cane, Marked gum:target, Coiled toffee
Stacked macaron, Salted ring, Naughty bear:bear, Wafer hat, Tin jar, Soda fountain:soda, Lucky coin, Magic cone:cone, Hat pretzel, Dinner bell, Fast forward:clock, Many-headed bear, Old cookie, Black truffle
Magnifier:lens, Baker's spoon, Doll's house cake:cake, Fairy donut, Naughty list:cookie, Wolf mask, Deep sundae:hole, Lucky gum, Waffle grid:waffle, Sale cupcake:cupcake, Pixie sprinkle, Dark cake, Greedy bear, Treasure trove:chest
Winged shoes:boot, Third eye, Reaper cane, Endless gum:gum, Family pie:pie, Fudge cube, Joker lollipop, Mother dough:cupcake, Painted chest:chest, Gold crown, Dark macaron:moon, Sword in the cake:sword, Crossed cane, Velvet truffle`,
  },
};
const PLAIN_SHAPES = {
  bolt: 'arrow=Piercing, rocket=Triple burst, trio=Three targets, quick=Rapid, wild=Scatter, twins=Copies', fire: 'big=Bigger, gas=Lingering, drift=Drifting', thunder: 'clap=Repeating, wide=Wide, judge=All in one', meteor: 'crater=Burning ground, shower=Shower, giant=Giant',
  cyclone: 'squall=More, coil=Shooting, hollow=Swelling', shock: 'chain=Jumping, surge=Surging, seek=Seeking', energy: 'back=Returning, buzz=Lingering, burst=Bursting ring', flame: 'ramp=Building up, pair=Double, three=Three ways', hail: 'cold=Deep chill, heavy=Heavy, fire=Burning',
  wave: 'cross=Every side, tide=Following, flood=Flood', spirit: 'rush=Swarm, blade=Slashing, queen=Leader', sat: 'sling=Slingshot, rings=Two rings, moon=Giant', ray: 'mirror=Both ways, spin=Sweeping, prism=Scattered', zone: 'volt=High power, stun=Stunning, pulse=Pulsing',
  nova: 'deep=Hard freeze, three=Triple, quake=Stunning', lava: 'melt=Clinging, drops=Many small, vat=One big pool', flash: 'core=Bright core, many=Fan, rake=Raking', shield: 'thick=Thicker, recast=Quick recharge, shatter=Shattering', cloak: 'long=Longer, snap=Final burst, feed=Feeding',
  circle: 'calm=Calming, gift=Giving, grand=Doubled', purge: 'sap=Weakening, mend=Healing, eager=Eager',
};
