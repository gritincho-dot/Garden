import { CardDef, PlantDef, PlantCategory, SvgFamily, PlantColorPalette, PlantRarity, Suit } from "./game-types";

// ─── Card definitions (50+) ──────────────────────────────────────────────────

function card(
  id: string, name: string, rarity: CardDef["rarity"], value: number,
  suit: CardDef["suit"], theme: CardDef["theme"], iconName: string,
  desc: string, effects: CardDef["effects"], shopCost: number
): CardDef {
  return { id, name, rarity, value, suit, theme, iconName, description: desc, effects, shopCost };
}

export const CARDS: Record<string, CardDef> = {
  // ── Water suit ──────────────────────────────────────────────────────────────
  water:          card("water",         "Water",          "common",    1, "water", "blue",      "droplet",       "+15 Health, +5 Growth",         { health: 15, growth: 5 },             10),
  mist:           card("mist",          "Mist",           "rare",      6, "water", "cyan",      "cloud",         "+25 Health, +15 Happiness",      { health: 25, happiness: 15 },         30),
  rainwater:      card("rainwater",     "Rainwater",      "common",    2, "water", "blue",      "cloud-rain",    "+20 Health, +5 Happiness",       { health: 20, happiness: 5 },          10),
  deepwater:      card("deepwater",     "Deep Water",     "uncommon",  3, "water", "blue",      "waves",         "+35 Health",                     { health: 35 },                        20),
  morningdew:     card("morningdew",    "Morning Dew",    "uncommon",  3, "water", "cyan",      "droplets",      "+15 Health, +15 Happiness",      { health: 15, happiness: 15 },         20),
  drip:           card("drip",          "Drip Water",     "common",    2, "water", "cyan",      "droplet",       "+25 Health",                     { health: 25 },                        10),
  seaweed:        card("seaweed",       "Seaweed",        "uncommon",  4, "water", "teal",      "leaf",          "+15 Health, +15 Growth, +10 Joy", { health: 15, growth: 15, happiness: 10 }, 20),
  aquamist:       card("aquamist",      "Aqua Mist",      "uncommon",  3, "water", "cyan",      "wind",          "+20 Health, +20 Happiness",      { health: 20, happiness: 20 },         20),
  springwater:    card("springwater",   "Spring Water",   "rare",      5, "water", "blue",      "waves",         "+30 Health, +10 Happiness",      { health: 30, happiness: 10 },         30),
  waterfall:      card("waterfall",     "Waterfall",      "rare",      6, "water", "blue",      "waves",         "+40 Health",                     { health: 40 },                        30),
  moonwater:      card("moonwater",     "Moon Water",     "rare",      7, "water", "indigo",    "moon",          "+30 Health, +30 Happiness",      { health: 30, happiness: 30 },         35),
  // ── Light suit ──────────────────────────────────────────────────────────────
  grow:           card("grow",          "Grow",           "common",    2, "light", "green",     "sprout",        "+20 Growth",                     { growth: 20 },                        10),
  sunlight:       card("sunlight",      "Sunlight",       "uncommon",  4, "light", "gold",      "sun",           "+10 All Stats",                  { health: 10, growth: 10, happiness: 10 }, 20),
  uvboost:        card("uvboost",       "UV Boost",       "uncommon",  3, "light", "gold",      "sun",           "+30 Growth",                     { growth: 30 },                        20),
  fullled:        card("fullled",       "Full LED",       "uncommon",  4, "light", "green",     "lightbulb",     "+25 Growth, +10 Health",         { growth: 25, health: 10 },            20),
  growlight:      card("growlight",     "Grow Light",     "common",    2, "light", "lime",      "lamp-desk",     "+20 Growth",                     { growth: 20 },                        10),
  solarpulse:     card("solarpulse",    "Solar Pulse",    "rare",      5, "light", "gold",      "sun",           "+35 Growth",                     { growth: 35 },                        30),
  photon:         card("photon",        "Photon",         "uncommon",  3, "light", "lime",      "zap",           "+15 Growth, +15 Happiness",      { growth: 15, happiness: 15 },         20),
  dawn:           card("dawn",          "Dawn",           "uncommon",  4, "light", "amber",     "sunrise",       "+20 Growth, +15 Health",         { growth: 20, health: 15 },            20),
  goldenhour:     card("goldenhour",    "Golden Hour",    "rare",      6, "light", "amber",     "sun",           "+25 Growth, +20 Health",         { growth: 25, health: 20 },            30),
  noonsun:        card("noonsun",       "Noon Sun",       "rare",      6, "light", "gold",      "sun",           "+40 Growth",                     { growth: 40 },                        30),
  // ── Care suit ───────────────────────────────────────────────────────────────
  prune:          card("prune",         "Prune",          "uncommon",  3, "care",  "orange",    "scissors",      "+20 Happiness, -5 Growth",       { happiness: 20, growth: -5 },         20),
  talk:           card("talk",          "Talk",           "legendary", 7, "care",  "purple",    "message-circle", "+40 Happiness",                 { happiness: 40 },                     80),
  sing:           card("sing",          "Sing",           "rare",      5, "care",  "purple",    "music",         "+35 Happiness",                  { happiness: 35 },                     30),
  deadhead:       card("deadhead",      "Dead Head",      "uncommon",  3, "care",  "orange",    "scissors",      "+30 Happiness, -10 Growth",      { happiness: 30, growth: -10 },        20),
  pinchback:      card("pinchback",     "Pinch Back",     "common",    2, "care",  "orange",    "hand",          "+20 Happiness, +10 Growth",      { happiness: 20, growth: 10 },         10),
  leafshine:      card("leafshine",     "Leaf Shine",     "uncommon",  3, "care",  "purple",    "sparkles",      "+25 Happiness, +5 Health",       { happiness: 25, health: 5 },          20),
  rotate:         card("rotate",        "Rotate Pot",     "common",    2, "care",  "orange",    "refresh-cw",    "+20 Happiness",                  { happiness: 20 },                     10),
  stake:          card("stake",         "Stake",          "common",    2, "care",  "orange",    "pillar",        "+15 Growth, +10 Happiness",      { growth: 15, happiness: 10 },         10),
  serenade:       card("serenade",      "Serenade",       "rare",      6, "care",  "purple",    "music",         "+40 Happiness",                  { happiness: 40 },                     30),
  whisper:        card("whisper",       "Whisper",        "rare",      6, "care",  "violet",    "message-circle", "+15 All Stats",                 { health: 15, growth: 15, happiness: 15 }, 35),
  dance:          card("dance",         "Dance",          "uncommon",  4, "care",  "pink",      "music",         "+30 Happiness, +10 Growth",      { happiness: 30, growth: 10 },         20),
  pet:            card("pet",           "Pet It",         "common",    2, "care",  "pink",      "hand",          "+25 Happiness",                  { happiness: 25 },                     10),
  meditate:       card("meditate",      "Meditate",       "uncommon",  4, "care",  "indigo",    "star",          "+20 Happiness, +10 Health",      { happiness: 20, health: 10 },         20),
  mindfulwater:   card("mindfulwater",  "Mindful Water",  "rare",      5, "care",  "indigo",    "droplet",       "+15 All Stats",                  { health: 15, growth: 15, happiness: 15 }, 35),
  hum:            card("hum",           "Hum",            "uncommon",  3, "care",  "purple",    "music",         "+35 Happiness",                  { happiness: 35 },                     20),
  // ── Earth suit ──────────────────────────────────────────────────────────────
  fertilize:      card("fertilize",     "Fertilize",      "rare",      5, "earth", "brown",     "leaf",          "+30 Growth, +10 Health",         { growth: 30, health: 10 },            30),
  repot:          card("repot",         "Repot",          "epic",      8, "earth", "terracotta", "box",          "+30 Health & Happiness",         { health: 30, happiness: 30 },         50),
  wormcast:       card("wormcast",      "Worm Cast",      "uncommon",  4, "earth", "brown",     "worm",          "+35 Growth",                     { growth: 35 },                        20),
  compost:        card("compost",       "Compost",        "uncommon",  4, "earth", "brown",     "leaf",          "+25 Growth, +10 Health",         { growth: 25, health: 10 },            20),
  perlite:        card("perlite",       "Perlite",        "common",    2, "earth", "terracotta", "circle-dots",  "+20 Growth, +15 Health",         { growth: 20, health: 15 },            10),
  bonemeal:       card("bonemeal",      "Bone Meal",      "uncommon",  3, "earth", "brown",     "flask-conical", "+20 Growth, +15 Health",        { growth: 20, health: 15 },            20),
  fishemulsion:   card("fishemulsion",  "Fish Emulsion",  "uncommon",  4, "earth", "teal",      "fish",          "+25 Health, +20 Growth",         { health: 25, growth: 20 },            20),
  mycorrhizae:    card("mycorrhizae",   "Mycorrhizae",    "rare",      6, "earth", "emerald",   "network",       "+30 Growth, +10 Health",         { growth: 30, health: 10 },            30),
  biochar:        card("biochar",       "Biochar",        "uncommon",  3, "earth", "brown",     "flame",         "+25 Growth",                     { growth: 25 },                        20),
  kelpmeal:       card("kelpmeal",      "Kelp Meal",      "uncommon",  4, "earth", "emerald",   "leaf",          "+25 Growth, +15 Happiness",      { growth: 25, happiness: 15 },         20),
  bloodmeal:      card("bloodmeal",     "Blood Meal",     "rare",      5, "earth", "terracotta", "leaf",         "+40 Growth",                     { growth: 40 },                        30),
  charcoal:       card("charcoal",      "Charcoal",       "common",    2, "earth", "slate",     "flame",         "+25 Health",                     { health: 25 },                        10),
  cinnamon:       card("cinnamon",      "Cinnamon",       "common",    2, "earth", "terracotta", "leaf",         "+20 Health",                     { health: 20 },                        10),
  epsomalt:       card("epsomalt",      "Epsom Salt",     "uncommon",  3, "earth", "slate",     "flask-conical", "+20 Happiness, +15 Health",     { happiness: 20, health: 15 },         20),
  neemoil:        card("neemoil",       "Neem Oil",       "uncommon",  3, "earth", "green",     "shield",        "+20 Health",                     { health: 20 },                        20),
  // ── Legendary / Epic ────────────────────────────────────────────────────────
  terrapreta:     card("terrapreta",    "Terra Preta",    "epic",      9, "earth", "emerald",   "layers",        "+40 Growth, +30 Health",         { growth: 40, health: 30 },            50),
  ancientsoil:    card("ancientsoil",   "Ancient Soil",   "legendary", 10,"earth", "indigo",    "layers",        "+35 All Stats",                  { health: 35, growth: 35, happiness: 35 }, 90),
  goldenratio:    card("goldenratio",   "Golden Ratio",   "legendary", 10,"light", "gold",      "star",          "+60 Growth",                     { growth: 60 },                        90),
  sunblessing:    card("sunblessing",   "Sun Blessing",   "legendary", 10,"light", "amber",     "sun",           "+50 Health, +30 Happiness",      { health: 50, happiness: 30 },         90),
  dreamwater:     card("dreamwater",    "Dream Water",    "legendary", 10,"care",  "violet",    "sparkles",      "+50 Happiness",                  { happiness: 50 },                     90),
  symbiosis:      card("symbiosis",     "Symbiosis",      "epic",      9, "earth", "emerald",   "network",       "+35 All Stats",                  { health: 35, growth: 35, happiness: 35 }, 60),
};

