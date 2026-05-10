export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";
export type Suit = "water" | "light" | "care" | "earth";
export type CardTheme = "blue" | "green" | "orange" | "gold" | "brown" | "cyan" | "purple" | "terracotta";

export interface CardDef {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  value: number;        // 1–8 for straight detection
  suit: Suit;
  effects: {
    health?: number;
    growth?: number;
    happiness?: number;
  };
  theme: CardTheme;
  iconName: string;
}

export type PlantType = "Succulent" | "Rose" | "Monstera" | "Orchid" | "Cactus" | "Sunflower";

export interface PlantDef {
  id: PlantType;
  name: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Very Easy";
  healthLossRate: number;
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
  flashEffect?: boolean;
}

export type PokerHandType =
  | "high-card"
  | "pair"
  | "two-pair"
  | "three-of-a-kind"
  | "straight"
  | "flush"
  | "full-house"
  | "four-of-a-kind"
  | "straight-flush";

export interface HandResult {
  type: PokerHandType;
  label: string;
  tagline: string;
  targetAll: boolean;
  color: string;
}

export interface GameState {
  slots: (ActivePlant | null)[];
  hand: CardDef[];           // always 10 cards
  selectedIndices: number[]; // which card indices are selected
  focusedSlot: number | null;
  detectedHand: HandResult | null;
  seeds: number;
  totalBlooms: number;
  tickCount: number;
  lastPlayedHand: HandResult | null;
  animatingCards: number[];   // indices leaving (for exit animation trigger)
}

export type GameAction =
  | { type: "PLANT_SEED"; slotIndex: number; plantType: PlantType }
  | { type: "TOGGLE_CARD"; index: number }
  | { type: "PLAY_HAND" }
  | { type: "TICK" }
  | { type: "FOCUS_SLOT"; slotIndex: number | null }
  | { type: "REMOVE_PLANT"; slotIndex: number }
  | { type: "CLEAR_FLASH" }
  | { type: "CLEAR_LAST_HAND" };
