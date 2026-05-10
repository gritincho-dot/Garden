export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export interface CardDef {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  cost?: number; // Not used in this simple version, but good for future
  effects: {
    health?: number;
    growth?: number;
    happiness?: number;
    repot?: boolean;
  };
  theme: "blue" | "green" | "orange" | "gold" | "brown" | "cyan" | "purple" | "terracotta";
  iconName: string;
}

export type PlantType = "Succulent" | "Rose" | "Monstera" | "Orchid" | "Cactus" | "Sunflower";

export interface PlantDef {
  id: PlantType;
  name: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Very Easy";
  healthLossPerDay: number;
  bloomReward: number; // seeds
}

export interface ActivePlant {
  id: string; // unique instance id
  type: PlantType;
  stage: 1 | 2 | 3 | 4 | 5; // 1: Seed, 2: Sprout, 3: Young, 4: Mature, 5: Blooming
  health: number; // 0-100
  growth: number; // 0-100 (resets to 0 on stage up)
  happiness: number; // 0-100
  isDead: boolean;
  hasBloomed: boolean;
}

export interface GameState {
  day: number;
  seeds: number;
  deck: CardDef[];
  hand: CardDef[];
  discard: CardDef[];
  plants: ActivePlant[];
  maxPlants: number;
  selectedCardIndex: number | null;
  gameStatus: "start" | "playing" | "gameover";
}

export type GameAction =
  | { type: "START_GAME"; plantType: PlantType }
  | { type: "DRAW_CARDS" }
  | { type: "END_TURN" }
  | { type: "SELECT_CARD"; index: number }
  | { type: "PLAY_CARD"; plantId: string }
  | { type: "BUY_PLANT_SLOT" }
  | { type: "PLANT_SEED"; plantType: PlantType; slotIndex: number };