// ─── Initial deck pool ───────────────────────────────────────────────────────

export const INITIAL_DECK: string[] = [
  ...Array(4).fill("water"),
  ...Array(3).fill("grow"),
  ...Array(3).fill("rainwater"),
  ...Array(2).fill("prune"),
  ...Array(2).fill("sunlight"),
  ...Array(2).fill("fertilize"),
  ...Array(2).fill("mist"),
  ...Array(1).fill("talk"),
  ...Array(1).fill("repot"),
];

export function drawFromDeck(deckPool: string[], count: number): CardDef[] {
  if (deckPool.length === 0) return Array(count).fill(CARDS.water);
  return Array.from({ length: count }, () => {
    const id = deckPool[Math.floor(Math.random() * deckPool.length)];
    return CARDS[id] ?? CARDS.water;
  });
}

// ─── Plant helper ────────────────────────────────────────────────────────────

function plant(
  id: string, name: string, sci: string, cat: PlantCategory,
  diff: PlantDef["difficulty"], hlr: number, cost: number, reward: number,
  rarity: PlantRarity, svg: SvgFamily,
  leaf: string, leaf2: string, stem: string, flower: string, accent: string,
  desc: string, flavor: string,
  s1: string, s2: string, s3: string, s4: string, s5: string
): Omit<PlantDef, "likes" | "dislikes" | "darkPlant"> {
  return {
    id, name, scientificName: sci, category: cat, difficulty: diff,
    healthLossRate: hlr, shopCost: cost, bloomReward: reward, rarity,
    svgFamily: svg,
    palette: { leaf, leaf2, stem, flower, accent },
    description: desc, flavorText: flavor,
    stageNames: [s1, s2, s3, s4, s5],
  };
}

// ─── Plant affinities ────────────────────────────────────────────────────────

const CAT_DEFAULTS: Record<PlantCategory, { likes: Suit[]; dislikes: Suit[]; dark?: boolean }> = {
  succulent: { likes: ["light", "earth"], dislikes: ["water"] },
  cactus:    { likes: ["earth", "light"], dislikes: ["water"] },
  tropical:  { likes: ["water", "care"],  dislikes: [] },
  flower:    { likes: ["light", "water"], dislikes: [] },
  herb:      { likes: ["light", "care"],  dislikes: [] },
  fern:      { likes: ["water", "care"],  dislikes: ["light"] },
  vine:      { likes: ["water", "light"], dislikes: [] },
  tree:      { likes: ["earth", "light"], dislikes: [] },
  aquatic:   { likes: ["water", "earth"], dislikes: ["light"] },
};

const AFFINITY_OVERRIDES: Record<string, Partial<{ likes: Suit[]; dislikes: Suit[]; dark: boolean }>> = {
  // Shade lovers / dark plants
  Haworthia:       { likes: ["earth", "care"],  dislikes: ["light", "water"], dark: true },
  ZZPlant:         { likes: ["earth", "care"],  dislikes: ["light"],          dark: true },
  Calathea:        { likes: ["water", "care"],  dislikes: ["light"],          dark: true },
  Maranta:         { likes: ["water", "care"],  dislikes: ["light"],          dark: true },
  NervePlant:      { likes: ["water", "care"],  dislikes: ["light"],          dark: true },
  SheetMoss:       { likes: ["water", "care"],  dislikes: ["light", "earth"], dark: true },
  CushionMoss:     { likes: ["water", "care"],  dislikes: ["light", "earth"], dark: true },
  MaidenhairFern:  { likes: ["water", "care"],  dislikes: ["light", "earth"], dark: true },
  RabbitFootFern:  { likes: ["water", "care"],  dislikes: ["light"],          dark: true },
  QueenOfNight:    { likes: ["care", "earth"],  dislikes: ["light", "water"], dark: true },
  MoonCactus:      { likes: ["light", "care"],  dislikes: ["water"] },
  ChristmasCactus: { likes: ["care", "light"],  dislikes: ["water"] },
  Aeonium:         { likes: ["light", "earth"], dislikes: ["care"],           dark: true },
  // Sun lovers
  Sunflower:       { likes: ["light", "light"], dislikes: ["earth"] },
  BirdOfParadise:  { likes: ["light", "earth"], dislikes: ["water"] },
  Croton:          { likes: ["light", "care"],  dislikes: [] },
  Agave:           { likes: ["earth", "light"], dislikes: ["water", "care"] },
  Lavender:        { likes: ["light", "earth"], dislikes: ["water"] },
  // Care lovers
  Orchid:          { likes: ["care", "light"],  dislikes: ["water", "earth"] },
  Rose:            { likes: ["care", "light"],  dislikes: [] },
  Jasmine:         { likes: ["care", "water"],  dislikes: [] },
  PeaceLily:       { likes: ["water", "care"],  dislikes: ["light"] },
  Hydrangea:       { likes: ["water", "care"],  dislikes: ["earth"] },
  RexBegonia:      { likes: ["care", "water"],  dislikes: ["light"] },
  Caladium:        { likes: ["water", "care"],  dislikes: ["light"] },
  // Water lovers
  Monstera:        { likes: ["care", "light"],  dislikes: [] },
  // Tough / resilient
  SnakePlant:      { likes: ["earth", "light"], dislikes: ["water"] },
  GoldenPothos:    { likes: ["water", "light"], dislikes: [] },
  Ceropegia:       { likes: ["light", "care"],  dislikes: ["water"] },
  // Tree-specific
  TreeFern:        { likes: ["water", "earth"], dislikes: ["light"] },
  // Mushrooms/aquatics
  Cactus:          { likes: ["earth"],           dislikes: ["water", "care"] },
  BarrelCactus:    { likes: ["earth", "light"],  dislikes: ["water", "care"] },
  GoldenBarrel:    { likes: ["earth", "light"],  dislikes: ["water", "care"] },
};

// ─── All 135+ plants ─────────────────────────────────────────────────────────

