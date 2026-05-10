import { GameState, GameAction, ActivePlant, Suit } from "./game-types";
import { drawCards, PLANTS } from "./game-data";
import { detectHand } from "./poker";

const MAX_STAT = 100;
const HAND_SIZE = 10;
const HEALTH_LOSS_EVERY = 30;
const AUTO_GROWTH_EVERY = 5;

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
  const base: ActivePlant = {
    ...plant,
    health: clamp(plant.health + h),
    happiness: clamp(plant.happiness + hp),
  };
  return applyGrowth(base, g);
}

function advanceStage(plant: ActivePlant): ActivePlant {
  if (plant.isDead || plant.hasBloomed || plant.stage >= 5) return plant;
  return applyGrowth(plant, MAX_STAT - plant.growth);
}

export const initialGameState: GameState = {
  slots: [null, null, null],
  hand: drawCards(HAND_SIZE),
  selectedIndices: [],
  focusedSlot: null,
  detectedHand: null,
  seeds: 3,
  totalBlooms: 0,
  tickCount: 0,
  lastPlayedHand: null,
  animatingCards: [],
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {

    case "PLANT_SEED": {
      const def = PLANTS[action.plantType];
      if (!def || state.seeds < def.seedCost) return state;
      if (state.slots[action.slotIndex] !== null) return state;

      const newPlant: ActivePlant = {
        instanceId: Math.random().toString(36).slice(2, 9),
        type: action.plantType,
        stage: 1, health: 60, growth: 0, happiness: 50,
        isDead: false, hasBloomed: false, justBloomed: false,
      };
      const newSlots = [...state.slots];
      newSlots[action.slotIndex] = newPlant;
      return { ...state, slots: newSlots, seeds: state.seeds - def.seedCost, focusedSlot: action.slotIndex };
    }

    case "TOGGLE_CARD": {
      const { index } = action;
      const already = state.selectedIndices.includes(index);
      let next: number[];
      if (already) {
        next = state.selectedIndices.filter(i => i !== index);
      } else {
        if (state.selectedIndices.length >= 5) return state; // max 5
        next = [...state.selectedIndices, index];
      }
      const selectedCards = next.map(i => state.hand[i]);
      const detectedHand = detectHand(selectedCards);
      return { ...state, selectedIndices: next, detectedHand };
    }

    case "PLAY_HAND": {
      if (state.selectedIndices.length === 0) return state;
      const selectedCards = state.selectedIndices.map(i => state.hand[i]);
      const hand = state.detectedHand;
      if (!hand) return state;

      // Calculate effects
      const { h, g, hp, stageAdvance } = computeEffect(hand.type, selectedCards);

      // Apply to plants
      let newSlots = [...state.slots];
      let seedsGained = 0;
      let bloomCount = 0;

      const applyToPlant = (plant: ActivePlant): ActivePlant => {
        if (!plant || plant.isDead || plant.hasBloomed) return plant;
        let p = applyStats(plant, h, g, hp);
        if (stageAdvance) p = advanceStage(p);
        p = { ...p, flashEffect: true };
        if (p.justBloomed) {
          seedsGained += PLANTS[plant.type].bloomReward;
          bloomCount++;
        }
        return p;
      };

      if (hand.targetAll) {
        newSlots = newSlots.map(p => p ? applyToPlant(p) : p);
      } else {
        // Single target: focused slot or first living plant
        const target = state.focusedSlot ?? newSlots.findIndex(p => p && !p.isDead && !p.hasBloomed);
        if (target >= 0 && newSlots[target]) {
          newSlots[target] = applyToPlant(newSlots[target]!);
        }
      }

      // Replace selected cards with new random draws
      const newHand = [...state.hand];
      const replacements = drawCards(state.selectedIndices.length);
      state.selectedIndices.forEach((idx, i) => {
        newHand[idx] = replacements[i];
      });

      return {
        ...state,
        slots: newSlots,
        hand: newHand,
        selectedIndices: [],
        detectedHand: null,
        lastPlayedHand: hand,
        animatingCards: [...state.selectedIndices],
        seeds: state.seeds + seedsGained,
        totalBlooms: state.totalBlooms + bloomCount,
      };
    }

    case "TICK": {
      const newTick = state.tickCount + 1;
      let newSlots = [...state.slots];
      let seedsGained = 0;
      let bloomCount = 0;

      newSlots = newSlots.map(plant => {
        if (!plant || plant.isDead || plant.hasBloomed) return plant;
        let updated = { ...plant, justBloomed: false };

        if (newTick % HEALTH_LOSS_EVERY === 0) {
          const loss = PLANTS[plant.type].healthLossRate;
          updated.health = Math.max(0, updated.health - loss);
          if (updated.health === 0) { updated.isDead = true; return updated; }
        }
        if (newTick % AUTO_GROWTH_EVERY === 0) {
          updated = applyGrowth(updated, 1);
          if (updated.justBloomed) {
            seedsGained += PLANTS[plant.type].bloomReward;
            bloomCount++;
          }
        }
        return updated;
      });

      return {
        ...state,
        tickCount: newTick,
        slots: newSlots,
        seeds: state.seeds + seedsGained,
        totalBlooms: state.totalBlooms + bloomCount,
      };
    }

    case "FOCUS_SLOT": {
      const same = state.focusedSlot === action.slotIndex;
      return { ...state, focusedSlot: same ? null : action.slotIndex };
    }

    case "REMOVE_PLANT": {
      const newSlots = [...state.slots];
      newSlots[action.slotIndex] = null;
      const focused = state.focusedSlot === action.slotIndex ? null : state.focusedSlot;
      return { ...state, slots: newSlots, focusedSlot: focused };
    }

    case "CLEAR_FLASH": {
      const newSlots = state.slots.map(p => p ? { ...p, flashEffect: false, justBloomed: false } : p);
      return { ...state, slots: newSlots, animatingCards: [] };
    }

    case "CLEAR_LAST_HAND": {
      return { ...state, lastPlayedHand: null };
    }

    default:
      return state;
  }
}

