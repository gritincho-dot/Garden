export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export interface CardDef {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  effects: {
    health?: number;
    growth?: number;
    happiness?: number;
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
  healthLossRate: number;  // health lost per 30 ticks
  seedCost: number;
  bloomReward: number;
}

export interface ActivePlant {
  instanceId: string;
  type: PlantType;
  stage: 1 | 2 | 3 | 4 | 5;
  health: number;
  growth: number;
  happiness: number;
  isDead: boolean;
  hasBloomed: boolean;
  justBloomed: boolean;
}

export interface GameState {
  slots: (ActivePlant | null)[];
  hand: CardDef[];
  deck: CardDef[];
  discard: CardDef[];
  seeds: number;
  totalBlooms: number;
  tickCount: number;
  selectedSlot: number | null;
}

export type GameAction =
  | { type: "PLANT_SEED"; slotIndex: number; plantType: PlantType }
  | { type: "PLAY_CARD"; slotIndex: number; cardIndex: number }
  | { type: "TICK" }
  | { type: "SELECT_SLOT"; slotIndex: number | null }
  | { type: "REMOVE_PLANT"; slotIndex: number }
  | { type: "CLEAR_BLOOMED"; slotIndex: number };
