import { GameState, GameAction, ActivePlant, Weather } from "./game-types";
import { drawFromDeck, PLANTS, CARDS, INITIAL_DECK } from "./game-data";
import { detectHand } from "./poker";

const MAX_STAT = 100;
const HAND_SIZE = 7;
const HEALTH_LOSS_EVERY = 30;
const AUTO_GROWTH_EVERY = 5;
const WEATHER_DURATION = 60;

function clamp(v: number, min = 0, max = MAX_STAT) {
  return Math.max(min, Math.min(max, v));
}

function applyGrowth(plant: ActivePlant, delta: number): ActivePlant {
  if (plant.isDead || plant.hasBloomed) return plant;
  let growth = plant.growth + delta;
  let stage = plant.stage;
  let hasBloomed = plant.hasBloomed;
  let justBloomed = false;

  if (growth >= MAX_STAT && stage < 5) {
    growth -= MAX_STAT;
    stage = (stage + 1) as ActivePlant["stage"];
  }
  if (stage === 5 && !hasBloomed) {
    hasBloomed = true;
    justBloomed = true;
    growth = MAX_STAT;
  }
  growth = Math.max(0, stage === 5 ? clamp(growth) : growth);
  return { ...plant, growth, stage, hasBloomed, justBloomed };
}

function applyStats(plant: ActivePlant, h: number, g: number, hp: number): ActivePlant {
  if (plant.isDead) return plant;
  return applyGrowth({ ...plant, health: clamp(plant.health + h), happiness: clamp(plant.happiness + hp) }, g);
}

function advanceStage(plant: ActivePlant): ActivePlant {
  if (plant.isDead || plant.hasBloomed || plant.stage >= 5) return plant;
  return applyGrowth(plant, MAX_STAT - plant.growth);
}

const STARTER_INVENTORY: Record<string, number> = {
  Succulent: 3,
  Cactus: 2,
  AloeVera: 1,
  Basil: 1,
  Mint: 1,
};

export const initialGameState: GameState = {
  slots: [null, null, null],
  hand: drawFromDeck(INITIAL_DECK, HAND_SIZE),
  selectedIndices: [],
  focusedSlot: null,
  detectedHand: null,
  gold: 50,
  seedInventory: { ...STARTER_INVENTORY },
  deckPool: [...INITIAL_DECK],
  totalBlooms: 0,
  tickCount: 0,
  lastPlayedHand: null,
  animatingCards: [],
  weather: "none",
  weatherTicksLeft: 0,
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {

    case "PLANT_SEED": {
      const def = PLANTS[action.plantType];
      if (!def || state.slots[action.slotIndex] !== null) return state;
      const qty = state.seedInventory[action.plantType] ?? 0;
      if (qty <= 0) return state;
      const newPlant: ActivePlant = {
        instanceId: Math.random().toString(36).slice(2, 9),
        type: action.plantType, stage: 1, health: 60, growth: 0, happiness: 50,
        isDead: false, hasBloomed: false, justBloomed: false,
      };
      const newSlots = [...state.slots];
      newSlots[action.slotIndex] = newPlant;
      const newInventory = { ...state.seedInventory, [action.plantType]: qty - 1 };
      return { ...state, slots: newSlots, seedInventory: newInventory, focusedSlot: action.slotIndex };
    }

    case "TOGGLE_CARD": {
      const already = state.selectedIndices.includes(action.index);
      let next: number[];
      if (already) {
        next = state.selectedIndices.filter(i => i !== action.index);
      } else {
        if (state.selectedIndices.length >= 5) return state;
        next = [...state.selectedIndices, action.index];
      }
      const detectedHand = detectHand(next.map(i => state.hand[i]));
      return { ...state, selectedIndices: next, detectedHand };
    }

    case "PLAY_HAND": {
      if (state.selectedIndices.length === 0 || !state.detectedHand) return state;
      const hand = state.detectedHand;
      const selectedCards = state.selectedIndices.map(i => state.hand[i]);
      const { h, g, hp, stageAdvance } = computeEffect(hand.type, selectedCards);

      let newSlots = [...state.slots];
      let goldGained = 0;
      let bloomCount = 0;

      const applyToPlant = (plant: ActivePlant): ActivePlant => {
        if (!plant || plant.isDead || plant.hasBloomed) return plant;
        let p = applyStats(plant, h, g, hp);
        if (stageAdvance) p = advanceStage(p);
        p = { ...p, flashEffect: true };
        if (p.justBloomed) { goldGained += PLANTS[plant.type]?.bloomReward ?? 3; bloomCount++; }
        return p;
      };

      if (hand.targetAll) {
        newSlots = newSlots.map(p => p ? applyToPlant(p) : p);
      } else {
        const target = state.focusedSlot ?? newSlots.findIndex(p => p && !p.isDead && !p.hasBloomed);
        if (target >= 0 && newSlots[target]) newSlots[target] = applyToPlant(newSlots[target]!);
      }

      const newHand = [...state.hand];
      const replacements = drawFromDeck(state.deckPool, state.selectedIndices.length);
      state.selectedIndices.forEach((idx, i) => { newHand[idx] = replacements[i]; });

      const newWeather = hand.weatherTrigger ?? state.weather;
      const newWeatherTicks = hand.weatherTrigger ? WEATHER_DURATION : state.weatherTicksLeft;

      return {
        ...state,
        slots: newSlots,
        hand: newHand,
        selectedIndices: [],
        detectedHand: null,
        lastPlayedHand: hand,
        animatingCards: [...state.selectedIndices],
        gold: state.gold + goldGained,
        totalBlooms: state.totalBlooms + bloomCount,
        weather: newWeather,
        weatherTicksLeft: newWeatherTicks,
      };
    }

    case "TICK": {
      const newTick = state.tickCount + 1;
      let newSlots = [...state.slots];
      let goldGained = 0;
      let bloomCount = 0;
      const weather = state.weather;

      const newWeatherTicks = Math.max(0, state.weatherTicksLeft - 1);
      const newWeather: Weather = newWeatherTicks === 0 ? "none" : weather;

      newSlots = newSlots.map(plant => {
        if (!plant || plant.isDead || plant.hasBloomed) return plant;
        let updated = { ...plant, justBloomed: false };

        if (weather !== "frost" && newTick % HEALTH_LOSS_EVERY === 0) {
          const loss = PLANTS[plant.type]?.healthLossRate ?? 3;
          updated.health = Math.max(0, updated.health - loss);
          if (updated.health === 0) { updated.isDead = true; return updated; }
        }

        if (newTick % AUTO_GROWTH_EVERY === 0) {
          const growthBonus =
            weather === "sunshine" ? 2 :
            weather === "storm"    ? 3 : 1;
          updated = applyGrowth(updated, growthBonus);
          if (updated.justBloomed) {
            goldGained += PLANTS[plant.type]?.bloomReward ?? 3;
            bloomCount++;
          }
        }

        if (weather === "rain" && newTick % 15 === 0) {
          updated.health = clamp(updated.health + 3);
        }

        return updated;
      });

      return {
        ...state,
        tickCount: newTick,
        slots: newSlots,
        weather: newWeather,
        weatherTicksLeft: newWeatherTicks,
        gold: state.gold + goldGained,
        totalBlooms: state.totalBlooms + bloomCount,
      };
    }

    case "FOCUS_SLOT":
      return { ...state, focusedSlot: state.focusedSlot === action.slotIndex ? null : action.slotIndex };

    case "REMOVE_PLANT": {
      const newSlots = [...state.slots];
      newSlots[action.slotIndex] = null;
      return { ...state, slots: newSlots, focusedSlot: state.focusedSlot === action.slotIndex ? null : state.focusedSlot };
    }

    case "CLEAR_FLASH":
      return { ...state, slots: state.slots.map(p => p ? { ...p, flashEffect: false, justBloomed: false } : p), animatingCards: [] };

    case "CLEAR_LAST_HAND":
      return { ...state, lastPlayedHand: null };

    case "BUY_CARD": {
      const cardDef = CARDS[action.cardId];
      if (!cardDef) return state;
      if (state.gold < cardDef.shopCost) return state;
      if (action.replaceIndex < 0 || action.replaceIndex >= state.deckPool.length) return state;
      const newDeck = [...state.deckPool];
      newDeck[action.replaceIndex] = action.cardId;
      const newHand = state.hand.map(c =>
        c.id === state.deckPool[action.replaceIndex] ? cardDef : c
      );
      return { ...state, gold: state.gold - cardDef.shopCost, deckPool: newDeck, hand: newHand };
    }

    case "BUY_SEED": {
      const plantDef = PLANTS[action.plantId];
      if (!plantDef) return state;
      const totalCost = plantDef.shopCost * action.quantity;
      if (state.gold < totalCost) return state;
      const current = state.seedInventory[action.plantId] ?? 0;
      return {
        ...state,
        gold: state.gold - totalCost,
        seedInventory: { ...state.seedInventory, [action.plantId]: current + action.quantity },
      };
    }

    default:
      return state;
  }
}

