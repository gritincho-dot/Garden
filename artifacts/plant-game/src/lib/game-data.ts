import { CardDef, PlantDef } from "./game-types";

export const CARDS: Record<string, CardDef> = {
  water:     { id: "water",     name: "Water",     rarity: "common",    description: "+15 Health, +5 Growth",       value: 1, suit: "water", theme: "blue",       iconName: "droplet",        effects: { health: 15, growth: 5 } },
  grow:      { id: "grow",      name: "Grow",      rarity: "common",    description: "+20 Growth",                  value: 2, suit: "light", theme: "green",      iconName: "sprout",         effects: { growth: 20 } },
  prune:     { id: "prune",     name: "Prune",     rarity: "uncommon",  description: "+20 Happiness, -5 Growth",    value: 3, suit: "care",  theme: "orange",     iconName: "scissors",       effects: { happiness: 20, growth: -5 } },
  sunlight:  { id: "sunlight",  name: "Sunlight",  rarity: "uncommon",  description: "+10 All Stats",               value: 4, suit: "light", theme: "gold",       iconName: "sun",            effects: { health: 10, growth: 10, happiness: 10 } },
  fertilize: { id: "fertilize", name: "Fertilize", rarity: "rare",      description: "+30 Growth, +10 Health",      value: 5, suit: "earth", theme: "brown",      iconName: "leaf",           effects: { growth: 30, health: 10 } },
  mist:      { id: "mist",      name: "Mist",      rarity: "rare",      description: "+25 Health, +15 Happiness",   value: 6, suit: "water", theme: "cyan",       iconName: "cloud",          effects: { health: 25, happiness: 15 } },
  talk:      { id: "talk",      name: "Talk",      rarity: "legendary", description: "+40 Happiness",               value: 7, suit: "care",  theme: "purple",     iconName: "message-circle", effects: { happiness: 40 } },
  repot:     { id: "repot",     name: "Repot",     rarity: "epic",      description: "+30 Health & Happiness",      value: 8, suit: "earth", theme: "terracotta", iconName: "box",            effects: { health: 30, happiness: 30 } },
};

export const CARD_POOL: CardDef[] = [
  ...Array(6).fill(CARDS.water),
  ...Array(5).fill(CARDS.grow),
  ...Array(4).fill(CARDS.prune),
  ...Array(3).fill(CARDS.sunlight),
  ...Array(3).fill(CARDS.fertilize),
  ...Array(2).fill(CARDS.mist),
  ...Array(1).fill(CARDS.talk),
  ...Array(1).fill(CARDS.repot),
];

export function drawCards(count: number): CardDef[] {
  return Array.from({ length: count }, () => CARD_POOL[Math.floor(Math.random() * CARD_POOL.length)]);
}

export const PLANTS: Record<string, PlantDef> = {
  Succulent: {
    id: "Succulent", name: "Succulent", difficulty: "Very Easy",
    description: "Hardy and forgiving. Great starter plant.",
    healthLossRate: 3, seedCost: 0, bloomReward: 2, rarity: "common",
    flavorText: "It stores sunlight in its plump, patient leaves.",
    stageNames: ["Dormant", "Sprouting", "Rosette", "Full Rosette", "Flowering"],
  },
  Cactus: {
    id: "Cactus", name: "Cactus", difficulty: "Very Easy",
    description: "Virtually indestructible. Very slow grower.",
    healthLossRate: 1, seedCost: 0, bloomReward: 2, rarity: "common",
    flavorText: "Patience forged into spines and silence.",
    stageNames: ["Seedling", "Pup", "Column", "Branching", "Crowned"],
  },
  Monstera: {
    id: "Monstera", name: "Monstera", difficulty: "Easy",
    description: "Big dramatic leaves. Steady grower.",
    healthLossRate: 4, seedCost: 1, bloomReward: 4, rarity: "uncommon",
    flavorText: "Each split in its leaf is a window to another world.",
    stageNames: ["Seedling", "First Leaf", "Splitting", "Canopy", "Deliciosa"],
  },
  Rose: {
    id: "Rose", name: "Rose", difficulty: "Medium",
    description: "Romantic and demanding. Worth every petal.",
    healthLossRate: 5, seedCost: 2, bloomReward: 5, rarity: "rare",
    flavorText: "Beauty forged through thorns and stubborn grace.",
    stageNames: ["Hip", "Shoot", "Budded", "Blushing", "Full Bloom"],
  },
  Sunflower: {
    id: "Sunflower", name: "Sunflower", difficulty: "Medium",
    description: "Loves sunlight. Towers when it blooms.",
    healthLossRate: 6, seedCost: 3, bloomReward: 6, rarity: "rare",
    flavorText: "It never stops turning toward the light.",
    stageNames: ["Kernel", "Seedling", "Stalking", "Heading", "Solar Crown"],
  },
  Orchid: {
    id: "Orchid", name: "Orchid", difficulty: "Hard",
    description: "Delicate and exquisite. High risk, high reward.",
    healthLossRate: 8, seedCost: 5, bloomReward: 10, rarity: "legendary",
    flavorText: "A bloom worth a thousand patient seasons.",
    stageNames: ["Keiki", "Rhizome", "Leafing", "Spiking", "Anthesis"],
  },
};
