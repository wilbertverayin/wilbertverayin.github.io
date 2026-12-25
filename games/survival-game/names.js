// Magic Survival's names, switched on and off by the player. Remove this file's script tag from index.html and only our own names remain.
var useNames;
{
const swaps = [];
const set = (table, at, text) => text.trim().split('\n').forEach(row => row.split(',').forEach(pair => {
  const [id, name] = pair.trim().split('=');
  if (!table[id]) throw Error('names.js: no ' + id);
  swaps.push([table[id], at, table[id][at], name]);
}));
set(SPELLS, 'name', `bolt=Magic Bolt,fire=Fireball,thunder=Thunderstorm,meteor=Meteor,cyclone=Cyclone,shock=Electric Shock,energy=Energy Bolt,flame=Incineration,hail=Blizzard,wave=Tsunami,spirit=Spirit
sat=Satellite,ray=Arcane Ray,zone=Electric Zone,nova=Frost Nova,lava=Lava Zone,flash=Flash Shock,shield=Shield,cloak=Cloaking,circle=Magic Circle,purge=Armageddon`);
const forks = {};
for (const id in FORKS) for (const group of FORKS[id]) for (const b in group) forks[`${id}.${b}`] = group[b];
set(forks, 0, `bolt.arrow=Magic Arrow,bolt.rocket=Fireworks,bolt.trio=Fission,bolt.quick=Chain Casting,bolt.wild=Fire at Will,bolt.twins=Doppelganger
fire.big=Big Bang,fire.gas=Toxic Gas,fire.drift=Constellation,thunder.clap=Thunderclap,thunder.wide=Lightning Explosion,thunder.judge=Judgment
meteor.crater=Volcanic Eruption,meteor.shower=Meteor Shower,meteor.giant=Asteroid,cyclone.squall=Extreme Weather,cyclone.coil=Electric Orb,cyclone.hollow=Void
shock.chain=Chain Lightning,shock.surge=High Output,shock.seek=Superconductivity,energy.back=Charged Particle,energy.buzz=Spark,energy.burst=Flare
flame.ramp=Flamestrike,flame.pair=Pyromaniac,flame.three=Cerberus Flame,hail.cold=Sub-Zero,hail.heavy=Shooting Star,hail.fire=Conflagration
wave.cross=Pole,wave.tide=Siren's Song,wave.flood=Great Eruption,spirit.rush=Magic Missile,spirit.blade=Magic Blade,spirit.queen=Familiar
sat.sling=Anti-Gravity,sat.rings=Will o' the Wisp,sat.moon=Nuclear Fusion,ray.mirror=Reflect,ray.spin=Disintegration Ray,ray.prism=Electromagnetic Burst
zone.volt=Electricity Blast,zone.stun=EMP,zone.pulse=Fire Aura,nova.deep=Absolute Zero,nova.three=Ice Age,nova.quake=Earthquake
lava.melt=Melt,lava.drops=Crater,lava.vat=Magma Eruption,flash.core=Wipeout,flash.many=Ragnarok,flash.rake=Satan's Nails
shield.thick=Barrier,shield.recast=Reconstruct,shield.shatter=Destruction Field,cloak.long=Mirage,cloak.snap=Space Warp,cloak.feed=Soul Harvest
circle.calm=Unleash Mana,circle.gift=Material Synthesis,circle.grand=Great Magic Circle,purge.sap=Apocalypse,purge.mend=Rapture,purge.eager=Doom Prophet`);
set(FUSIONS, 0, `avatar=Avatar,pyro=Pyrotechnics,blaster=Blaster,demon=Demon Equation,plague=Black Death,tempest=Lightning Bolts,wrath=Empyrean Wrath,pillar=Astrape,impact=Great Impact,climate=War Climate,ruler=Ruler of Storms
vortex=Vortex,overload=Current Overload,breath=Lightning Breath,spray=Crazed Spray,origin=Origin Explosion,inferno=Inferno,dragon=Breath of Fire,hellfire=Hellfire,winter=Winter Storm,genesis=Genesis,ether=Ether Blaze
deluge=Great Flood,phoenix=Phoenix,nova9=Supernova,spear=Mana Spear,sword=Telekinetic Sword,field=Magnetic Field,hyperion=Hyperion,bombard=Energy Bombardment,terra=Terra Current,rainbow=Prism Spray
destroyer=Destroyer,frozen=Frozen Heart,meissner=Meisner Effect,blossom=Snowflake Blossom,rift=Great Rift,furnace=Furnace,sun=Age of the Sun,gate=Gate,frenzy=Frenzy,exidium=Exidium,soul=Soul Blade,glacium=Glacium,discharge=Discharge`);
set(PASSIVES, 0, `atk=Intelligence,cd=Fast Casting,hp=Vitality,speed=Haste,size=Arcane Effuse,dur=Concentration,crit=Snipe,pick=Explorer,critM=Rupture,fus=Advanced Magic`);
set(KNACKS, 0, `kFire=Lord of Fire,kStorm=Stormy Clouds,kWild=Nature's Wrath,kLight=Energy Engineering,kAtk=Arcana,kLife=Guardian Angel,kQuiet=Silent Casting,kWar=War Magic,kTime=Timekeeper,kRoam=Pioneer,kSmite=Smite
kSeal=Seal,kCurse=Curse,kAll=Chakra,kOrbs=Mana Factory,kBlood=Blood Magic,kRush=Adrenaline,kTank=Juggernaut,kPrayer=Priest,kElite=Eldritch,kChest=Noblesse`);
set(ITEMS, 1, `pack=Blood Pack,cape=Shadow Cape,powder=Gunpowder,bag=Spell Bag,sample=Sample,ruby=Ruby,aim=Target,potion=HP Potion,broom=Broom,root=Mandrake,scroll=Magic Scroll,bow=Rainbow,torch=Torch,rod=Lightning Rod
snow=Snowman,fly=Firefly,orb=Glass Orb,prism=Crystal Prism,crow=Crow,sap=Sapphire,harp=Harp,tome=Magic Grimoire,virus=Virus,meat=Meat,cog=Cogwheel,glass=Hourglass,force=Force Field,totem=Totem,clover=Four-Leaf Clover
rose=Rose,cap=Mortarboard,cross=Crucifix,lantern=Lantern,scale=Dragonscale,aurora=Aurora,golem=Golem Core,bullet=Magic Bullet,batt=Battery,staff=Ancient Tree Staff,harmony=Harmony,mflame=Mana Flame,scape=Spell Cape
breeze=Breeze,bomb=Bomb,radar=Radar,grail=Holy Grail,mask=Masked Ball,stain=Stained Glass,star=Shuriken,newt=Salamander,owl=Owl,diamond=Diamond,guill=Guillotine,magnet=Electromagnet,ore=Mana Ore,tarot=Tarot Card
push=Gravity Orb,moon=Moon Crystal,watch=Pocket Watch,stop=Clockwork,web=Spiderweb,heart=Second Heart,wand=Magic Wand,ether=Ether Arrow,cat=Black Cat,hammer=Siege Hammer,cauldron=Cauldron,lightn=Lightning
weather=Weather Controller,scepter=Mana Scepter,phoenix=Phoenix's Bow,mjol=Mjolnir,gate=Dimensional Gate,palm=Palm Leaf Fan,cable=Electric Cable,arm=Machine Arm,breath=Dragon's Breath,crown=Snowflake Crown
flute=Wave-calming Flute,saw=Circular Sawblade,sulfur=Sulfur,spear=Gàe Bolg,candle=Candlestick,clair=Clairvoyance,mirror=Mirror,flag=War Flag,merc=Mercury,chimera=Chimera,free=The Freeshooter,skadi=Skadi,starl=Starlight
asi=ASI,undead=Undead,stone=Philosopher's Stone,amp=Amplifier,sip=Ether,sealm=Magic Seal,hunter=Hunter,map=Treasure Map,cyborg=Cyborg,ai=AI Magic,tongue=Dragontongue,halo=Halo,basil=Basilisk,jet=Jet Engine
bolt9=Longinus' Spear,plasma=Plasma,desp=Desperado,uran=Uranium,msword=Magic Sword,genome=Genome Map,maiden=Iron Maiden,ballista=Ballista,axe=Executioner's Ax,sacro=Sacrosanct,dmagic=Dragon's Magic,titan=Titan's Power
ouro=Ouroboros,dheart=Dragon's Heart,widow=Widowmaker,creation=Creation`);
set(FUSIONS, 0, `genocide=Genocide,plasmaRay=Plasma Ray,brandish=Brandish,flameStorm=Flame Storm,ghastly=Ghastly Rampage,heart=Heart of Lightning,superC=Super Cyclone,neutron=Neutron Generation,blackhole=Black Hole,reaction=Reaction
calibrate=Lightning Calibration,orbital=Orbital Strike,photon=Photon Explosion,teleport=Teleport,perpetual=Perpetual Engine,gateC=Gate of Creation,overmind=Overmind,deus=Deus Ex Machina`);
set(KNACKS, 0, `kCap=Doctor,kTao=Taoist,kShop=Florist`);
set(ITEMS, 1, `mutagen=Mutagen,mshield=Mana Shield,organic=Organic Shield,calendar=Celestial Calendar,module=Magitech Module,mimic=Mimic,oculus=Oculus,carnival=Carnival,leaf=World Tree Leaf,pandora=Pandora's Box,keyring=Keyring,eye=Watcher's Eye
story=Storybook,aegis=Aegis,wraith=Wraith,core=Core Energy,tentacle=Otherworldly Tentacle,brand=Brand,circuit=Mana Circuit,pyramid=Pyramid,exor=Exorcism,imp=Imp,hat=Wizard's Hat,robot=Robot,fountain=Magic Fountain,coin=Coin,unicorn=Unicorn
assas=Assassination,bell=Death's Bell,spacetime=Space-time Circuit,hydra=Hydra,merlin=Merlin's Cape,necro=Necronomicon,single=Singularity,geom=Geometry,toy=Toy Castle,domain=Domain of Power,roster=Roster,wolf=Werewolf,abyss=Abyss
roulette=Golden Roulette,matrix=Matrix,bouquet=Bouquet,opul=Opulence,accel=Accelerator,overM=Transcendence,scythe=Reaper's Scythe,akashic=Akashic Record,dna=DNA,cube=Cube,joker=Joker,gaia=Gaia,holy=Holy Chest,crownL=Crown,eclipse=Eclipse
excal=Excalibur,nexus=Nexus,countess=Countess,fairy=Fairy,occult=Occult,goblin=Goblin`);
set(SETS, 0, `ego=Ego Sword,nightmare=Nightmare,red=Red Dragon,venom=Venom,avalon=Avalon,oracle=Oracle,angel=Archangel,five=The Fifth Element,reaper=Necromancer,deadeye=Deadeye,trick=Trickster,sniper=Sniper,nuclear=Nuclear,zero=Zero-to-Hundred
arbiter=Arbiter,chronos=Chronos,monarch=Monarch,godhand=Godhand,paladin=Paladin,agi=AGI,hunt=Treasure Hunter,blood=Blood Moon,breaker=Heartbreaker,wonder=Wonderland,cosmic=Cosmic Horror,android=Android,gravity=Gravity,genius=Genius
elixir=Elixir,factor=Healing Factor,steam=Steampunk,nymph=Nymph,chaos=Chaos,genie=Genie,machine=War Machine,opus=Magnum Opus,architect=Architect
conflux=Conflux,butcher=Butcher,gilga=Gilgamesh,homun=Homunculus,broker=Broker,requiem=Requiem,fanatic=Fanatic,medusa=Medusa,dominus=Dominus`);
for (const [row, , , name] of [...swaps]) for (const id in SPELLS) if (row === SPELLS[id] && SETS['m_' + id]) swaps.push([SETS['m_' + id], 0, SETS['m_' + id][0], `Mastery: ${name}`]);
set(CLASSES, 0, `wizard=Wizard,astronomer=Astronomer,cryomancer=Cryomancer,shaman=Shaman,warlock=Warlock,arcanist=Arcanist,summoner=Summoner,bishop=Bishop,occultist=Occultist,druid=Druid,pyromancer=Pyromancer,sorcerer=Sorcerer
alchemist=Alchemist,scholar=Scholar,witch=Witch,electromancer=Electromancer,arbiter=Arbiter,archmage=Archmage,archaeologist=Archaeologist,magician=Magician,mage=Mage,battlemage=Battlemage,warlord=Warlord,black=Black Mage`);
set(RESEARCH, 0, `atk=Intelligence,hp=Vitality,mana=Mana Refining,cd=Fast Casting,crit=Snipe,taken=Resistance,evade=Agility,speed=Haste,regen=Regeneration,pick=Explorer,size=Arcane Effuse,dur=Concentration,spare=Recycle,four=Analysis
rune=Blessing,wake=Awakening,grow=Growth,help=Support,luck=Luck,loot=Loot`);
set(ULTS, 0, `wrath=Stormbringer,sword=Aura Blade,climate=Ground Zero,demon=Nemesis,frenzy=Berserk,vortex=Darkness,neutron=Omega,plasmaRay=Quantum Laser,tempest=Death Storm,inferno=Inquisitor,deluge=Mega Tsunami,blossom=Zero Nova
origin=Blitz,hyperion=Abaddon,avatar=Equilibrium,heart=Arc,impact=Giant Impact,meissner=Lockdown,teleport=Hallucination,gate=Ascension,field=Core,genesis=Cosmos,sun=Overload,destroyer=Terminator`);
useNames = on => { for (const [row, at, ours, theirs] of swaps) row[at] = on ? theirs : ours; };
}