// ── Effect calculator ──────────────────────────────────────────────────────
function computeEffect(type: string, cards: CardDef[]) {
  const base = cards[0];
  const bh = base?.effects.health ?? 0;
  const bg = base?.effects.growth ?? 0;
  const bhp = base?.effects.happiness ?? 0;
  const suit = base?.suit as Suit;

  switch (type) {
    case "high-card":
      return { h: bh, g: bg, hp: bhp, stageAdvance: false };

    case "pair": {
      const totH = cards.reduce((s, c) => s + (c.effects.health ?? 0), 0);
      const totG = cards.reduce((s, c) => s + (c.effects.growth ?? 0), 0);
      const totHp = cards.reduce((s, c) => s + (c.effects.happiness ?? 0), 0);
      return { h: Math.round(totH * 1.5), g: Math.round(totG * 1.5), hp: Math.round(totHp * 1.5), stageAdvance: false };
    }

    case "two-pair": {
      const totH = cards.reduce((s, c) => s + (c.effects.health ?? 0), 0);
      const totG = cards.reduce((s, c) => s + (c.effects.growth ?? 0), 0);
      const totHp = cards.reduce((s, c) => s + (c.effects.happiness ?? 0), 0);
      return { h: Math.round(totH * 2), g: Math.round(totG * 2), hp: Math.round(totHp * 2), stageAdvance: false };
    }

    case "three-of-a-kind": {
      return { h: bh * 4, g: bg * 4, hp: bhp * 4, stageAdvance: false };
    }

    case "straight":
      return { h: 20, g: 25, hp: 20, stageAdvance: false };

    case "flush": {
      const flushEffects: Record<Suit, { h: number; g: number; hp: number }> = {
        water: { h: 70, g: 10, hp: 20 },
        light: { h: 10, g: 70, hp: 20 },
        care:  { h: 20, g: 10, hp: 70 },
        earth: { h: 40, g: 40, hp: 30 },
      };
      const e = flushEffects[suit] ?? { h: 30, g: 30, hp: 30 };
      return { ...e, stageAdvance: false };
    }

    case "full-house":
      return { h: 50, g: 50, hp: 50, stageAdvance: false };

    case "four-of-a-kind":
      return { h: 50, g: 60, hp: 50, stageAdvance: true };

    case "straight-flush":
      return { h: 40, g: 40, hp: 40, stageAdvance: true };

    default:
      return { h: 0, g: 0, hp: 0, stageAdvance: false };
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
type CardDef = import("./game-types").CardDef;
