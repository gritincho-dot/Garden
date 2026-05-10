import { CardDef, PlantDef } from "./game-types";

export const CARDS: Record<string, CardDef> = {
  water: {
    id: "water",
    name: "Water",
    description: "+15 Health, +5 Growth",
    rarity: "common",
    effects: { health: 15, growth: 5 },
    theme: "blue",
    iconName: "droplet"
  },
  grow: {
    id: "grow",
    name: "Grow",
    description: "+20 Growth",
    rarity: "common",
    effects: { growth: 20 },
    theme: "green",
    iconName: "sprout"
  },
  prune: {
    id: "prune",
    name: "Prune",
    description: "+20 Happiness, -5 Growth",
    rarity: "uncommon",
    effects: { happiness: 20, growth: -5 },
    theme: "orange",
    iconName: "scissors"
  },
  sunlight: {
    id: "sunlight",
    name: "Sunlight",
    description: "+10 All Stats",
    rarity: "uncommon",
    effects: { health: 10, growth: 10, happiness: 10 },
    theme: "gold",
    iconName: "sun"
  },
  fertilize: {
    id: "fertilize",
    name: "Fertilize",
    description: "+30 Growth, +10 Health",
    rarity: "rare",
    effects: { growth: 30, health: 10 },
    theme: "brown",
    iconName: "leaf"
  },
  mist: {
    id: "mist",
    name: "Mist",
    description: "+25 Health, +15 Happiness",
    rarity: "rare",
    effects: { health: 25, happiness: 15 },
    theme: "cyan",
    iconName: "cloud"
  },
  talk: {
    id: "talk",
    name: "Talk",
    description: "+40 Happiness",
    rarity: "legendary",
    effects: { happiness: 40 },
    theme: "purple",
    iconName: "message-circle"
  },
  repot: {
    id: "repot",
    name: "Repot",
    description: "+30 Health & Happiness",
    rarity: "epic",
    effects: { health: 30, happiness: 30 },
    theme: "terracotta",
    iconName: "box"
  }
};

export const BASE_DECK: CardDef[] = [
  CARDS.water, CARDS.water, CARDS.water, CARDS.water, CARDS.water,
  CARDS.grow, CARDS.grow, CARDS.grow, CARDS.grow,
  CARDS.prune, CARDS.prune,
  CARDS.sunlight, CARDS.sunlight,
  CARDS.fertilize,
  CARDS.mist,
  CARDS.talk,
  CARDS.repot
];

export const PLANTS: Record<string, PlantDef> = {
  Succulent: {
    id: "Succulent",
    name: "Succulent",
    description: "Hardy and forgiving. Great starter plant.",
    difficulty: "Very Easy",
    healthLossRate: 3,
    seedCost: 0,
    bloomReward: 2
  },
  Cactus: {
    id: "Cactus",
    name: "Cactus",
    description: "Virtually indestructible. Very slow grower.",
    difficulty: "Very Easy",
    healthLossRate: 1,
    seedCost: 0,
    bloomReward: 2
  },
  Monstera: {
    id: "Monstera",
    name: "Monstera",
    description: "Big dramatic leaves. Steady grower.",
    difficulty: "Easy",
    healthLossRate: 4,
    seedCost: 1,
    bloomReward: 4
  },
  Rose: {
    id: "Rose",
    name: "Rose",
    description: "Romantic and demanding. Worth every petal.",
    difficulty: "Medium",
    healthLossRate: 5,
    seedCost: 2,
    bloomReward: 5
  },
  Sunflower: {
    id: "Sunflower",
    name: "Sunflower",
    description: "Loves sunlight. Towers when it blooms.",
    difficulty: "Medium",
    healthLossRate: 6,
    seedCost: 3,
    bloomReward: 6
  },
  Orchid: {
    id: "Orchid",
    name: "Orchid",
    description: "Delicate and exquisite. High risk, high reward.",
    difficulty: "Hard",
    healthLossRate: 8,
    seedCost: 5,
    bloomReward: 10
  }
};
