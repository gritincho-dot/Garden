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
    iconName: "arrow-up"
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
    name: "Talk to Plant",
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
    effects: { health: 30, happiness: 30, repot: true },
    theme: "terracotta",
    iconName: "box"
  }
};

export const BASE_DECK = [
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
    description: "Cute chunky design. Slow health loss.",
    difficulty: "Easy",
    healthLossPerDay: 3,
    bloomReward: 3
  },
  Rose: {
    id: "Rose",
    name: "Rose",
    description: "Romantic, dramatic bloom.",
    difficulty: "Medium",
    healthLossPerDay: 5,
    bloomReward: 5
  },
  Monstera: {
    id: "Monstera",
    name: "Monstera",
    description: "Big leaves that grow visually.",
    difficulty: "Easy",
    healthLossPerDay: 4,
    bloomReward: 4
  },
  Orchid: {
    id: "Orchid",
    name: "Orchid",
    description: "Stunning payoff, needs attention.",
    difficulty: "Hard",
    healthLossPerDay: 8,
    bloomReward: 10
  },
  Cactus: {
    id: "Cactus",
    name: "Cactus",
    description: "Minimal care needed.",
    difficulty: "Very Easy",
    healthLossPerDay: 1,
    bloomReward: 2
  },
  Sunflower: {
    id: "Sunflower",
    name: "Sunflower",
    description: "Massive bloom.",
    difficulty: "Medium",
    healthLossPerDay: 6,
    bloomReward: 6
  }
};