type CardDef = import("./game-types").CardDef;

function computeEffect(type: string, cards: CardDef[]) {
  const base = cards[0];
  const bh = base?.effects.health ?? 0;
  const bg = base?.effects.growth ?? 0;
  const bhp = base?.effects.happiness ?? 0;
  const suit = base?.suit;

  switch (type) {
    case "high-card":      return { h: bh, g: bg, hp: bhp, stageAdvance: false };
    case "pair": {
      const s = cards.reduce((acc, c) => ({ h: acc.h + (c.effects.health??0), g: acc.g + (c.effects.growth??0), hp: acc.hp + (c.effects.happiness??0) }), { h:0, g:0, hp:0 });
      return { h: Math.round(s.h * 1.5), g: Math.round(s.g * 1.5), hp: Math.round(s.hp * 1.5), stageAdvance: false };
    }
    case "two-pair": {
      const s = cards.reduce((acc, c) => ({ h: acc.h + (c.effects.health??0), g: acc.g + (c.effects.growth??0), hp: acc.hp + (c.effects.happiness??0) }), { h:0, g:0, hp:0 });
      return { h: s.h * 2, g: s.g * 2, hp: s.hp * 2, stageAdvance: false };
    }
    case "three-of-a-kind": return { h: bh * 4, g: bg * 4, hp: bhp * 4, stageAdvance: false };
    case "straight":        return { h: 20, g: 25, hp: 20, stageAdvance: false };
    case "flush": {
      const fe: Record<string, { h: number; g: number; hp: number }> = {
        water: { h: 70, g: 10, hp: 20 }, light: { h: 10, g: 70, hp: 20 },
        care:  { h: 20, g: 10, hp: 70 }, earth: { h: 40, g: 40, hp: 30 },
      };
      const e = fe[suit ?? "water"] ?? { h: 30, g: 30, hp: 30 };
      return { ...e, stageAdvance: false };
    }
    case "full-house":      return { h: 50, g: 50, hp: 50, stageAdvance: false };
    case "four-of-a-kind":  return { h: 50, g: 60, hp: 50, stageAdvance: true };
    case "straight-flush":  return { h: 40, g: 40, hp: 40, stageAdvance: true };
    default:                return { h: 0, g: 0, hp: 0, stageAdvance: false };
  }
}
