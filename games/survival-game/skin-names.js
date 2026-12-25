/* Names per theme, in the order of the tables in data.js. The last word picks the picture in skins.js, or ":picture" names it. Black ink has no entry: it keeps data.js and names.js. */
const PICKUPS = ['mana', 'life', 'ward', 'frenzy', 'greed', 'cleanse', 'curse', 'fruit', 'cell', 'chest', 'black', 'relic', 'shop'];
const SKINS = {
  space: {
    words: { mana: 'stardust', cells: 'fuel rods', cell: 'fuel rod', boxes: 'capsules', box: 'capsule', merchant: 'space trader', orbs: 'life packs' },
    pickups: `Stardust:spark, Life pack:heart, Force field:shield, Solar flare:sun, Tractor pull:ufo, Silent void:hole, Alien curse:alien, Moon fruit:planet, Fuel rod, Supply capsule, Black cube, Red crystal, Space trader:rover`,
    spells: `Shooting star, Flare bomb:sun, Solar storm:cloud, Falling meteor:asteroid, Spiral galaxy, Ion bolt, Seeker probe, Rocket burner:engine, Comet rain:comet, Stardust wave:spark, Scout rocket, Orbiting planet, Sunbeam telescope, Gravity orbit, Frozen crystal, Molten crater, Crescent moon, Force shield, Dark ghost, Station ring:station, Event horizon:hole`,
    passives: `Raw energy:bolt, Fast clock, Thick helmet, Quick boot, Wide dish, Long orbit, Sharp telescope, Tractor ufo, Weak point:crater, Star core:sun`,
    fusions: `Clone crew, Star festival, Long comet, Solar eruption, Toxic nebula, Ion storm, Wrath of the sun
Pillar of light, Triple impact, Falling sky, Three galaxies, Galaxy engine, Overload, Ion breath
Probe swarm, Star seeds, Hyper burner, Five engines, Burning orbit, Absolute zero, Endless comets
Burning comets, Cosmic flood, Steam nebula, Full fleet, Light speed, Cutting wings, Planet parade
Twin moons, Searchlights, Live wire, Rainbow ray, Field collapse, Cold field, Repulsor
Crystal stars, Shockwave, Lava lake, Rolling craters, Endless eclipse, Berserk moon, Great crescent
One great sunbeam, Standing suns, Seven cuts, Marching meteors, Rogue star, Forked arc, Eye of the galaxy
Gravity well, Black hole, Chain reaction, Orbiting fields, Cursed orbit, Ring of moons, Breaking ice
Loose arc, Shattered shield, Seven jumps, Endless ring, Open airlock, Hive fleet, Clockwork cosmos`,
    items: `Oxygen tank, Stealth ufo, Dust jar, Sample capsule, Alien egg:alien, Red crystal, Aiming telescope, Medicine tank, Swift rocket, Green planet, Mission map, Cracked helmet, Flare raygun, Copper rod
Ice comet, Scout probe, Small moon, Prism crystal, Dark alien, Blue tank, Singing satellite, Pocket map, Boss alien, Ration capsule, Tiny wheel, Hour clock, Bubble shield, Spinning galaxy
Lucky star, Spiky asteroid, Reading lens, Silver badge, Night lantern, Hull shield, Green crystal, Stone robot, Pulse raygun, Charged rod, Command badge, Twin orbit, Blue engine, Velvet hat
Drifting astronaut:helmet, Rocket fuel:tank, Radar dish, Healing capsule, Tribal mask, Painted planet, North star, Fire engine, Owl robot, Clear crystal, Cutter raygun, Horseshoe satellite, Glowing asteroid, Star map
Pushing engine, Full moon, Slow clock, Stopped clock, Tangled orbit, Spare heart, Star rod, Quick comet, Black alien, Heavy asteroid, Boiling crater, Storm cloud, Weather satellite, Light raygun
Phoenix rocket, Thunder bolt, Star station, Spun planet, Crossed orbit, Double probe, Dragon engine, Ice crown, Signal dish, Saw wheel, Acid crater, Dawn sun, Twin lantern, Far telescope
Mirror helmet, Moon flag, Silver moon, Three-eyed alien, First raygun, Frozen planet, Star jar, Alarm satellite, Second heart, Amber crystal, Giant planet, Sipping tank, Locked capsule, Bounty badge
Galaxy map, Cyborg robot, Thinking robot, Mixing jar, Halo ring, Snake galaxy, Jet boot, Tall rocket, Focus lens, Wolf moon, Green rod, Last star, Gene capsule, Chain comet
Opening raygun, War rocket, Clear sun, Dragon comet, Titan robot, Endless orbit, Burning heart, Black hole, First sun, Mutant alien, Power shield, Moss asteroid, Flight clock, Split station
Hungry capsule, One-eyed probe, Confetti star, Leafy planet, Music satellite, Ship key, Peacock galaxy, Bedtime moon, Plate shield, Space ghost, Molten asteroid, Grabbing glove, Marked flag, Coiled engine
Stacked station, Salt ring, Moon imp:alien, Pointed hat, Toy robot, Star fountain:crater, Lucky coin, Hobby rocket, Needle rod, Docking bell, Warp hole, Many-headed alien, Old telescope, Dark planet
Lone star, Course map, Toy rover, Fairy ring, Wanted badge, Wolf mask, Deep hole, Lucky wheel, Punch cube, Bunch of stars:spark, Pixie comet, Dark crystal, Greedy alien, Treasure rover
Winged boot, Third eye, Reaper moon, Endless map, Family planet, Puzzle cube, Joker mask, Mother station, Holy sun, Gold crown, Total eclipse:moon, Star sword, Crossing orbit, Velvet glove`,
  },
  sea: {
    words: { mana: 'plankton', cells: 'pearls', cell: 'pearl', boxes: 'chests', box: 'chest', merchant: 'hermit crab', orbs: 'sea hearts' },
    pickups: `Plankton:bubble, Sea heart, Turtle guard:turtle, Shark rush:shark, Golden tide:wave, Clear water:drop, Siren's curse:mask, Sea apple:urchin, Pearl, Treasure chest, Sunken crown, Red coral, Hermit crab`,
    spells: `Bubble shot:bubble, Puffer bomb:urchin, Storm lantern:lantern, Falling anchor, Whirlpool:shell, Eel jolt:eel, Spitting squid, Steam vent:bottle, Ice drop, Tidal wave, Minnows:fish, Circling jelly, Beacon lens, Electric eel, Polar pearl, Boiling coral, Harpoon volley:harpoon, Turtle shell, Octopus ink:octopus, Whale song:whale, Deep silence:moon`,
    passives: `Sharp tooth, Quick fins:fish, Thick blubber:whale, Strong current:wave, Wide net, Long breath:bubble, Keen eye, Long tentacle:octopus, Weak point:hook, Sea craft:trident`,
    fusions: `School of divers, Bubble festival, Swordfish line, Bursting reef, Red tide, Tempest, Neptune's anger
Lighthouse strike, Three wrecks, Raining anchors, Three currents, Maelstrom, Short circuit, Eel's breath
Ink spray, Spawning burst, Deep vent, Five vents, Burning oil, Polar sea, Endless sleet
Boiling sleet, Flood tide, Steam wave, Great shoal, Marlin run, Sawfish dance, Jelly parade
Two moons, Searchlights, Live cable, Rainbow reef, Overcharged eel, Cold current, Pushing tide
Ice flowers, Cracking ice, Lava trench, Rolling vents, Harpoon storm, Feeding frenzy, King harpoon
The great beacon, Standing beacons, Seven harpoons, Marching anchors, Wandering puffer, Branching jolt, Eye of the sea
Heavy whirl, The abyss, Chain spawning, Circling eels, One cursed spot, Ring of fins, Breaking icebergs
Loose current, Bursting shell, Seven dives, Endless song, Open waters, Hive of the reef, Clockwork ocean`,
    items: `Diver's helmet, Slippery eel, Swollen bubble, Fishing net, Pickled squid, Red coral, Brass hook, Medicine bottle, Swift sail, Healing kelp, Message bottle, Broken shell, Ship's lantern, Copper hook
Frozen drop, Jar of minnows:jar, Drifting jelly, Lighthouse lens, Gull mask, Blue pearl, Humming shell, Tide map, Whaling harpoon, Smoked fish, Ship's wheel, Sand clock, Bubble shield, Spinning shell
Lucky starfish, Spiny urchin, Reading lens, Silver anchor, Deep lantern, Turtle shell, Green pearl, Whale heart, Iron harpoon, Eel jar, Coral crown, Twin shell, Blue lantern, Captain's hat
Following sail, Powder keg:chest, Spy lens, Healing shell, Tiki mask, Stained bottle, Seven-point starfish, Boiling crab, Old turtle, Clear pearl, Crab claw:crab, Horseshoe hook, Glowing coral, Pirate map
Rolling bubble, Moon jelly, Ship's bell, Stopped clock, Tangled net, Spare heart, Shoal trident, Bosun's bell, Black eel, Heavy anchor, Vent jar, Storm bottle, Weather compass, Trident of tides:trident
Fire coral, Storm trident, Star compass, Whirling starfish, Long eel, Seed urchin, Dragon eel, Ice crown, Conch shell, Spinning wheel, Hot coral, Dawn harpoon, Twin lantern, Far lens
Mirror pearl, Signal sail, Silver pearl, Two-faced mask, First hook, Frozen kelp, Star jar, Thunder bell, Second heart, Amber drop, Giant lens, Moon pearl, Anchor chain:anchor, Hunter's net
Sunken map, Cold fish, Wise octopus, Mixing bottle, Holy ring, Snake eel, Racing fish, Tall trident, Focus lens, Wolf fish, Glowing jelly, Last tooth, Field net, Chain urchin
Opening harpoon, Shark tooth, Calm sun, Ray sail, Giant whale, Endless eel, Burning heart, Black hook, First wave, Kelp jar, Lantern of brine:lantern, Moss kelp, Tide clock, Split shell
Biting chest, Captain's lens, Party bubble, Sea leaf:kelp, Music shell, Jailer's key, Peacock starfish, Tiny fish, Pot helmet, Ghost jelly, Molten pearl, Grasping octopus, Marked map, Coiled eel
Stacked coral, Salt ring, Ship's crab, Wizard squid, Diving helmet, Bird bubble, Lucky coin, Sea horse:fish, Needle tooth, Church bell, Racing clock, Many-headed octopus, Old sail, Black jar
Single lens, Navigator's compass, Tiny anchor, Fairy ring, Wanted map, Wolf shark, Deep whale, Lucky net, Reef cube, Bunch of kelp:kelp, Pixie bubble, Dark coral, Greedy crab, Treasure chest
Flying fish, Third eye, Reaper's hook, Endless map, Family shell, Puzzle cube, Joker mask, Mother whale, Painted chest, Gold crown, Dark moon, Sunken sword, Crossing compass, Velvet squid`,
  },
  neon: {
    words: { mana: 'data', cells: 'chips', cell: 'chip', boxes: 'crates', box: 'crate', merchant: 'vendor bot', orbs: 'repair kits' },
    pickups: `Data:pixel, Repair kit:heart, Firewall:shield, Overclock:bolt, Magnet pull:magnet, Clean wipe:portal, Malware:virus, Full charge:battery, Chip, Supply crate:cube, Black box:lock, Red drive:disc, Vendor bot:robot`,
    spells: `Pulse laser, Plasma flame, Sky strike:bolt, Orbital target, Data storm:fan, Arc plug, Homing node, Afterburner:rocket, Pixel rain:pixel, Sound wave:speaker, Wingman:wing, Orbit drone, Prism beam:prism, Static grid, Freeze pulse, Toxic portal, Light blade, Hard shield, Ghost mode:ghost, Power ring, Full reboot:disc`,
    passives: `Raw power:bolt, Fast clock, Extra battery, Speed wing, Wide antenna, Long battery, Aim target, Data magnet, Exploit cursor, Fusion core`,
    fusions: `Clone squad, Plasma festival, Rail gun, Meltdown, Toxic cloud, Lightning loop, Satellite barrage
Tower of light, Triple impact, Falling sky, Three cyclones, Vortex engine, Overload, Arc breath
Node spray, Seed bomb, Hyper burner, Five engines, Wild flame, Zero kelvin, Endless rain
Burning pixels, Bass flood, Steam wave, Swarm mode, Long shot, Scissor wing, Drone parade
Twin moons, Searchlights, Live wire, Full spectrum, Grid collapse, Cold loop, Repulsor
Crystal bloom, Shock rift, Acid lake, Rolling portals, Blade storm, Berserk mode, Master blade
The big laser, Standing lasers, Seven cuts, Marching strikes, Rogue plasma, Forked arc, Eye of the storm
Gravity coil, Black hole, Chain reaction, Orbiting grids, Bad sector, Ring of drones, Breaking glass
Loose arc, Shatter wall, Seven jumps, Endless power, Open source, Hive mind, Machine god`,
    items: `Armor battery, Stealth ghost, Wide antenna, Loot magnet, Test virus, Red chip, Aim visor, Repair drone, Speed wing, Heal core, Patch disc, Cracked prism, Heat core, Copper plug
Cooling fan, Wing drone, Orbit node, Spare prism, Night visor, Blue chip, Echo speaker, Quick chip, Boss virus, Energy battery, Tiny gear, Fast clock, Force shield, Turbo fan
Lucky pixel, Spike node, Extra cursor, Safe lock, Search drone, Plate shield, Green chip, Clay robot, Rail laser, Grid battery, Ring antenna, Sync clock, Blue flame, Power visor
Slip wing, Pixel bomb:virus, Scan target, Repair cube, Party visor, Signal prism, Star node, Fire drone, Boot disc, Clear diamond, Cutter blade, Horseshoe magnet, Glowing core, Random disc
Repulse fan, Cold moon, Long clock, Stopped clock, Lag grid, Spare heart, Wing antenna, Swift speaker, Black ghost, Heavy gear, Thermal core, Storm battery, Weather antenna, Light laser
Flame rocket, Storm antenna, Orbital disc, Spin fan, Arc plug, Multi node, Burner rocket, Frost crown, Bass speaker, Saw gear, Acid portal, Dawn blade, Twin rocket, Zoom visor
Mirror prism, Beacon antenna, Silver chip, Three-way plug, First laser, Frozen pixel, Star core, Alarm speaker, Backup heart, Data cube, Mega antenna, Slow pulse, Level key, Hunter target
City grid, Cold robot, Smart robot, Mixer core, Halo ring, Toxic virus, Jet rocket, Sky antenna, Tight laser, Wolf clock, Green core, Last cursor, Gene chip, Chain bolt
Opening bolt, War blade, Clean shield, Dragon wing, Titan robot, Loop portal, Burning heart, Thin blade, First pulse, Purge fan, Data shield, Moss battery, Schedule clock, Split node
Fake cube, Mono visor, Confetti pixel, Fresh battery, Shuffle speaker, Master key, Peacock eye, Mini robot, Lid shield, Phase ghost, Hot core, Grab plug, Mark target, Charge coil:battery
Stacked cube, Salt ring, Garden robot, Wizard visor, Toy robot, Data portal, Lucky coin, Magic rocket, Pin laser, Tower bell, Warp clock, Hydra virus, Old visor, Dark disc
Solo target, Course cursor, Tiny cube, Fusion ring, Black lock, Wolf visor, Deep portal, Lucky disc, Punch grid, Coupon chip, Pixie drone, Dark diamond, Hoarder magnet, Loot diamond
Winged rocket, Third eye, Reaper blade, Endless disc, Family node, Puzzle cube, Joker visor, Mother core, Lucky lock, Gold crown, Dark moon, Root sword, Cross grid, Velvet glitch:ghost`,
  },
  paper: {
    words: { mana: 'pollen', cells: 'seeds', cell: 'seed', boxes: 'baskets', box: 'basket', merchant: 'snail pedlar', orbs: 'red berries' },
    pickups: `Pollen:flower, Red berry, Ladybird luck:ladybird, Bee rage:bee, Harvest wind:basket, Spring rain:cloud, Spider's curse:spider, Garden apple, Seed, Picnic basket, Prize pumpkin, Red mushroom, Snail pedlar:snail`,
    spells: `Flicked seed, Pumpkin bomb:pumpkin, Storm cloud, Falling apple, Leaf spiral:leaf, Static kite, Puffed flower, Garden torch:lantern, Falling acorn, Watering can, Helper bee, Circling butterfly, Sunbeam:sun, Buzzing nest, Morning frost:cloud, Hot jam:jar, Swinging shears, Garden gate:fence, Leaf cloak:leaf, Mushroom ring:mushroom, Full moon`,
    passives: `Strong glove, Quick shovel, Hearty carrot, Good boot, Wide hat, Slow snail, Sharp shears, Long rake, Weak stone, Green pot`,
    fusions: `Paper children, Seed festival, Long thorn, Pumpkin patch, Spore fog, Summer storm, Angry sky
Beam of heaven, Three windfalls, Orchard rain, Three gusts, Leaf whirl, Crossed strings, Kite lightning
Hay fever, Seed storm, Bonfire breath, Five torches, Grass fire, Midwinter, Endless acorns
Roasted acorns, Burst banks, Warm rain, Busy hive, Long flight, Cutting wings, Butterfly parade
Two great moths, Many sunbeams, Live string, Rainbow, Angry nest, Cold nest, Scarecrow
Snow flowers, Frost heave, Jam lake, Rolling jam, Full sunrise, Hedge frenzy, Giant shears
One great sunbeam, Standing beams, Seven snips, Marching apples, Runaway pumpkin, Forked string, Eye of the wind
Heavy whirl, Rabbit hole, Chain bloom, Circling nests, One bad spot, Ring of wings, Breaking frost
Loose strings, Bursting gate, Seven burrows, Endless ring, Open gate, One garden, Clockwork garden`,
    items: `Wool glove, Grey feather, Growing pot, Seed basket, Pressed flower, Red berry, Thorn stone, Honey jar, Swift windmill, Ginger carrot, Folded leaf, Painted feather, Fire lantern, Wire fence
Frosted leaf, Jam jar, Paper butterfly, Dew drop, Crow feather, Blue berry, Wind bell, Quick bee, Beetle trap:web, Lunch basket, Mill windmill:windmill, Sand jar, Mushroom shield:mushroom, Weather windmill
Lucky leaf, Thorny flower, Reading lens, Silver acorn, Spare lantern, Beetle shell:ladybird, Green berry, Clay pot, Flint stone, Buzzing jar, Old rake, Twin bell, Blue lantern, Velvet hat
Paper kite, Bursting pumpkin, Opera lens, Tea pot, Party mask, Window web, Star flower, Fire carrot, Owl nest, Clear stone, Garden shears, Iron boot, Glowing mushroom, Seed map
Rolling stone, Moon flower, Pocket clock, Stopped clock, Spider web, Spare heart, Glow bee, Quick feather, Black feather, Heavy shovel, Iron pot, Storm kite, Weather cloud, Glass bell
Fire rake, Lightning kite, Star map, Palm leaf, Tangled web, Puff mushroom, Torch lantern, Ice acorn, Garden can, Pinwheel:windmill, Honey pot, Sun flower, Twin lantern, Far lens
Mirror drop, Garden fence, Silver berry, Loud bird, First stone, Frozen leaf, Firefly jar, Loud bell, Evergreen leaf, Amber stone, Giant mushroom, Sipping flower, Latched fence, Hunter's boot
Garden map, Cold glove, Talking bird, Mixing can, Daisy ring, Snake leaf, Racing boot, Tall kite, Focus lens, Wolf mask, Glowing pumpkin, Last acorn, Field basket, Popping seed
Opening shears, Wood shovel, Clear sun, Dragonfly feather, Giant ladybird, Endless snail, Burning heart, Black spider, First sun, Weed shovel, Lantern shade:lantern, Moss stone, Harvest basket, Split seed
Toothy pumpkin, Single lens, Confetti flower, Oak leaf, Singing bird, Ring of keys:key, Peacock feather, Tiny snail, Lid pot, White ghost, Hot stone, Climbing web, Chalk stone, Coiled snail
Stacked stone, Salt ring, Garden gnome:hat, Pointed hat, Tin can, Bird nest, Lucky coin, Hobby kite, Hat thorn:rake, Church bell, Fast windmill, Many-headed carrot, Old hat, Black mushroom
Lone seed, Path map, Doll fence, Fairy mushroom, Black web, Wolf glove, Deep pot, Lucky basket, Patterned leaf, Bunch of flowers:flower, Pixie butterfly, Dark flower, Hoarder acorn, Trove basket
Winged boot, Third eye, Hand rake, Endless leaf, Family nest, Hedge cube, Jester hat, Mother pumpkin, Painted basket, Gold crown, Dark moon, Sword in the stone:sword, Crossed fence, Velvet glove`,
  },
  library: {
    words: { mana: 'ink', cells: 'stamps', cell: 'stamp', boxes: 'parcels', box: 'parcel', merchant: 'library cat', orbs: 'warm hearts' },
    pickups: `Ink:drop, Warm heart, Warding page:page, Raven's rage:raven, Collector's hand:scroll, Silence:moon, Bat curse:bat, Healing potion, Stamp, Parcel:letter, Forbidden book, Sealed scroll, Library cat:cat`,
    spells: `Flying quill, Candle toss:candle, Reading lamp, Falling globe, Page whirl:page, Spark key, Paper card, Dragon scroll, Cold crystal, Ink wave:inkwell, Raven messenger:raven, Floating book, Lens of light:spectacles, Humming crystal, Winter bell, Spilled potion, Flying bookmark, Heavy shelf, Bat cloak:bat, Rune ring, Lights out:lamp`,
    passives: `Bright candle, Quick quill, Warm chair, Tall ladder, Wide page, Long hourglass, Sharp spectacles, Long scroll, Weak page, Old potion`,
    fusions: `Hall of mirrors, Firework chapter, Golden quill, Bonfire of books, Black plague, Stormy night, Wrath of heaven
Judgement lamp, Three worlds, Falling worlds, Three chapters, Whirling pages, Crossed keys, Lightning verse
Card storm, Last trick, Dragon's roar, Five dragons, Burning shelves, Winter's tale, Endless winter
Burning crystals, Flood of ink, Boiling ink, A murder of ravens, Raven's dive, Scissor beaks, Book parade
Two great books, Every window, Wandering light, Seven colours, Shattering hum, Cold hum, Silence please
Crystal flowers, Cracked bell, Cauldron lake, Rolling brew, Final chapter, Mad reader, The last bookmark
The great lens, Standing light, Seven cuts, Marching worlds, Wandering flame, Forked spark, Eye of the story
Heavy chapter, Bottomless page, House of cards, Circling crystals, Cursed spot, Ring of covers, Breaking ink
Loose sparks, Falling shelf, Seven doors, Endless rune, Open recipe, One mind, Clockwork mind`,
    items: `Wool chair, Grey bat, Lamp oil:lamp, Book bag:book, Pressed page, Red potion, Brass key, Cough potion, Swift ladder, Healing candle, Folded letter, Stained mirror, Match candle, Copper key
Snow globe, Raven cage:raven, Paper book, Spare spectacles, Raven quill, Blue inkwell, Singing bell, Pocket book, Mouse trap:mouse, Midnight pie:mouse, Small clock, Sand hourglass, Warded shield, Whirling page
Lucky bookmark, Thorned book, Reading spectacles, Silver bell, Spare lamp, Leather book, Green inkwell, Clay heart, Steel quill, Humming lamp, Old wand, Tuned bell, Blue candle, Velvet chair
Paper bat, Loud scroll, Opera spectacles, Tea potion, Masked mirror, Church mirror, Star wand, Dragon book, Wise raven, Clear crystal, Page cutter:sword, Iron key, Glowing crystal, Tarot card
Pushing shelf, Moon crystal, Pocket clock, Stopped clock, Cobweb:web, Spare heart, Raven wand, Whistling quill, Black cat, Judge's stamp, Iron potion, Storm lamp, Weather globe, Glass wand
Phoenix candle, Thunder wand, Star globe, Palm page, Crossed key, Double card, Dragon scroll, Icicle crystal, Tide inkwell, Spinning book, Boiling potion, Dawn bookmark, Twin candle, Far spectacles
Hand mirror, Marker bookmark, Silver stamp, Three-headed cat, First quill, Frozen letter, Star potion, Loud bell, Second candle, Amber inkwell, Giant page, Moon inkwell, Chained book, Hunter's book
Secret map, Cold skull, Whispering book, Alchemist's potion, Halo ring, Snake scroll, Racing ladder, Tall lamp, Tight spectacles, Wolf hourglass, Green potion, Last page, Field book, Chain letter
Opening letter, Axe bookmark:sword, Clear mirror, Dragon quill, Giant mouse, Endless scroll, Burning heart, Black quill, First candle, Poison potion, Lamp shield, Mossy chair, Old calendar:page, Split card
Toothy book, Monocle:spectacles, Confetti card, Healing page, Music scroll, Ring of keys:key, Peacock quill, Bedtime book, Armoured shield, Bedsheet ghost, Hot candle, Grasping bookmark, Red stamp, Charged crystal
Stacked shelf, Salt ring, Shelf mouse, Pointed hat, Tin skull, Ink fountain:inkwell, Lucky coin, Hobby chair, Hat quill, Church bell, Fast hourglass, Many-headed bat, Old hat, Black book
Lone spectacles, Drawing map, Doll chair, Fairy ring, Black letter, Wolf mask, Deep mirror, Lucky card, Punched card, Discount stamp, Pixie potion, Dark candle, Hoarder mouse, Treasure map
Winged ladder, Third eye, Reaper skull, Endless book, Family scroll, Puzzle crystal, Joker card, Mother globe, Painted card, Gold crown, Dark moon, Storybook sword, Crossroads map, Velvet mask`,
  },
  candy: {
    words: { mana: 'sugar', cells: 'sprinkles', cell: 'sprinkle', boxes: 'candy jars', box: 'candy jar', merchant: 'cupcake baker', orbs: 'jam hearts' },
    pickups: `Sugar:cube, Jam heart, Jawbreaker shield:shield, Sugar rush:soda, Sweet tooth:lollipop, Fresh mint, Sour bear, Magic cherry, Sprinkle, Candy jar, Dark truffle, Red velvet cake, Cupcake baker:cupcake`,
    spells: `Shot sprinkle, Popping gumdrop, Fizzy bolt, Falling cookie, Cotton whirl:lollipop, Sour toffee, Bouncing jellybean, Hot syrup, Hard mint, Soda wave:soda, Gummy bear, Circling macaron, Candy cane, Popping popcorn, Ice cone, Caramel fudge, Flying waffle, Marshmallow wall:marshmallow, Sugar ghost, Donut ring:donut, Party popper`,
    passives: `Strong mint, Quick soda, Filling pie, Rolling cookie, Big sundae, Chewy toffee, Sharp cane, Long spoon, Cracked brittle:cookie, Master icing`,
    fusions: `Gingerbread family, Sprinkle party, Long cane, Gumdrop avalanche, Sour cloud, Soda storm, Sugar high
Tower of fizz, Triple batch, Cookie rain, Three swirls, Cotton twister, Sour overload, Sour breath
Bean spray, Bean burst, Caramel blast, Five syrups, Burnt sugar, Mint winter, Endless mints
Hot mints, Soda flood, Fizzing steam, Bear party, Bear dash, Bear claws, Macaron parade
Two giant macarons, Cane crossfire, Twisting cane, Rainbow cane, Popcorn riot, Frozen popcorn, Popcorn push
Ice cream flowers, Brain freeze, Fudge lake, Rolling fudge, Waffle sunrise, Waffle frenzy, King waffle
One giant cane, Standing canes, Seven waffles, Marching cookies, Runaway gumdrop, Forked toffee, Eye of the swirl
Heavy swirl, Bottomless bowl, Chain of beans, Circling popcorn, One sticky spot, Ring of macarons, Breaking ice pops
Loose toffee, Bursting mallow, Seven hops, Endless donut, Open recipe, One big batch, Clockwork bakery`,
    items: `Warm pie, Slippery gumdrop, Rising cupcake, Candy scoop:spoon, Tiny bear, Red cherry, Sharp cane, Cough syrup, Quick soda, Ginger cookie, Fortune cookie, Cracked lollipop, Hot fudge, Sour cane
Snow cone, Bear jar, Paper macaron, Clear mint, Dark jellybean, Blue berry, Long whistle, Recipe spoon, Giant gumdrop, Lunch waffle, Small pretzel, Quick mint, Bubble gum, Swirl lollipop
Lucky mint, Prickly toffee, Extra spoon, Silver mint, Glowing gum, Hard toffee, Green jellybean, Jelly heart, Hard jellybean, Popping soda, Frosted donut, Twin cherry, Blue gumdrop, Velvet cake
Airy marshmallow, Cherry popper, Candy lens, Hot soda, Party mask, Glazed pretzel, Star sprinkle, Fire toffee, Night cookie, Clear gumdrop, Pie cutter:pie, Sticky toffee, Glowing jellybean, Mixed sprinkle
Heavy donut, Moon cookie, Slow lollipop, Stopped clock, Sticky syrup, Spare heart, Bear spoon, Loud whistle, Black jellybean, Rock cake, Melting fudge, Shocking bolt, Weather lollipop, Glass cane
Burnt marshmallow, Thunder cane, Star cookie, Spun lollipop, Sour toffee, Double jellybean, Chilli syrup, Frosted crown, Wave whistle, Spinning donut, Bubbling syrup, Dawn waffle, Twin cupcake, Far lens
Mirror macaron, Party popper, Silver sprinkle, Triple cone, First sprinkle, Frozen berry, Star jar, Loud popper, Second heart, Amber syrup, Mega sundae, Sipping soda, Tied pretzel, Counting cookie
Candy map, Cold cone, Smart cookie, Mixing icing, Glazed ring, Sour berry, Rolling macaron, Tall sundae, Tight cane, Midnight cake, Green gum, Last cherry, Taste spoon, Chain popcorn
Opening popper, Hard pretzel, Clear soda, Dragon toffee, Titan cookie, Endless pretzel, Burning heart, Black cherry, First cake, Bitter mint, Sugar shield, Soft marshmallow, Advent cookie, Split macaron
Hungry jar, Round lens, Confetti sprinkle, Fresh berry, Music popper, Ring of canes:cane, Peacock lollipop, Mini cupcake, Waffle shield, Marshmallow ghost, Hot truffle, Twisted cane, Marked gum, Coiled toffee
Stacked macaron, Salted ring, Naughty bear, Wafer hat, Tin jar, Soda fountain:soda, Lucky coin, Magic cone, Hat pretzel, Dinner bell, Fast popcorn, Many-headed bear, Old cookie, Black truffle
Single cherry, Baker's spoon, Dollhouse cake, Fairy donut, Naughty cookie, Wolf mask, Deep sundae, Lucky gum, Waffle grid:waffle, Sale cupcake, Pixie sprinkle, Dark cake, Greedy bear, Treasure jar
Winged donut, Third eye, Reaper cane, Endless gum, Family pie, Fudge cube, Joker lollipop, Mother cupcake, Surprise truffle, Gold crown, Dark macaron, Sword in the cake:sword, Crossed cane, Velvet truffle`,
  },
};
