export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";
export type Suit = "water" | "light" | "care" | "earth";
export type CardTheme =
  | "blue" | "green" | "orange" | "gold" | "brown" | "cyan"
  | "purple" | "terracotta" | "teal" | "pink" | "lime" | "amber"
  | "indigo" | "rose" | "emerald" | "slate" | "violet";
export type PlantRarity = "common" | "uncommon" | "rare" | "legendary";
export type Weather = "none" | "rain" | "sunshine" | "frost" | "storm" | "moonlight";
export type PlantVisualState = "normal" | "wet" | "frozen" | "burned" | "glowing";
export type PlantCategory = "succulent" | "cactus" | "tropical" | "flower" | "herb" | "fern" | "vine" | "tree" | "aquatic";
export type SvgFamily =
  | "rosette" | "cactus-tall" | "cactus-barrel" | "broad-leaf"
  | "sword" | "flower-rose" | "flower-round" | "orchid"
  | "vine" | "fern" | "tree" | "shrub" | "aquatic";

export type Season = "spring" | "summer" | "autumn" | "winter" | "monsoon" | "eclipse";

export interface PlantColorPalette {
  leaf: string;
  leaf2: string;
  stem: string;
  flower: string;
  accent: string;
}

export interface CardDef {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  value: number;
  suit: Suit;
  effects: {
    health?: number;
    growth?: number;
    happiness?: number;
  };
  theme: CardTheme;
  iconName: string;
  shopCost: number;
}

export interface PlantDef {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  category: PlantCategory;
  difficulty: "Very Easy" | "Easy" | "Medium" | "Hard";
  healthLossRate: number;
  shopCost: number;
  bloomReward: number;
  rarity: PlantRarity;
  flavorText: string;
  stageNames: [string, string, string, string, string];
  svgFamily: SvgFamily;
  palette: PlantColorPalette;
  likes: Suit[];
  dislikes: Suit[];
  darkPlant: boolean;
}

export interface ActivePlant {
  instanceId: string;
  type: string;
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
  | "high-card" | "pair" | "two-pair" | "three-of-a-kind"
  | "straight" | "flush" | "full-house" | "four-of-a-kind" | "straight-flush";

export interface HandResult {
  type: PokerHandType;
  label: string;
  tagline: string;
  targetAll: boolean;
  color: string;
  weatherTrigger?: Weather;
}

export interface ComboResult {
  label: string;
  h: number;
  g: number;
  hp: number;
  positive: boolean;
}

export interface GameState {
  slots: (ActivePlant | null)[];
  hand: CardDef[];
  selectedIndices: number[];
  focusedSlot: number | null;
  detectedHand: HandResult | null;
  gold: number;
  seedInventory: Record<string, number>;
  deckPool: string[];
  totalBlooms: number;
  tickCount: number;
  lastPlayedHand: HandResult | null;
  animatingCards: number[];
  weather: Weather;
  weatherTicksLeft: number;
  season: Season;
  seasonTick: number;
  lastPlayedSuit: Suit | null;
  comboResult: ComboResult | null;
}

export type GameAction =
  | { type: "PLANT_SEED"; slotIndex: number; plantType: string }
  | { type: "TOGGLE_CARD"; index: number }
  | { type: "PLAY_HAND" }
  | { type: "TICK" }
  | { type: "FOCUS_SLOT"; slotIndex: number | null }
  | { type: "REMOVE_PLANT"; slotIndex: number }
  | { type: "CLEAR_FLASH" }
  | { type: "CLEAR_LAST_HAND" }
  | { type: "CLEAR_COMBO" }
  | { type: "BUY_CARD"; cardId: string; replaceIndex: number }
  | { type: "BUY_SEED"; plantId: string; quantity: number };
