export type ArcEnemy = {
  id: string;
  name: string;
  alias: string;
  size: "Small" | "Medium" | "Large" | "Boss";
  classification: string;
  armored: boolean;
  habitat: string;
  behavior: string;
  flavor: string;
  tactics: string[];
  countermeasures: string[];
  loot: string[];
  threatLevel: "Moderate" | "Elevated" | "Severe" | "Cataclysmic";
  xp: string;
  icon: string;
  art: string;
  signalLink?: string;
};

export const arcEnemies: ArcEnemy[] = [
  {
    id: "wasp",
    name: "Wasp",
    alias: "Rust Belt Hummingbird",
    size: "Small",
    classification: "Aerial scout",
    armored: false,
    habitat: "Sky canals carved between half-collapsed skyscrapers",
    behavior:
      "Packs orbit targets with jittery spirals, flashing a red laser before spitting light ammo volleys.",
    flavor:
      "In the shattered skylanes it flits like a neon swallowtail, sketching jittery hunting grids across rusted canals. Raiders say the air cools a beat before the ruby warning laser ignites.",
    tactics: [
      "Arrive as the first wave when Snitches flare",
      "Use erratic orbits to draw Raiders into open plazas",
      "Harass until heavier ARC join the hunt",
    ],
    countermeasures: [
      "Pop thrusters with burst-fire weapons",
      "Prioritize perimeter watch—silence the Snitch before Wasps bloom",
    ],
    loot: ["ARC Alloy", "ARC Powercell", "Wasp Driver", "Light Ammo"],
    threatLevel: "Moderate",
    xp: "100 XP / 200 XP loot",
    icon: "/assets/icons/wasp.svg",
    art: "/assets/images/wasp.webp",
    signalLink: "Answers Snitch flares and harmonizes with Hornet escorts",
  },
  {
    id: "hornet",
    name: "Hornet",
    alias: "Shield-Shearer",
    size: "Medium",
    classification: "Aerial enforcer",
    armored: true,
    habitat: "Sky patrols shadowing Wasps or Bastion convoys",
    behavior:
      "Escorts heavier squads while its dart gun telegraphs shots with ruby lasers that stun shields on impact.",
    flavor:
      "Hornets ride the same thermal ladders as osprey, shadowing convoys until the prey hesitates. When they finally dive the whole swarm realigns, turning alleys into wind tunnels of stun fire.",
    tactics: [
      "Targets medics and shield bearers first",
      "Stuns Raiders to set up follow-up barrages",
      "Slides between ruins making use of thermal updrafts",
    ],
    countermeasures: [
      "Clip rear thrusters—the only consistently unarmored panel",
      "Use heavy ammo or Showstopper cannons to knock armor loose",
    ],
    loot: ["ARC Alloy", "ARC Powercell", "Hornet Driver", "Medium Ammo"],
    threatLevel: "Elevated",
    xp: "150 XP / 250 XP loot",
    icon: "/assets/icons/hornet.svg",
    art: "/assets/images/hornet.webp",
    signalLink: "Respawns alongside Wasps when Snitches squeal",
  },
  {
    id: "snitch",
    name: "Snitch",
    alias: "Sky Herald",
    size: "Small",
    classification: "Scout drone",
    armored: false,
    habitat: "Thermals above plazas and canyon inlets",
    behavior:
      "Tri-rotor scout that unfurls a magnesium flare calling 2 Wasps + 1 Hornet the moment it spots motion.",
    flavor:
      "Snitches glitter like windborne jellyfish, pulsing magnesium whenever their triplet eyes catch motion. Each flare is a mating call for heavier ARC, and the skyline answers within minutes.",
    tactics: [
      "Hangs just outside carbine range",
      "Paints Raiders with blue beams before detonating flares",
      "Keeps skies saturated with reinforcements",
    ],
    countermeasures: [
      "Treat as priority zero—shoot on sight",
      "Break line of sight using rooftops before it finishes the flare wind-up",
    ],
    loot: ["ARC Alloy", "ARC Powercell", "ARC Synthetic Resin", "Snitch Scanner"],
    threatLevel: "Moderate",
    xp: "100 XP / 200 XP loot",
    icon: "/assets/icons/snitch.svg",
    art: "/assets/images/snitch.webp",
    signalLink: "Catalyst that summons aerial kill-boxes",
  },
  {
    id: "tick",
    name: "Tick",
    alias: "Barnacle Spider",
    size: "Small",
    classification: "Ambush crawler",
    armored: false,
    habitat: "Dark tunnel ceilings and bunker vents awakened by Probe rumbles",
    behavior:
      "Drop in synchronized pairs, chirp for a beat, then latch onto armor seams to siphon power.",
    flavor:
      "Ticks cling upside down like copper barnacles, waiting for bootsteps to vibrate the tunnel skin. Their release is sudden, almost polite, before the siphons glow ultraviolet.",
    tactics: [
      "Hide on ceilings until Probes or footsteps rattle them awake",
      "Latch to immobilize Raiders for larger ARC",
    ],
    countermeasures: [
      "Carry Looting MK.2 for emergency EM pops",
      "Use melee or shotgun blasts before they leap",
    ],
    loot: ["ARC Alloy", "Tick Pod"],
    threatLevel: "Moderate",
    xp: "50 XP / 100 XP loot",
    icon: "/assets/icons/tick.svg",
    art: "/assets/images/tick.webp",
    signalLink: "Awakened by Probe subharmonics",
  },
  {
    id: "pop",
    name: "Pop",
    alias: "Martyr Spark",
    size: "Small",
    classification: "Rolling bomber",
    armored: false,
    habitat: "Improvised roadblocks near Harvester forges",
    behavior:
      "Charges body heat with escalating beeps before self-detonating, scattering crude explosives bonded with ARC dust.",
    flavor:
      "Pops roll out of roadside nests like ember-coated seeds, their casings rattling with homemade shrapnel. Locals swear you can taste ozone on the wind seconds before they martyr themselves.",
    tactics: [
      "Rushes down narrow alleys to deny retreat",
      "Detonations cover Bastion pushes",
    ],
    countermeasures: [
      "Tag in HUD amber to prevent friendly-fire confusion with Fireballs",
      "Explode them from afar—chain reactions clear groups",
    ],
    loot: ["ARC Alloy", "ARC Powercell", "Crude Explosives", "Pop Trigger"],
    threatLevel: "Moderate",
    xp: "50 XP / 100 XP loot",
    icon: "/assets/icons/pop.svg",
    art: "/assets/images/pop.webp",
  },
  {
    id: "fireball",
    name: "Fireball",
    alias: "Forge Scarab",
    size: "Small",
    classification: "Rolling flamethrower",
    armored: true,
    habitat: "Oil-slicked gullies guarding Surveyor nests",
    behavior:
      "Patrols in arcs, opening an iris to unleash close-range firewalls that also warm sister Surveyors.",
    flavor:
      "Fireballs patrol slag gullies the way beetles trace sap lines, keeping heat in constant circulation. Where they pause, the ground bakes into glassy scales that guide Surveyors home.",
    tactics: [
      "Spews flame to block corridors then retreats behind heat haze",
      "Pairs with Pops to confuse Raiders",
    ],
    countermeasures: [
      "Wait for iris to bloom, then snipe the glowing core",
      "Stay outside flamethrower cone—height advantage is huge",
    ],
    loot: ["ARC Alloy", "ARC Powercell", "Fireball Burner"],
    threatLevel: "Elevated",
    xp: "100 XP / 100 XP loot",
    icon: "/assets/icons/fireball.svg",
    art: "/assets/images/fireball.webp",
  },
  {
    id: "surveyor",
    name: "Surveyor",
    alias: "Runaway Librarian",
    size: "Medium",
    classification: "Recon sphere",
    armored: true,
    habitat: "Rolling arcs across slag flats and dam spillways",
    behavior:
      "Glides in graceful curves, stopping to scan and etch crystalline map stacks before sprinting away.",
    flavor:
      "Surveyors move with the unhurried confidence of tortoises, pausing to etch fresh cartography into their shells. When startled they bolt in luminous dashes that stitch the flats together.",
    tactics: [
      "Broadcasts Raider coordinates while fleeing",
      "Rams at blistering speed when cornered",
    ],
    countermeasures: [
      "Strike during scans when the core vents",
      "Use grenades to break armored plates as it flees",
    ],
    loot: ["ARC Alloy", "ARC Powercell", "ARC Motion Core", "Surveyor Vault"],
    threatLevel: "Elevated",
    xp: "200 XP / 300+ XP loot",
    icon: "/assets/icons/surveyor.svg",
    art: "/assets/images/surveyor.webp",
    signalLink: "Fireballs sometimes pause to keep Surveyors limber",
  },
  {
    id: "turret",
    name: "Turret",
    alias: "Coffin Gun",
    size: "Small",
    classification: "Static interior defense",
    armored: false,
    habitat: "Bunker hallways and vault walls",
    behavior:
      "Swivels to hose intruders with bullet storms before seed circuits regrow replacement barrels.",
    flavor:
      "Turrets sprout from bunker walls like chrome mushrooms, blooming fresh barrels every season. They pivot lazily until prey commits, then their bullet squalls arrive without warning.",
    tactics: [
      "Cover narrow choke points",
      "Recycle quickly unless bases are fully scrapped",
    ],
    countermeasures: [
      "Slice line-of-sight with smoke or corners",
      "Burst them before pushing deeper into facilities",
    ],
    loot: ["ARC Alloy", "Light Ammo", "Simple Gun Parts"],
    threatLevel: "Moderate",
    xp: "100 XP / 200 XP loot",
    icon: "/assets/icons/turret.svg",
    art: "/assets/images/turret.webp",
  },
  {
    id: "sentinel",
    name: "Sentinel",
    alias: "Parapet Eye",
    size: "Medium",
    classification: "Stationary overwatch",
    armored: false,
    habitat: "Rooftop crowns and bridge parapets",
    behavior:
      "Tracks white lines across dust until line-of-sight is perfect, then fires a singular heavy round.",
    flavor:
      "Sentinels favor breeze-swept parapets, watching dust trails the way hawks read tide lines. A single shot is all they offer, a thunderclap that rings down entire districts.",
    tactics: [
      "Locks down plazas with sniper fire",
      "Focuses high ground overlooking resource nodes",
    ],
    countermeasures: [
      "Crack the yellow focusing capsule to force self-meltdown",
      "Break sight with smoke plumes or verticality",
    ],
    loot: ["ARC Alloy", "ARC Motion Core", "Sentinel Firing Core", "Heavy Ammo"],
    threatLevel: "Elevated",
    xp: "200 XP / 300 XP loot",
    icon: "/assets/icons/sentinel.svg",
    art: "/assets/images/sentinel.webp",
  },
  {
    id: "rocketeer",
    name: "Rocketeer",
    alias: "Thunder Finch",
    size: "Large",
    classification: "Aerial artillery",
    armored: true,
    habitat: "Thermal columns above dams and launch pads",
    behavior:
      "Stalks prey with four yellow lasers that converge crimson before unleashing guided missile sheets.",
    flavor:
      "Rocketeers roost on thermal spires where air thins to silver, patient as vultures. Only when four targeting beams braid into one does the storm finally descend.",
    tactics: [
      "Paints targets then volleys AoE rockets",
      "Uploads a modem-wail telemetry dump when crashing",
    ],
    countermeasures: [
      "Heavy ammo at thrusters or glowing core during reload",
      "Showstopper cannons can stun-lock it out of the sky",
    ],
    loot: [
      "ARC Alloy",
      "ARC Powercell",
      "ARC Motion Core",
      "Rocketeer Driver",
      "Heavy Gun Parts",
    ],
    threatLevel: "Severe",
    xp: "500 XP / 200 XP per part",
    icon: "/assets/icons/rocketeer.svg",
    art: "/assets/images/rocketeer.webp",
  },
  {
    id: "bastion",
    name: "Bastion",
    alias: "Walking Pillbox",
    size: "Large",
    classification: "Ground juggernaut",
    armored: true,
    habitat: "Predictable loops around resource stockpiles with hornet escorts",
    behavior:
      "Lumbers forward and looses minigun torrents after a metal-splitting screech, shielding convoys with sheer presence.",
    flavor:
      "Bastions lumber with glacier patience, dragging contrails of dust that mark patrol loops for months. Scavenger birds roost on their armor, hopping off only when the miniguns scream awake.",
    tactics: [
      "Uses escorts to swat aerial threats",
      "Stomps to pin Raiders while its gun sweeps arcs",
    ],
    countermeasures: [
      "Target yellow kneecaps to topple it",
      "Focus exposed rear coolant cylinder once it pitches forward",
    ],
    loot: ["ARC Alloy", "ARC Powercell", "Bastion Cell", "Medium Gun Parts"],
    threatLevel: "Severe",
    xp: "500 XP destroy / 500 XP loot",
    icon: "/assets/icons/bastion.svg",
    art: "/assets/images/bastion.webp",
    signalLink: "Hornet husks nearby prove mutualistic escorts",
  },
  {
    id: "bombardier",
    name: "Bombardier",
    alias: "Storm Calligrapher",
    size: "Large",
    classification: "Artillery walker",
    armored: false,
    habitat: "Stella Montis ridgelines and wetlands berms",
    behavior:
      "Launches mortar sequences that trace logarithmic spirals, painting equations of destruction across the battlefield.",
    flavor:
      "Bombardiers write spirals into the sky like calligrapher crabs etching wet sand. Each barrage sheds metallic pollen that later sprouts scaffolds for the next chassis.",
    tactics: [
      "Relies on twin Spotters to lase targets",
      "Seeds metallic spores that may rebuild future chassis",
    ],
    countermeasures: [
      "Delete Spotters to blind the battery (briefly)",
      "Hammer exposed core immediately after firing cycle",
      "Grenades end them in four or five hits",
    ],
    loot: [
      "ARC Alloy",
      "ARC Powercell",
      "ARC Performance Steel",
      "Bombardier Cell",
      "Launcher Ammo",
    ],
    threatLevel: "Severe",
    xp: "High",
    icon: "/assets/icons/bombardier.svg",
    art: "/assets/images/bombardier.webp",
    signalLink: "Spotters respawn from uplink nodes if left unchecked",
  },
  {
    id: "spotter",
    name: "Spotter",
    alias: "Gleaming Remora",
    size: "Medium",
    classification: "Aerial adjunct",
    armored: false,
    habitat: "Thermal updrafts hugging Bombardier formations",
    behavior:
      "Floats just above dust plumes, bathing Raiders in guidance lasers until Bombardier shells collapse the ground.",
    flavor:
      "Spotters hover like pilot fish, brushing Bombardier hulls with guiding light. They hum mournfully when their partner falls, rising straight toward the cloudline to tattle.",
    tactics: [
      "Operate in bonded pairs",
      "Ascend skyward to transmit obituaries upon Bombardier death",
    ],
    countermeasures: [
      "Clip thrusters to cause crash spirals",
      "Focus both in quick succession to slow respawn timer",
    ],
    loot: ["ARC Alloy fragments"],
    threatLevel: "Moderate",
    xp: "—",
    icon: "/assets/icons/spotter.svg",
    art: "/assets/images/spotter.webp",
  },
  {
    id: "leaper",
    name: "Leaper",
    alias: "Cliff Strider",
    size: "Large",
    classification: "Armored arachnid",
    armored: true,
    habitat: "Cliff faces and crane yards with vertical lanes",
    behavior:
      "Vaults impossible gaps then slams down with concussive waves; eye clusters glow like melted glass as leg joints hiss.",
    flavor:
      "Leapers treat the city like a canyon rim, perching on cranes before pouncing in parabolic arcs. Witnesses say the air tastes metallic a heartbeat before their shockwaves bloom.",
    tactics: [
      "Claims rooftops to rain melee shockwaves",
      "Never retreats—either takes the high ground or dies on it",
    ],
    countermeasures: [
      "Blaze grenades spook it, exposing belly plates",
      "Focus leg joints to immobilize",
    ],
    loot: [
      "ARC Alloy",
      "ARC Performance Steel",
      "Advanced ARC Powercell",
      "Leaper Pulse Unit",
    ],
    threatLevel: "Severe",
    xp: "500 XP destroy / 600 XP loot",
    icon: "/assets/icons/leaper.svg",
    art: "/assets/images/leaper.webp",
  },
  {
    id: "queen",
    name: "The Queen",
    alias: "Solar Basilica",
    size: "Boss",
    classification: "Harvester guardian",
    armored: true,
    habitat: "Manifest only when a Harvester anchors in shallow lakes or launch pads",
    behavior:
      "Twin artillery pods and a beam that carbonizes soil into obsidian ribbons while shielding brood operations.",
    flavor:
      "Queens surface only when harvesters sanctify a site, rising like solar flares through coastal mist. Her artillery pods rotate slowly, counting liturgies before each beam releases.",
    tactics: [
      "Lingers longest on medics, prioritizing logistics nodes",
      "Acts as matriarchal guard over Harvester maternity wards",
    ],
    countermeasures: [
      "Coordinate heavy teams—solo attempts are suicide",
      "Use obsidian ribbons as improvised cover between volleys",
    ],
    loot: [
      "ARC Alloy",
      "ARC Circuitry",
      "Advanced ARC Powercell",
      "Queen-specific cells",
    ],
    threatLevel: "Cataclysmic",
    xp: "Boss-tier",
    icon: "/assets/icons/queen.svg",
    art: "/assets/images/queen.webp",
    signalLink: "Only manifests alongside a Harvester and its brood",
  },
  {
    id: "matriarch",
    name: "Matriarch",
    alias: "The Last Cathedral",
    size: "Boss",
    classification: "Apex sentinel",
    armored: true,
    habitat: "Rare Acerra Spaceport alignments inside energy domes",
    behavior:
      "Projects a shimmering shield that can only be pierced from within; her children self-immolate to patch fractures.",
    flavor:
      "The Matriarch feels less like a machine than weather, her shield dome breathing like a tidepool lung. Inside, the air tastes of copper and hymns until the reactor finally exhales.",
    tactics: [
      "Cycles rocket fire with gas mortars",
      "Prioritizes crushing intruders who linger outside the dome",
    ],
    countermeasures: [
      "Enter the dome to deal damage—timed pushes win",
      "Strike when armor plates peel back to reveal the red core",
    ],
    loot: [
      "ARC Alloy",
      "Matriarch Reactor",
      "Magnetic Accelerator",
      "Aphelion Blueprint",
    ],
    threatLevel: "Cataclysmic",
    xp: "1000 XP / legendary loot",
    icon: "/assets/icons/matriarch.svg",
    art: "/assets/images/matriarch.webp",
    signalLink: "Reactor trophies adorn Speranza's council chamber",
  },
  {
    id: "shredder",
    name: "Shredder",
    alias: "Corridor Butcher",
    size: "Medium",
    classification: "Heavy corridor sweeper",
    armored: true,
    habitat: "Stella Montis halls and cramped infrastructure",
    behavior:
      "Exhales ricocheting shrapnel bursts and charges humming before releasing a cone of flechettes.",
    flavor:
      "Shredders stalk corridors with the patience of culvert crocodiles, humming low to shake dust from the ducts. When the flechette cone fires, casings rain like sleet for several minutes.",
    tactics: [
      "Uses tight geometry to bounce shrapnel for maximum carnage",
      "Charges to erase cover-hugging Raiders",
    ],
    countermeasures: [
      "Grenades or Trigger 'Nades timed mid-charge ('Blue Clipping')",
      "Target cobalt propulsion jets to stagger",
    ],
    loot: ["ARC Alloy", "ARC Powercell", "Shredder Gyro", "Shotgun Ammo"],
    threatLevel: "Severe",
    xp: "200 XP / 250 XP loot",
    icon: "/assets/icons/shredder.svg",
    art: "/assets/images/shredder.webp",
  },
];
