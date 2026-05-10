import { CardDef, PlantDef } from "./game-types";

export const CARDS: Record<string, CardDef> = {
  water: {
    id: "water", name: "Water", rarity: "common",
    description: "+15 Health, +5 Growth",
    value: 1, suit: "water", theme: "blue", iconName: "droplet",
    effects: { health: 15, growth: 5 },
  },
  grow: {
    id: "grow", name: "Grow", rarity: "common",
    description: "+20 Growth",
    value: 2, suit: "light", theme: "green", iconName: "sprout",
    effects: { growth: 20 },
  },
  prune: {
    id: "prune", name: "Prune", rarity: "uncommon",
    description: "+20 Happiness, -5 Growth",
    value: 3, suit: "care", theme: "orange", iconName: "scissors",
    effects: { happiness: 20, growth: -5 },
  },
  sunlight: {
    id: "sunlight", name: "Sunlight", rarity: "uncommon",
    description: "+10 All Stats",
    value: 4, suit: "light", theme: "gold", iconName: "sun",
    effects: { health: 10, growth: 10, happiness: 10 },
  },
  fertilize: {
    id: "fertilize", name: "Fertilize", rarity: "rare",
    description: "+30 Growth, +10 Health",
    value: 5, suit: "earth", theme: "brown", iconName: "leaf",
    effects: { growth: 30, health: 10 },
  },
  mist: {
    id: "mist", name: "Mist", rarity: "rare",
    description: "+25 Health, +15 Happiness",
    value: 6, suit: "water", theme: "cyan", iconName: "cloud",
    effects: { health: 25, happiness: 15 },
  },
  talk: {
    id: "talk", name: "Talk", rarity: "legendary",
    description: "+40 Happiness",
    value: 7, suit: "care", theme: "purple", iconName: "message-circle",
    effects: { happiness: 40 },
  },
  repot: {
    id: "repot", name: "Repot", rarity: "epic",
    description: "+30 Health & Happiness",
    value: 8, suit: "earth", theme: "terracotta", iconName: "box",
    effects: { health: 30, happiness: 30 },
  },
};

// Weighted pool: 25 card definitions (with repetition)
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
  return Array.from({ length: count }, () => {
    return CARD_POOL[Math.floor(Math.random() * CARD_POOL.length)];
  });
}

export const PLANTS: Record<string, PlantDef> = {
  Succulent: { id: "Succulent", name: "Succulent", description: "Hardy and forgiving. Great starter plant.", difficulty: "Very Easy", healthLossRate: 3, seedCost: 0, bloomReward: 2 },
  Cactus:    { id: "Cactus",    name: "Cactus",    description: "Virtually indestructible. Very slow grower.", difficulty: "Very Easy", healthLossRate: 1, seedCost: 0, bloomReward: 2 },
  Monstera:  { id: "Monstera",  name: "Monstera",  description: "Big dramatic leaves. Steady grower.", difficulty: "Easy", healthLossRate: 4, seedCost: 1, bloomReward: 4 },
  Rose:      { id: "Rose",      name: "Rose",      description: "Romantic and demanding. Worth every petal.", difficulty: "Medium", healthLossRate: 5, seedCost: 2, bloomReward: 5 },
  Sunflower: { id: "Sunflower", name: "Sunflower", description: "Loves sunlight. Towers when it blooms.", difficulty: "Medium", healthLossRate: 6, seedCost: 3, bloomReward: 6 },
  Orchid:    { id: "Orchid",    name: "Orchid",    description: "Delicate and exquisite. High risk, high reward.", difficulty: "Hard", healthLossRate: 8, seedCost: 5, bloomReward: 10 },
};