const ALL_PLANTS_RAW: ReturnType<typeof plant>[] = [
  // ══ SUCCULENTS (22) ══════════════════════════════════════════════════════
  plant("Echeveria",      "Echeveria",      "Echeveria elegans",        "succulent","Very Easy",2,5,3,   "common",  "rosette",    "#7dc47d","#5aaa5a","#5a3a1a","#e8a0b8","#d4f7a0","Compact rosette with pastel-tipped leaves.","Time slows when you gaze into a rosette.",      "Seed","Sprout","Rosette","Full Rosette","Blooming"),
  plant("Haworthia",      "Haworthia",      "Haworthia fasciata",       "succulent","Very Easy",2,5,3,   "common",  "rosette",    "#2d5a2d","#1a3a1a","#1a1a0a","#ffffff","#94a3b8","Dark-banded rosette that thrives in shade.","Stripes earned in centuries of shade.",           "Seedling","Banding","Rosette","Dense","Blooming"),
  plant("AloeVera",       "Aloe Vera",      "Aloe barbadensis",         "succulent","Very Easy",3,8,4,   "uncommon","sword",      "#4a8a4a","#2d6a2d","#2a5a1a","#f5c500","#86efac","Healing gel in every plump leaf.","A wound met its healer here.",                    "Pup","Clump","Spreading","Mature","Grand"),
  plant("Agave",          "Agave",          "Agave americana",          "succulent","Easy",     3,8,4,   "uncommon","sword",      "#4a7a8a","#2d5a6a","#1a3a2a","#ffd700","#67e8f9","Sharp-tipped leaves form a bold rosette.","A century of patience ends in one bloom.",        "Seedling","Offset","Emerging","Mature","Century Bloom"),
  plant("Sedum",          "Sedum",          "Sedum rubrotinctum",       "succulent","Very Easy",2,5,3,   "common",  "rosette",    "#5aaa5a","#3a8a3a","#5a3a1a","#f97316","#fde68a","Jelly-bean leaves turn red in sun.","Each bead of light stored in a leaf.",            "Seed","Sprout","Spreading","Full","Blushing"),
  plant("Sempervivum",    "Sempervivum",    "Sempervivum tectorum",     "succulent","Very Easy",1,5,3,   "common",  "rosette",    "#cc4444","#aa2222","#5a3a1a","#ff6688","#fda4af","Rosette of burgundy-tipped leaves.","Thrives on the stones where others wither.",     "Speck","Rosette","Colony","Dense Mat","Blooming"),
  plant("Gasteria",       "Gasteria",       "Gasteria obliqua",         "succulent","Very Easy",2,5,3,   "common",  "rosette",    "#2d5a2d","#1a3a1a","#1a1a0a","#ff8a65","#a7f3d0","Tongue-shaped mottled leaves in fans.","Spotted with the wisdom of desert rains.",        "Seedling","Fan","Mature Fan","Rosette","Bloom Spike"),
  plant("Crassula",       "Jade Plant",     "Crassula ovata",           "succulent","Very Easy",2,8,4,   "uncommon","shrub",      "#4a8a3a","#2d6a22","#4a2a0a","#ffb3ba","#6ee7b7","Oval jade-green leaves on woody stems.","Luck grows slowly, leaf by leaf.",               "Seedling","Pair","Branching","Shrub","Flowering"),
  plant("Kalanchoe",      "Kalanchoe",      "Kalanchoe blossfeldiana",  "succulent","Very Easy",2,5,3,   "common",  "shrub",      "#3d7a3d","#255a25","#5a3a1a","#ff4444","#fde68a","Clusters of bright flowers over waxy leaves.","One small flame of colour in the grey.",         "Seedling","Leafy","Budding","Flowering","Full Bloom"),
  plant("Lithops",        "Lithops",        "Lithops lesliei",          "succulent","Easy",     2,10,5,  "uncommon","rosette",    "#8a7a6a","#6a5a4a","#5a3a1a","#f5c500","#d97706","Living stones that mimic pebbles perfectly.","The most patient disguise in the plant kingdom.", "Seed","Pebble","Splitting","New Pair","Flowering"),
  plant("Aeonium",        "Aeonium",        "Aeonium arboreum",         "succulent","Easy",     2,8,4,   "uncommon","rosette",    "#2d1a3a","#1a0f24","#5a3a1a","#f5c500","#a855f7","Dark purple rosette with a waxy sheen.","Black roses of the succulent world.",             "Seedling","Branch","Rosette","Multi-head","Blooming"),
  plant("Graptopetalum",  "Graptopetalum",  "Graptopetalum paraguayense","succulent","Very Easy",2,5,3, "common",  "rosette",    "#b8a8c8","#8888aa","#5a3a1a","#fda4af","#e9d5ff","Lavender-grey rosette with delicate petals.","Ghost plant drifts between colours.",            "Seedling","Rosette","Spreading","Dense","Blooming"),
  plant("Pachyphytum",    "Pachyphytum",    "Pachyphytum oviferum",     "succulent","Very Easy",2,5,3,   "common",  "rosette",    "#c8b4cc","#a090b0","#5a3a1a","#fda4af","#e9d5ff","Moonstone-shaped plump leaves.","Moonstones gathered into a living garden.",      "Seed","Plump Pair","Rosette","Full","Flowering"),
  plant("Dudleya",        "Dudleya",        "Dudleya brittonii",        "succulent","Easy",     2,8,4,   "uncommon","rosette",    "#d4e8d4","#b0c8b0","#5a3a1a","#ffffff","#f0fdf4","Silver-white chalk-dusted rosette.","Silver born from California fog and stone.",      "Seed","Rosette","Chalky","Full Rosette","Bloom Spike"),
  plant("Cotyledon",      "Cotyledon",      "Cotyledon orbiculata",     "succulent","Easy",     2,5,3,   "common",  "shrub",      "#6a8a6a","#4a6a4a","#5a3a1a","#ff7043","#a7f3d0","Rounded silver-green leaves with red edges.","Red-rimmed as if kissed by sunsets.",            "Seed","Pair","Branching","Shrub","Orange Bells"),
  plant("Adromischus",    "Adromischus",    "Adromischus cristatus",    "succulent","Very Easy",2,5,3,   "common",  "rosette",    "#7a9a6a","#5a7a4a","#5a3a1a","#ffffff","#bbf7d0","Crinkle-edged mottled grey-green leaves.","Every wrinkle a story from arid lands.",         "Seed","Pair","Cluster","Rosette","Flowering"),
  plant("Sinocrassula",   "Sinocrassula",   "Sinocrassula yunnanensis",  "succulent","Easy",    2,8,4,   "uncommon","rosette",    "#3a1a4a","#22102e","#5a3a1a","#ffffff","#e9d5ff","Dense dark purple rosette of tiny leaves.","Purple galaxies on a windowsill.",               "Seed","Mini Rosette","Tightening","Dense","Blooming"),
  plant("Fenestraria",    "Baby Toes",      "Fenestraria rhopalophylla","succulent","Easy",     2,10,5,  "uncommon","rosette",    "#c8dac8","#aab8aa","#5a3a1a","#f5c500","#d9f99d","Club-shaped translucent-tipped leaves.","Little windows to catch buried sunlight.",        "Seed","Peeking","Cluster","Tuft","Yellow Bloom"),
  plant("Conophytum",     "Conophytum",     "Conophytum bilobum",       "succulent","Easy",     2,8,4,   "uncommon","rosette",    "#8aa88a","#6a886a","#5a3a1a","#f5c500","#d9f99d","Tiny pebble-shaped paired lobes.","A heartbeat-shaped plant from arid plains.",     "Seed","Lobe Pair","Cluster","Dense","Blooming"),
  plant("Titanopsis",     "Titanopsis",     "Titanopsis calcarea",      "succulent","Easy",     2,8,4,   "uncommon","rosette",    "#9a8a7a","#7a6a5a","#5a3a1a","#ffd700","#fef3c7","Rough grey-white warty rosette leaves.","Limestone wearing a living crown.",              "Seed","Pair","Rosette","Dense","Blooming"),
  plant("Pleiospilos",    "Pleiospilos",    "Pleiospilos nelii",        "succulent","Easy",     2,10,5,  "uncommon","rosette",    "#7a6a5a","#5a4a3a","#5a3a1a","#ffa500","#fef3c7","Split rock succulent with spotted leaves.","A stone that decided to be more.",              "Seed","Stone","Splitting","Pair","Orange Bloom"),
  plant("Ceropegia",      "String of Hearts","Ceropegia woodii",        "succulent","Easy",     3,10,4,  "uncommon","vine",       "#9a7aaa","#7a5a8a","#5a3a1a","#c084fc","#f5d0fe","Trailing heart-shaped leaves on thin strings.","Love letters strung along a vine.",             "Seed","First Heart","Trailing","Long Trail","Cascading"),

  // ══ CACTI (16) ═══════════════════════════════════════════════════════════
  plant("Cactus",         "Cactus",         "Carnegiea gigantea",       "cactus",  "Very Easy",1,0,2,   "common",  "cactus-tall","#3d8a3d","#4faa4f","#2d6a2d","#ff9aad","#bbf7d0","Virtually indestructible. Very slow grower.","Patience forged into spines and silence.",       "Seedling","Pup","Column","Branching","Crowned"),
  plant("Succulent",      "Succulent",      "Echeveria hybrid",         "succulent","Very Easy",3,0,2,   "common",  "rosette",    "#7dc47d","#5aaa5a","#5a3a1a","#e8a0b8","#d4f7a0","Hardy and forgiving. Great starter plant.","It stores sunlight in its plump, patient leaves.","Dormant","Sprouting","Rosette","Full Rosette","Flowering"),
  plant("BarrelCactus",   "Barrel Cactus",  "Ferocactus wislizeni",     "cactus",  "Very Easy",1,5,3,   "common",  "cactus-barrel","#3a7a3a","#2a5a2a","#2d6a2d","#ffd700","#bbf7d0","Round ribbed barrel with fierce spines.","A drum that plays only for rain.",               "Seed","Ball","Barrel","Ribbed","Crown"),
  plant("PricklyPear",    "Prickly Pear",   "Opuntia ficus-indica",     "cactus",  "Very Easy",1,5,3,   "common",  "broad-leaf",  "#4a8a2a","#3a6a1a","#2d6a2d","#f59e0b","#bbf7d0","Flat paddle-shaped pads with yellow fruit.","Fruit sweeter than the spines suggest.",        "Seed","Pad","Spreading","Fruiting","Full Pads"),
  plant("ChristmasCactus","Christmas Cactus","Schlumbergera bridgesii",  "cactus",  "Easy",     2,5,3,   "common",  "vine",       "#2d5a2d","#1a3a1a","#1a3a1a","#e84040","#fda4af","Arching flat stems with vivid winter flowers.","Blooms exactly when you need colour most.",      "Seed","Segment","Arching","Trailing","Red Bloom"),
  plant("MoonCactus",     "Moon Cactus",    "Gymnocalycium mihanovichii","cactus",  "Very Easy",1,8,3,   "common",  "cactus-barrel","#e84040","#cc2222","#3a7a3a","#ffd700","#fda4af","Brightly coloured grafted ball of joy.","A jewel balanced on a green throne.",           "Graft","Growing","Full Ball","Radiant","Glowing"),
  plant("GoldenBarrel",   "Golden Barrel",  "Echinocactus grusonii",    "cactus",  "Very Easy",1,8,4,   "uncommon","cactus-barrel","#3a7a2a","#2a5a1a","#2d6a2d","#ffd700","#fef3c7","Perfect golden sphere covered in yellow spines.","Golden enough to make the desert jealous.",    "Seed","Ball","Ribbing","Spined","Crown"),
  plant("BishopsCap",     "Bishop's Cap",   "Astrophytum myriostigma",  "cactus",  "Easy",     1,10,4,  "uncommon","cactus-barrel","#8a9a6a","#6a7a4a","#2d6a2d","#ffd700","#fef3c7","Star-shaped cactus dotted with white flecks.","A bishop's mitre left in the desert.",          "Seed","Star","Ribbed","White-Flecked","Blooming"),
  plant("OrganPipe",      "Organ Pipe",     "Stenocereus thurberi",     "cactus",  "Easy",     2,10,4,  "uncommon","cactus-tall","#2a6a2a","#1a4a1a","#2d6a2d","#ffffff","#bbf7d0","Multi-stemmed tall cactus like organ pipes.","Music the desert plays at dusk.",               "Seed","Shoot","Cluster","Column","Night Bloom"),
  plant("QueenOfNight",   "Queen of Night", "Selenicereus grandiflorus","cactus",  "Medium",   3,15,6,  "rare",    "cactus-tall","#1a3a1a","#0f250f","#1a3a1a","#ffffff","#e9d5ff","Blooms one night a year with ethereal white flowers.","She blooms once, and the world holds its breath.",  "Seedling","Vine","Spiny","Budding","Night Bloom"),
  plant("Mammillaria",    "Mammillaria",    "Mammillaria hahniana",     "cactus",  "Very Easy",1,5,3,   "common",  "cactus-barrel","#4a8a4a","#2a5a2a","#2d6a2d","#ff8aad","#fda4af","Covered in white hair with a ring of pink flowers.","An old man of the cactus world, white-haired.",  "Seed","Fuzzy Ball","Spined","Halo","Pink Crown"),
  plant("BlueCereus",     "Blue Cereus",    "Cereus repandus",          "cactus",  "Easy",     2,10,4,  "uncommon","cactus-tall","#4a6a8a","#2a4a6a","#2d6a2d","#ffffff","#bae6fd","Blue-green columnar cactus with angular ribs.","A column of ocean stranded in sand.",           "Seed","Column","Ribbed","Tall","Night Bloom"),
  plant("StarCactus",     "Star Cactus",    "Astrophytum asterias",     "cactus",  "Easy",     1,12,5,  "uncommon","cactus-barrel","#6a8a6a","#4a6a4a","#2d6a2d","#ffd700","#fef3c7","Flat spineless cactus with a star pattern.","Fell from the sky and decided to stay.",        "Seed","Flat Star","Dotted","Mature","Yellow Bloom"),
  plant("Ferocactus",     "Ferocactus",     "Ferocactus latispinus",    "cactus",  "Easy",     1,10,4,  "uncommon","cactus-barrel","#3a7a3a","#2a5a2a","#2d6a2d","#ff4444","#fda4af","Bold barrel with fierce red hooked spines.","Fierce as a desert warrior.",                   "Seed","Ball","Ribbed","Hooked","Red Bloom"),
  plant("Rebutia",        "Rebutia",        "Rebutia minuscula",        "cactus",  "Very Easy",1,5,3,   "common",  "cactus-barrel","#4a7a3a","#2a5a1a","#2d6a2d","#ff7043","#fed7aa","Tiny clustering cactus with bright orange flowers.","Small but ablaze with colour.",               "Seed","Cluster","Dense","Mature","Orange Ring"),
  plant("Notocactus",     "Notocactus",     "Notocactus leninghausii",  "cactus",  "Easy",     1,8,4,   "uncommon","cactus-barrel","#5a8a4a","#3a6a2a","#2d6a2d","#ffd700","#fef3c7","Golden-spined barrel with silky yellow flowers.","Golden needles guarding golden blooms.",        "Seed","Ball","Spined","Mature","Gold Bloom"),

  // ══ TROPICAL FOLIAGE (20) ════════════════════════════════════════════════
  plant("Monstera",       "Monstera",       "Monstera deliciosa",       "tropical","Easy",     4,10,5,  "uncommon","broad-leaf",  "#2d7a2d","#4aaa4a","#2d6a1a","#ffffff","#bbf7d0","Big dramatic leaves. Steady grower.","Each split in its leaf is a window to another world.","Seedling","First Leaf","Splitting","Canopy","Deliciosa"),
  plant("GoldenPothos",   "Golden Pothos",  "Epipremnum aureum",        "tropical","Very Easy",2,5,3,   "common",  "vine",       "#7aaa2a","#5a8a1a","#2d6a1a","#ffd700","#d9f99d","Trailing vines with golden-splashed leaves.","It finds the light even in the darkest corner.",  "Seedling","Trailing","Long Vine","Lush","Golden Trail"),
  plant("Philodendron",   "Heartleaf Philodendron","Philodendron hederaceum","tropical","Easy",3,8,4,   "uncommon","vine",       "#2d5a1a","#1a3a0f","#2d6a1a","#86efac","#bbf7d0","Dark green heart-shaped trailing leaves.","A heart in every leaf, reaching toward the light.",  "Seedling","First Heart","Trailing","Dense Vine","Lush"),
  plant("Anthurium",      "Anthurium",      "Anthurium andraeanum",     "tropical","Medium",   5,15,6,  "rare",    "broad-leaf",  "#1a3a1a","#0f250f","#1a3a1a","#ff4444","#fda4af","Glossy spade-shaped leaves, waxy red spathes.","A heart shaped and lacquered in passion.",       "Seedling","First Leaf","Leathery","Spathed","Red Bloom"),
  plant("BirdOfParadise", "Bird of Paradise","Strelitzia reginae",      "tropical","Medium",   5,20,8,  "rare",    "sword",      "#1a5a1a","#0f3a0f","#1a3a1a","#f97316","#fef3c7","Dramatic paddle-leaves, stunning orange flowers.","A tropical bird frozen mid-flight.",           "Seed","Leaf Pair","Fan","Maturing","Orange Crest"),
  plant("ZZPlant",        "ZZ Plant",       "Zamioculcas zamiifolia",   "tropical","Very Easy",1,8,4,   "uncommon","broad-leaf",  "#1a3a0a","#0f250a","#1a3a1a","#ffd700","#bbf7d0","Waxy near-black-green oval leaflets on arching stems.","Thrives on neglect, glows on attention.",     "Rhizome","Stem","Arching","Full","Glossy"),
  plant("SnakePlant",     "Snake Plant",    "Dracaena trifasciata",     "tropical","Very Easy",1,8,4,   "uncommon","sword",      "#2d5a1a","#4a8a3a","#1a3a1a","#ffd700","#d9f99d","Upright banded sword leaves, nearly indestructible.","A guardian standing at the threshold.",      "Seedling","Sword","Cluster","Dense","Cream Bloom"),
  plant("PeaceLily",      "Peace Lily",     "Spathiphyllum wallisii",   "tropical","Easy",     4,12,5,  "uncommon","flower-rose","#1a3a1a","#0f250f","#1a3a1a","#ffffff","#f0fdf4","Elegant white spathes above dark glossy leaves.","White flags of peaceful coexistence.",          "Seed","Leaf","Dark Green","Spathe","White Bloom"),
  plant("ChineseEvergreen","Chinese Evergreen","Aglaonema commutatum",  "tropical","Very Easy",2,8,4,   "uncommon","broad-leaf",  "#4a7a3a","#6a9a5a","#1a3a1a","#ff7043","#fde68a","Silver-streaked oval leaves on sturdy stems.","A silver map to a greener world.",              "Seedling","Patterned","Lush","Mature","Blooming"),
  plant("Dieffenbachia",  "Dumbcane",       "Dieffenbachia seguine",    "tropical","Easy",     3,10,4,  "uncommon","broad-leaf",  "#8aa85a","#6a884a","#1a3a1a","#ffd700","#d9f99d","Bold cream-and-green variegated large leaves.","A canvas the jungle painted at leisure.",       "Seedling","First Leaf","Variegated","Spreading","Lush"),
  plant("Dracaena",       "Dracaena",       "Dracaena marginata",       "tropical","Easy",     3,10,4,  "uncommon","sword",      "#1a4a1a","#aa2222","#1a3a1a","#ffd700","#fda4af","Slim red-edged sword leaves on a woody trunk.","A punk in the plant world — red-tipped, unbothered.","Seedling","Cane","Branching","Mature","Tufted"),
  plant("Croton",         "Croton",         "Codiaeum variegatum",      "tropical","Medium",   5,15,5,  "rare",    "broad-leaf",  "#c8a81a","#aa5a1a","#1a3a1a","#f97316","#fef3c7","Vivid red, orange and green painted leaves.","Autumn captured forever in a leaf.",            "Seedling","Coloring","Painted","Vivid","Full Color"),
  plant("RubberPlant",    "Rubber Plant",   "Ficus elastica",           "tropical","Easy",     3,12,5,  "uncommon","broad-leaf",  "#1a2a0a","#3a1a1a","#1a3a1a","#ffd700","#86efac","Large glossy burgundy-green leaves.","Deep as an old forest, quiet as a library.",     "Seedling","First Leaf","Glossy","Spreading","Dark Canopy"),
  plant("ArecaPalm",      "Areca Palm",     "Dypsis lutescens",         "tropical","Easy",     4,15,5,  "uncommon","fern",       "#8aaa3a","#6a8a2a","#4a7a1a","#ffd700","#d9f99d","Arching golden-green feather-like fronds.","A living feather-duster of the tropics.",       "Seedling","Frond","Arching","Spreading","Golden"),
  plant("Calathea",       "Calathea",       "Calathea orbifolia",       "tropical","Medium",   5,15,6,  "rare",    "broad-leaf",  "#2d5a2d","#8aaa5a","#1a3a1a","#ffd700","#a7f3d0","Silver-striped round leaves that fold at night.","A prayer made visible at dusk.",                "Seed","Unfurling","Patterned","Round Leaves","Prayer"),
  plant("Maranta",        "Prayer Plant",   "Maranta leuconeura",       "tropical","Easy",     4,12,5,  "uncommon","broad-leaf",  "#4a7a3a","#aabb44","#1a3a1a","#ff8aad","#bbf7d0","Fishbone-patterned leaves that move with the light.","It bows when the sun sets, as if in thanks.",   "Seed","First Leaf","Patterned","Spreading","Folding"),
  plant("SpiderPlant",    "Spider Plant",   "Chlorophytum comosum",     "tropical","Very Easy",2,5,3,   "common",  "vine",       "#8aaa4a","#ffffff","#4a8a1a","#ffffff","#d9f99d","Green-and-white striped arching leaves with plantlets.","It mothers its children in midair.",          "Seedling","Clump","Arching","Spiderettes","Trailing"),
  plant("RexBegonia",     "Rex Begonia",    "Begonia rex-cultorum",     "tropical","Medium",   4,15,6,  "rare",    "broad-leaf",  "#8a3a6a","#c05a90","#1a3a1a","#ff8aad","#f5d0fe","Iridescent metallic-patterned wing leaves.","A painting that breathes.",                     "Seedling","First Wing","Patterned","Metallic","Full"),
  plant("Caladium",       "Caladium",       "Caladium bicolor",         "tropical","Medium",   5,15,6,  "rare",    "broad-leaf",  "#cc4444","#ffffff","#1a3a1a","#fda4af","#ffe4e6","Translucent heart leaves in pink and white.","Light passes through it like stained glass.",   "Bulb","First Leaf","Veined","Spread","Luminous"),
  plant("NervePlant",     "Nerve Plant",    "Fittonia albivenis",       "tropical","Medium",   4,12,5,  "uncommon","broad-leaf",  "#1a5a1a","#ff8aad","#1a3a1a","#fda4af","#ffe4e6","Dark leaves mapped with vivid pink veins.","A living topographic map of beauty.",           "Seedling","Veined","Mosaic","Spreading","Lush"),

  // ══ FLOWERS (25) ═════════════════════════════════════════════════════════
  plant("Rose",           "Rose",           "Rosa damascena",           "flower",  "Medium",   5,15,6,  "rare",    "flower-rose","#2d6a1e","#d42d2d","#2d6a1e","#d42d2d","#fda4af","Romantic and demanding. Worth every petal.","Beauty forged through thorns and stubborn grace.","Hip","Shoot","Budded","Blushing","Full Bloom"),
  plant("Sunflower",      "Sunflower",      "Helianthus annuus",        "flower",  "Medium",   6,15,6,  "rare",    "flower-round","#4a8a20","#f5c500","#4a8a20","#f5c500","#fef3c7","Loves sunlight. Towers when it blooms.","It never stops turning toward the light.",       "Kernel","Seedling","Stalking","Heading","Solar Crown"),
  plant("Orchid",         "Orchid",         "Phalaenopsis amabilis",    "flower",  "Hard",     8,25,10, "legendary","orchid",    "#5a9a2a","#c060d0","#5a9a2a","#c060d0","#f5d0fe","Delicate and exquisite. High risk, high reward.","A bloom worth a thousand patient seasons.",     "Keiki","Rhizome","Leafing","Spiking","Anthesis"),
  plant("Tulip",          "Tulip",          "Tulipa gesneriana",        "flower",  "Easy",     4,10,5,  "uncommon","flower-rose","#2d6a1e","#e84040","#2d6a1e","#e84040","#fda4af","Classic cup-shaped bloom in bold colours.","Spring's first bold promise.",                  "Bulb","Shoot","Leaf","Bud","Open"),
  plant("Lavender",       "Lavender",       "Lavandula angustifolia",   "flower",  "Easy",     3,10,4,  "uncommon","shrub",      "#8a7aaa","#6a5a8a","#8a7aaa","#c084fc","#e9d5ff","Silver-green bush with fragrant purple spikes.","Close your eyes and you are halfway there.",    "Seed","Shoot","Bush","Spiking","Purple Haze"),
  plant("Daisy",          "Daisy",          "Leucanthemum vulgare",     "flower",  "Very Easy",2,5,3,   "common",  "flower-round","#2d6a1e","#ffffff","#2d6a1e","#ffffff","#fef9c3","White petals surrounding a sunny yellow centre.","The most cheerful punctuation in a field.",    "Seed","Shoot","Leafy","Bud","White Star"),
  plant("Peony",          "Peony",          "Paeonia lactiflora",       "flower",  "Medium",   5,20,8,  "rare",    "flower-rose","#1a5a1a","#ff8aad","#1a5a1a","#ff8aad","#fce7f3","Luxuriously full soft-petalled blooms.","Decadence made acceptable by beauty.",          "Root","Shoot","Leafy","Bud","Full Bloom"),
  plant("Chrysanthemum",  "Chrysanthemum",  "Chrysanthemum morifolium",  "flower",  "Medium",   4,12,5,  "uncommon","flower-round","#2d5a1a","#f5c500","#2d5a1a","#f5c500","#fef3c7","Densely petalled dome of autumn colour.","Autumn's last glorious stand.",                "Seed","Shoot","Branching","Budded","Pompom"),
  plant("Hibiscus",       "Hibiscus",       "Hibiscus rosa-sinensis",   "flower",  "Easy",     4,12,5,  "uncommon","flower-round","#1a5a1a","#e84040","#1a5a1a","#e84040","#fda4af","Bold trumpet-shaped flowers in tropical reds.","A shout of colour in a quiet garden.",          "Seed","Shoot","Branching","Budding","Trumpet"),
  plant("Jasmine",        "Jasmine",        "Jasminum polyanthum",      "flower",  "Easy",     4,12,5,  "uncommon","vine",       "#2d5a1a","#ffffff","#2d5a1a","#ffffff","#f0fdf4","Twining vine with intensely fragrant white stars.","You smell it before you see it.",               "Seed","Twining","Leafy","Budding","White Stars"),
  plant("Magnolia",       "Magnolia",       "Magnolia grandiflora",     "flower",  "Medium",   4,20,8,  "rare",    "tree",       "#1a4a1a","#f8f8f8","#5a3a1a","#f8f8f8","#fce7f3","Large waxy white flowers on a noble tree.","Ancient as the first flowering trees on Earth.", "Seed","Sapling","Leafy","Budding","Grand Bloom"),
  plant("Lily",           "Easter Lily",    "Lilium longiflorum",       "flower",  "Easy",     4,12,5,  "uncommon","flower-rose","#1a5a1a","#ffffff","#1a5a1a","#ffffff","#fef9c3","Trumpet-shaped pristine white blooms.","Purity measured in petals.",                    "Bulb","Shoot","Stemming","Budding","Trumpet"),
  plant("Iris",           "Iris",           "Iris germanica",           "flower",  "Easy",     4,12,5,  "uncommon","sword",      "#4a6a8a","#8080cc","#1a4a1a","#8080cc","#e0e7ff","Tall sword leaves with ruffled purple-blue blooms.","A Greek messenger dressed in violet.",          "Rhizome","Fan","Stem","Bud","Blue Bloom"),
  plant("Hydrangea",      "Hydrangea",      "Hydrangea macrophylla",    "flower",  "Easy",     4,12,5,  "uncommon","shrub",      "#1a4a1a","#8080cc","#1a4a1a","#8080cc","#e0e7ff","Globe clusters of blue or pink florets.","It reads the soil's pH like a mood ring.",      "Seed","Shoot","Branching","Globing","Ball Bloom"),
  plant("Dahlia",         "Dahlia",         "Dahlia pinnata",           "flower",  "Medium",   5,15,6,  "rare",    "flower-rose","#1a5a1a","#e84040","#1a5a1a","#e84040","#fda4af","Geometric multi-layered blooms in fiery tones.","Mathematical perfection in petals.",           "Tuber","Shoot","Leafy","Budding","Ball Bloom"),
  plant("Zinnia",         "Zinnia",         "Zinnia elegans",           "flower",  "Very Easy",2,5,3,   "common",  "flower-round","#1a5a1a","#f97316","#1a5a1a","#f97316","#fef3c7","Single-stem daisy-like flowers in bold colours.","A crayon box turned into a garden.",           "Seed","Shoot","Branching","Budding","Bold Bloom"),
  plant("Marigold",       "Marigold",       "Tagetes erecta",           "flower",  "Very Easy",2,5,3,   "common",  "flower-round","#1a5a1a","#f5c500","#1a5a1a","#f5c500","#fef3c7","Pom-pom flowers that deter garden pests.","A gold coin that grows.",                      "Seed","Shoot","Branching","Budding","Gold Pom"),
  plant("Pansy",          "Pansy",          "Viola tricolor",           "flower",  "Very Easy",2,5,3,   "common",  "flower-round","#1a4a1a","#8060c0","#1a4a1a","#8060c0","#e9d5ff","Cheerful face-like blooms in purple and yellow.","A tiny face looking up at you in wonder.",     "Seed","Rosette","Leafy","Budding","Pansy Face"),
  plant("Cosmos",         "Cosmos",         "Cosmos bipinnatus",        "flower",  "Very Easy",2,5,3,   "common",  "flower-round","#1a4a1a","#ff8aad","#1a4a1a","#ff8aad","#fce7f3","Feathery foliage with bowl-shaped pink flowers.","Delicate enough to be poetry.",               "Seed","Feathery","Stemming","Budding","Pink Bowl"),
  plant("Aster",          "Aster",          "Aster amellus",            "flower",  "Easy",     3,8,4,   "uncommon","flower-round","#1a4a1a","#9060c0","#1a4a1a","#9060c0","#e9d5ff","Star-shaped purple blooms with yellow centres.","A purple starburst in the autumn garden.",     "Seed","Rosette","Branching","Budding","Star Bloom"),
  plant("GerberaDaisy",   "Gerbera Daisy",  "Gerbera jamesonii",        "flower",  "Easy",     3,10,5,  "uncommon","flower-round","#1a4a1a","#e84040","#1a4a1a","#e84040","#fda4af","Bold oversized daisy in vivid reds.","The happiest flower in any room.",              "Seed","Rosette","Stemming","Bud","Bright Bloom"),
  plant("Delphinium",     "Delphinium",     "Delphinium elatum",        "flower",  "Hard",     6,20,8,  "rare",    "flower-rose","#1a4a1a","#4060cc","#1a4a1a","#4060cc","#bfdbfe","Towering blue spires of florets.","The sky reached down and grew flowers.",        "Seed","Rosette","Shoot","Spike","Blue Tower"),
  plant("Foxglove",       "Foxglove",       "Digitalis purpurea",       "flower",  "Medium",   4,12,5,  "uncommon","flower-rose","#1a4a1a","#c060c0","#1a4a1a","#c060c0","#f5d0fe","Tall spotted bell-shaped purple flowers.","A glove left by a forest fairy.",               "Seed","Rosette","Shoot","Spike","Bell Tower"),
  plant("Snapdragon",     "Snapdragon",     "Antirrhinum majus",        "flower",  "Easy",     3,8,4,   "uncommon","flower-rose","#1a4a1a","#f97316","#1a4a1a","#f97316","#fed7aa","Dense spike of lipped blooms that snap open.","Even flowers like to play.",                  "Seed","Rosette","Shoot","Budded","Dragon Snap"),
  plant("Poppy",          "Poppy",          "Papaver rhoeas",           "flower",  "Easy",     3,8,4,   "uncommon","flower-round","#1a4a1a","#e84040","#1a4a1a","#e84040","#fda4af","Papery red petals on slender swaying stems.","Fragile and fierce — a cup of red silk.",       "Seed","Rosette","Stem","Bud","Silk Cup"),

  // ══ HERBS (15) ═══════════════════════════════════════════════════════════
  plant("Basil",          "Basil",          "Ocimum basilicum",         "herb",    "Easy",     3,5,3,   "common",  "shrub",      "#2d7a2d","#4aaa4a","#2d6a1a","#ffffff","#bbf7d0","Aromatic green leaves for cooking and the soul.","Italy, summer, and Sunday afternoons.",         "Seed","Shoot","Leafy","Bushy","Blooming"),
  plant("Mint",           "Mint",           "Mentha piperita",          "herb",    "Very Easy",2,5,3,   "common",  "shrub",      "#5aaa5a","#3a8a3a","#2d6a1a","#c084fc","#d9f99d","Vigorous spearmint with spreading rhizomes.","It escapes its pot and asks forgiveness later.","Seedling","Shoot","Spreading","Bushy","Bloom Spike"),
  plant("Rosemary",       "Rosemary",       "Salvia rosmarinus",        "herb",    "Easy",     3,8,4,   "uncommon","shrub",      "#8a9a7a","#6a7a5a","#4a6a2a","#c084fc","#e9d5ff","Needle-like silver-green leaves, pine-like scent.","Ancient as the hills of Provence.",            "Seed","Shoot","Woody","Branching","Blue Bloom"),
  plant("Thyme",          "Thyme",          "Thymus vulgaris",          "herb",    "Very Easy",2,5,3,   "common",  "shrub",      "#8a9a7a","#6a7a5a","#4a6a2a","#c084fc","#e9d5ff","Tiny leaves on creeping woody stems.","Time itself is in its name — and its scent.",   "Seed","Creeping","Matting","Woody","Tiny Bloom"),
  plant("Sage",           "Sage",           "Salvia officinalis",       "herb",    "Easy",     3,8,4,   "uncommon","shrub",      "#9aaa8a","#7a8a6a","#4a6a2a","#c084fc","#e9d5ff","Velvety grey-green aromatic leaves.","The herb of wisdom and winter kitchens.",       "Seed","Shoot","Velvety","Woody","Purple Spike"),
  plant("Chamomile",      "Chamomile",      "Matricaria chamomilla",    "herb",    "Very Easy",2,5,3,   "common",  "flower-round","#5a8a3a","#f5c500","#2d6a1a","#ffffff","#fef9c3","Feathery leaves with apple-scented white flowers.","A cup of calm waiting to be made.",           "Seed","Feathery","Leafy","Budding","White Daisy"),
  plant("LemonBalm",      "Lemon Balm",     "Melissa officinalis",      "herb",    "Very Easy",2,5,3,   "common",  "shrub",      "#8aaa5a","#6a8a3a","#2d6a1a","#ffd700","#d9f99d","Heart-shaped lemon-scented leaves.","A lemon grove condensed into a leaf.",          "Seed","Shoot","Leafy","Spreading","Tiny Bloom"),
  plant("Parsley",        "Parsley",        "Petroselinum crispum",     "herb",    "Easy",     2,5,3,   "common",  "fern",       "#2d7a2d","#4aaa4a","#2d6a1a","#ffd700","#bbf7d0","Curly or flat-leaf bright green herb.","A hero that stands on the edge of every plate.", "Seed","Seedling","Curled","Rosette","Lush"),
  plant("Cilantro",       "Cilantro",       "Coriandrum sativum",       "herb",    "Easy",     3,5,3,   "common",  "fern",       "#4aaa3a","#2a8a1a","#2d6a1a","#ffffff","#bbf7d0","Bright ferny leaves with a divisive aroma.","Beloved or loathed — no one is neutral.",       "Seed","Seedling","Ferny","Bolting","Flowering"),
  plant("Dill",           "Dill",           "Anethum graveolens",       "herb",    "Easy",     3,5,3,   "common",  "fern",       "#7a9a6a","#5a7a4a","#4a7a2a","#ffd700","#d9f99d","Feathery blue-green threadlike leaves, tall.","A yellow parasol in the kitchen garden.",       "Seed","Seedling","Ferny","Umbrella","Yellow Bloom"),
  plant("Chives",         "Chives",         "Allium schoenoprasum",     "herb",    "Very Easy",2,5,3,   "common",  "sword",      "#4a8a3a","#2a6a1a","#2d6a1a","#c084fc","#d9f99d","Thin hollow grass-like leaves, purple flowers.","Onion in its most graceful form.",             "Bulb","Shoot","Clump","Full","Purple Globe"),
  plant("Oregano",        "Oregano",        "Origanum vulgare",         "herb",    "Very Easy",2,5,3,   "common",  "shrub",      "#6a8a5a","#4a6a3a","#2d6a1a","#fda4af","#ffe4e6","Tiny oval leaves with warm Mediterranean scent.","Every pizza has known this leaf.",             "Seed","Shoot","Spreading","Woody","Pink Bloom"),
  plant("Tarragon",       "Tarragon",       "Artemisia dracunculus",    "herb",    "Easy",     2,8,4,   "uncommon","shrub",      "#7a9a6a","#5a7a4a","#2d6a1a","#ffd700","#d9f99d","Narrow anise-scented leaves on tall stems.","French cuisine whispers its name reverently.",  "Seed","Shoot","Leafy","Tall","Tiny Bloom"),
  plant("Marjoram",       "Marjoram",       "Origanum majorana",        "herb",    "Easy",     2,5,3,   "common",  "shrub",      "#8a9a6a","#6a7a4a","#2d6a1a","#ffffff","#f0fdf4","Sweet-pine aroma in velvety grey-green leaves.","Gentler than its cousin oregano.",             "Seed","Shoot","Velvety","Woody","White Bloom"),
  plant("Stevia",         "Stevia",         "Stevia rebaudiana",        "herb",    "Easy",     2,5,3,   "common",  "shrub",      "#4a8a3a","#2a6a1a","#2d6a1a","#ffffff","#d9f99d","Oval leaves with extraordinary natural sweetness.","A thousand sugars hiding in one leaf.",        "Seed","Shoot","Leafy","Bushy","White Bloom"),

  // ══ FERNS & MOSSES (12) ══════════════════════════════════════════════════
  plant("BostonFern",     "Boston Fern",    "Nephrolepis exaltata",     "fern",    "Medium",   5,10,5,  "uncommon","fern",       "#2d7a2d","#4aaa4a","#1a5a1a","#ffffff","#bbf7d0","Arching fronds of bright green pinnate leaves.","A green waterfall frozen in time.",            "Spore","First Frond","Arching","Spreading","Lush Fountain"),
  plant("MaidenhairFern", "Maidenhair Fern","Adiantum raddianum",       "fern",    "Hard",     7,20,8,  "rare",    "fern",       "#2d6a2d","#4a9a4a","#1a1a1a","#ffd700","#bbf7d0","Delicate fan-shaped leaflets on black wire stems.","As fragile as a whispered secret.",           "Spore","First Frond","Fan","Spreading","Silhouette"),
  plant("StaghornFern",   "Staghorn Fern",  "Platycerium bifurcatum",   "fern",    "Medium",   4,15,5,  "uncommon","fern",       "#4a8a4a","#2a6a2a","#1a5a1a","#ffd700","#a7f3d0","Antler-like fronds mounting on bark.","A stag frozen mid-leap on a piece of wood.",   "Spore","Shield","First Antler","Branching","Mounted"),
  plant("SwordFern",      "Sword Fern",     "Polystichum munitum",      "fern",    "Easy",     3,8,4,   "uncommon","fern",       "#1a5a1a","#2d7a2d","#1a4a1a","#ffd700","#bbf7d0","Long upright fronds arching in a vase shape.","An ancient forest guardian.",                  "Spore","First Frond","Upright","Arching","Vase"),
  plant("BirdsNestFern",  "Bird's Nest Fern","Asplenium nidus",         "fern",    "Easy",     3,10,5,  "uncommon","broad-leaf",  "#2d7a2d","#4aaa4a","#1a4a1a","#ffd700","#bbf7d0","Strap-like whole undivided fronds forming a rosette.","A nest woven by something green and patient.", "Spore","First Strap","Rosette","Spreading","Green Nest"),
  plant("AsparagusFern",  "Asparagus Fern", "Asparagus setaceus",       "fern",    "Easy",     3,5,3,   "common",  "fern",       "#5aaa5a","#3a8a3a","#1a4a1a","#ffffff","#d9f99d","Feathery needle-like leaves on arching stems.","So soft you forget how sharp it can be.",      "Spore","Needle","Plume","Arching","Lacy"),
  plant("RabbitFootFern", "Rabbit Foot Fern","Davallia canariensis",    "fern",    "Easy",     3,10,4,  "uncommon","fern",       "#2d7a2d","#4aaa4a","#8a6a4a","#ffd700","#bbf7d0","Furry creeping rhizomes with lacy fronds.","Lucky wherever it wanders.",                   "Spore","Creeping Foot","First Frond","Spreading","Lacy Canopy"),
  plant("TreeFern",       "Tree Fern",      "Cyathea cooperi",          "fern",    "Medium",   5,20,8,  "rare",    "tree",       "#2d7a2d","#4aaa4a","#5a3a1a","#ffd700","#bbf7d0","Trunk-bearing fern with long arching fronds.","Walking back through geological time.",         "Spore","Crozier","Young Trunk","Canopy","Ancient"),
  plant("RoyalFern",      "Royal Fern",     "Osmunda regalis",          "fern",    "Easy",     4,10,5,  "uncommon","fern",       "#1a5a1a","#2d7a2d","#1a4a1a","#ffd700","#a7f3d0","Tall stately blue-green fronds in clumps.","Royalty earned through millions of years.",    "Spore","First Frond","Clumping","Tall","Blue-Green"),
  plant("OstrichFern",    "Ostrich Fern",   "Matteuccia struthiopteris","fern",    "Easy",     3,8,4,   "uncommon","fern",       "#1a5a1a","#2d7a2d","#1a3a1a","#ffd700","#bbf7d0","Tall vase-shaped fronds like ostrich plumes.","Grace measured in arching green curves.",       "Spore","Crozier","Unrolling","Vase","Plume"),
  plant("SheetMoss",      "Sheet Moss",     "Hypnum cupressiforme",     "fern",    "Very Easy",2,5,3,   "common",  "rosette",    "#5aaa5a","#3a8a3a","#1a4a1a","#ffffff","#bbf7d0","Flat carpet of small feathery fronds.","Silence has a texture, and this is it.",         "Spore","Patch","Mat","Sheet","Carpet"),
  plant("CushionMoss",    "Cushion Moss",   "Leucobryum glaucum",       "fern",    "Very Easy",1,5,3,   "common",  "rosette",    "#7aaa6a","#5a8a4a","#1a4a1a","#ffffff","#d9f99d","Soft dome-shaped mounds of silver-green moss.","A pillow left by the forest floor.",           "Spore","Patch","Mound","Dome","Emerald Dome"),

  // ══ VINES & CLIMBERS (10) ════════════════════════════════════════════════
  plant("EnglishIvy",     "English Ivy",    "Hedera helix",             "vine",    "Easy",     3,5,3,   "common",  "vine",       "#1a4a1a","#2d6a2d","#1a3a1a","#ffd700","#bbf7d0","Three-lobed dark green leaves cling to everything.","Once it starts climbing, it forgets to stop.", "Seed","First Leaf","Trailing","Climbing","Dense"),
  plant("Bougainvillea",  "Bougainvillea",  "Bougainvillea spectabilis", "vine",   "Medium",   5,20,8,  "rare",    "vine",       "#1a4a1a","#e84085","#1a4a1a","#e84085","#fce7f3","Papery magenta bracts covering sprawling vines.","Not a flower — a declaration.",                "Seed","Shoot","Climbing","Blooming","Blazing"),
  plant("Wisteria",       "Wisteria",       "Wisteria sinensis",        "vine",    "Medium",   4,20,8,  "rare",    "vine",       "#1a4a1a","#9060c0","#1a4a1a","#9060c0","#e9d5ff","Cascading purple racemes on woody vines.","It takes years to bloom, and you wait willingly.","Seedling","Twining","Leafy","Raceme","Cascade"),
  plant("PassionFlower",  "Passion Flower", "Passiflora caerulea",      "vine",    "Medium",   4,15,6,  "rare",    "vine",       "#1a4a1a","#6040a0","#1a4a1a","#6040a0","#e9d5ff","Exotic fringed flowers on climbing vines.","A medieval vision of heaven, growing wild.",   "Seed","Tendril","Climbing","Budding","Crown Bloom"),
  plant("Sweet Pea",      "Sweet Pea",      "Lathyrus odoratus",        "vine",    "Easy",     3,10,4,  "uncommon","vine",       "#1a4a1a","#ff8aad","#1a4a1a","#ff8aad","#fce7f3","Delicately scented butterfly-shaped blooms.","The scent of an English summer, concentrated.", "Seed","Tendril","Climbing","Budding","Butterfly"),
  plant("Clematis",       "Clematis",       "Clematis viticella",       "vine",    "Medium",   4,15,6,  "rare",    "vine",       "#1a4a1a","#8060c0","#1a4a1a","#8060c0","#e9d5ff","Star-shaped purple-blue flowers on climbing stems.","The queen of climbers — and she knows it.",    "Seed","Twining","Climbing","Budding","Star Bloom"),
  plant("HoneyGold",      "Honeysuckle",    "Lonicera japonica",        "vine",    "Easy",     3,10,4,  "uncommon","vine",       "#1a4a1a","#ffd700","#1a4a1a","#ffd700","#fef3c7","Tubular gold and white flowers on vigorous vines.","The trumpet the bees answer.",                 "Seed","Shoot","Climbing","Budding","Trumpet"),
  plant("Virginia",       "Virginia Creeper","Parthenocissus quinquefolia","vine",  "Easy",     2,8,4,   "uncommon","vine",       "#1a4a1a","#e84040","#1a4a1a","#e84040","#fda4af","Five-lobed leaves turning scarlet in autumn.","The wall that chose its own wallpaper.",        "Seed","Tendril","Climbing","Leafy","Scarlet"),
  plant("Moonflower",     "Moonflower",     "Ipomoea alba",             "vine",    "Easy",     3,12,5,  "uncommon","vine",       "#1a4a1a","#ffffff","#1a4a1a","#ffffff","#f0fdf4","Large white flowers that open at dusk.","The night-shift bloomer — patient until dark.",  "Seed","Climbing","Leafy","Budding","Moon Bloom"),
  plant("TrumpetVine",    "Trumpet Vine",   "Campsis radicans",         "vine",    "Easy",     3,10,4,  "uncommon","vine",       "#1a4a1a","#f97316","#1a4a1a","#f97316","#fed7aa","Flared orange trumpet blooms on vigorous vines.","Every hummingbird knows this address.",         "Seed","Shoot","Climbing","Budding","Orange Trumpet"),

  // ══ TREES & SHRUBS (10) ══════════════════════════════════════════════════
  plant("FidleafFig",     "Fiddle-leaf Fig","Ficus lyrata",             "tree",    "Hard",     6,20,8,  "rare",    "broad-leaf",  "#1a3a0a","#0f250a","#3a2a1a","#ffd700","#86efac","Giant violin-shaped glossy leaves on a tree trunk.","Dramatic as an opera, demanding as a diva.",  "Seedling","Leaf Pair","Branching","Canopy","Grand"),
  plant("OliveTree",      "Olive Tree",     "Olea europaea",            "tree",    "Easy",     3,20,8,  "uncommon","tree",       "#8a9a6a","#6a7a4a","#5a3a1a","#ffd700","#d9f99d","Silver-green narrow leaves on gnarled branches.","Ancient witness to every Mediterranean summer.","Seedling","Sapling","Branching","Mature","Fruiting"),
  plant("LemonTree",      "Lemon Tree",     "Citrus limon",             "tree",    "Medium",   4,20,8,  "rare",    "shrub",      "#4a8a2a","#2a6a0a","#5a3a1a","#ffd700","#fef3c7","Glossy leaves with fragrant white flowers and yellow fruit.","Sunshine concentrated into a fruit.",       "Seed","Sapling","Leafy","Flowering","Fruiting"),
  plant("CherryBlossom",  "Cherry Blossom", "Prunus serrulata",         "tree",    "Medium",   5,25,10, "rare",    "tree",       "#2d5a1a","#fda4af","#5a3a1a","#fda4af","#fce7f3","Clouds of pink blossoms on bare spring branches.","Twelve days of impossible beauty.",           "Seed","Sapling","Leafy","Budding","Pink Cloud"),
  plant("JapaneseMaple",  "Japanese Maple", "Acer palmatum",            "tree",    "Medium",   4,20,8,  "rare",    "tree",       "#8a2020","#aa3030","#5a3a1a","#fda4af","#fda4af","Finely cut crimson leaves on graceful branches.","Autumn captured in a living sculpture.",        "Seed","Sapling","Leafing","Spreading","Crimson"),
  plant("BonsaiPine",     "Bonsai Pine",    "Pinus thunbergii",         "tree",    "Hard",     3,30,12, "legendary","tree",      "#2d5a2d","#4a8a4a","#5a3a1a","#ffd700","#d9f99d","Miniature pine shaped by decades of patience.","A forest condensed into a single soul.",        "Seedling","Sapling","Training","Wired","Masterwork"),
  plant("BambooPlant",    "Lucky Bamboo",   "Dracaena sanderiana",      "tree",    "Very Easy",2,8,4,   "uncommon","tree",       "#5aaa5a","#3a8a3a","#4a8a2a","#ffd700","#d9f99d","Twisted green stalks grown in water.","Luck arrives on the current, carried by green.","Cutting","Single","Spiral","Multi-Stalk","Tower"),
  plant("FigTree",        "Common Fig",     "Ficus carica",             "tree",    "Easy",     4,15,6,  "uncommon","tree",       "#4a7a2a","#2a5a0a","#5a3a1a","#c084fc","#d9f99d","Lobed grey-green leaves with sweet hidden fruit.","The fig keeps its sweetness inside, like wisdom.","Seed","Sapling","Leafy","Figgy","Ripe"),
  plant("Eucalyptus",     "Eucalyptus",     "Eucalyptus globulus",      "tree",    "Easy",     4,15,6,  "uncommon","tree",       "#7a9a8a","#5a7a6a","#5a3a1a","#ffffff","#a7f3d0","Silver-blue aromatic leaves on a fast grower.","The forest fills with its scent before the rain.","Seedling","Sapling","Silver","Tall","Flowering"),
  plant("CacaoTree",      "Cacao",          "Theobroma cacao",          "tree",    "Hard",     6,25,10, "rare",    "tree",       "#5a3a1a","#8a5a1a","#5a2a0a","#ff8aad","#fde68a","Tropical tree with pink-flushed pod-bearing trunk.","From this tree came every chocolate dream.",   "Seed","Seedling","Leafy","Podding","Harvest"),

  // ══ AQUATIC (5) ══════════════════════════════════════════════════════════
  plant("WaterLily",      "Water Lily",     "Nymphaea alba",            "aquatic", "Medium",   4,20,8,  "rare",    "aquatic",    "#1a5a1a","#2d7a2d","#1a3a1a","#ffffff","#a7f3d0","Floating round leaves with ethereal white flowers.","Rooted in mud, blooming in sun.",              "Bulb","Pad","Floating","Budding","White Star"),
  plant("Lotus",          "Lotus",          "Nelumbo nucifera",         "aquatic", "Hard",     5,25,10, "legendary","aquatic",   "#1a5a1a","#2d7a2d","#1a3a1a","#ff8aad","#fce7f3","Sacred pink blooms rising from muddy water.","Born from the dark, perfected in the light.",   "Seed","Pad","Rising","Bud","Sacred Bloom"),
  plant("WaterHyacinth",  "Water Hyacinth", "Eichhornia crassipes",     "aquatic", "Easy",     3,10,5,  "uncommon","aquatic",    "#4a7a8a","#2a5a6a","#1a3a1a","#9060c0","#e9d5ff","Floating rosettes with purple flower spikes.","It outgrows every pond it enters.",            "Seed","Float","Rosette","Flowering","Purple Spike"),
  plant("Papyrus",        "Papyrus",        "Cyperus papyrus",          "aquatic", "Easy",     3,12,5,  "uncommon","aquatic",    "#5aaa5a","#3a8a3a","#1a5a1a","#ffd700","#d9f99d","Umbrella-like clusters of thin stems in water.","Egypt wrote its history on this plant.",       "Rhizome","Stem","Cluster","Full","Umbrella"),
  plant("Cattail",        "Cattail",        "Typha latifolia",          "aquatic", "Easy",     2,8,4,   "uncommon","sword",      "#5aaa5a","#3a8a3a","#5a3a1a","#c0a040","#d9f99d","Tall sword-like leaves with brown hot-dog spikes.","The torch that never burns.",                  "Rhizome","Shoot","Stem","Spiking","Brown Spike"),
];

// ─── Merge affinities into plant defs ────────────────────────────────────────

export const PLANTS: Record<string, PlantDef> = {};

for (const raw of ALL_PLANTS_RAW) {
  const catDefault = CAT_DEFAULTS[raw.category];
  const override = AFFINITY_OVERRIDES[raw.id] ?? {};
  const likes: Suit[] = override.likes ?? catDefault.likes;
  const dislikes: Suit[] = override.dislikes ?? catDefault.dislikes;
  const darkPlant: boolean = override.dark ?? catDefault.dark ?? false;
  PLANTS[raw.id] = { ...raw, likes, dislikes, darkPlant } as PlantDef;
}
