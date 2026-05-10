import { GameState, GameAction, ActivePlant, PlantType } from "./game-types";
import { BASE_DECK, PLANTS } from "./game-data";

const MAX_STAT = 100;
const HAND_SIZE = 5;
const AUTO_DRAW_EVERY = 8;    // ticks between auto-draws
const HEALTH_LOSS_EVERY = 30; // ticks between health loss
const AUTO_GROWTH_EVERY = 5;  // ticks between auto-growth (+1)

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function drawOne(deck: typeof BASE_DECK, discard: typeof BASE_DECK) {
  let d = [...deck];
  let disc = [...discard];
  if (d.length === 0) {
    if (disc.length === 0) return { card: null, deck: d, discard: disc };
    d = shuffle(disc);
    disc = [];
  }
  const card = d.pop()!;
  return { card, deck: d, discard: disc };
}

function clamp(v: number, min = 0, max = MAX_STAT) {
  return Math.max(min, Math.min(max, v));
}

function applyGrowth(plant: ActivePlant, growthDelta: number): ActivePlant {
  if (plant.isDead || plant.hasBloomed) return plant;
  let growth = plant.growth + growthDelta;
  let stage = plant.stage;
  let hasBloomed = plant.hasBloomed;
  let justBloomed = false;

  if (growth >= MAX_STAT && stage < 5) {
    growth = growth - MAX_STAT;
    stage = (stage + 1) as ActivePlant["stage"];
  }
  if (stage === 5 && !hasBloomed) {
    hasBloomed = true;
    justBloomed = true;
    growth = MAX_STAT;
  }
  if (growth < 0) growth = 0;
  if (stage === 5) growth = clamp(growth);

  return { ...plant, growth, stage, hasBloomed, justBloomed };
}

const initialDeck = shuffle([...BASE_DECK]);
const initialHand = initialDeck.slice(0, HAND_SIZE);
const initialDeckRest = initialDeck.slice(HAND_SIZE);

export const initialGameState: GameState = {
  slots: [null, null, null],
  hand: initialHand,
  deck: initialDeckRest,
  discard: [],
  seeds: 3,
  totalBlooms: 0,
  tickCount: 0,
  selectedSlot: null,
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {

    case "PLANT_SEED": {
      const plant = PLANTS[action.plantType];
      if (!plant) return state;
      if (state.seeds < plant.seedCost) return state;
      if (state.slots[action.slotIndex] !== null) return state;

      const newPlant: ActivePlant = {
        instanceId: Math.random().toString(36).slice(2, 9),
        type: action.plantType,
        stage: 1,
        health: 60,
        growth: 0,
        happiness: 50,
        isDead: false,
        hasBloomed: false,
        justBloomed: false,
      };

      const newSlots = [...state.slots];
      newSlots[action.slotIndex] = newPlant;

      return {
        ...state,
        slots: newSlots,
        seeds: state.seeds - plant.seedCost,
        selectedSlot: null,
      };
    }

    case "PLAY_CARD": {
      const { slotIndex, cardIndex } = action;
      const plant = state.slots[slotIndex];
      if (!plant || plant.isDead || plant.hasBloomed) return state;
      if (cardIndex < 0 || cardIndex >= state.hand.length) return state;

      const card = state.hand[cardIndex];
      const newHand = state.hand.filter((_, i) => i !== cardIndex);
      const newDiscard = [...state.discard, card];

      const healthDelta = card.effects.health ?? 0;
      const happinessDelta = card.effects.happiness ?? 0;
      const growthDelta = card.effects.growth ?? 0;

      let updated: ActivePlant = {
        ...plant,
        health: clamp(plant.health + healthDelta),
        happiness: clamp(plant.happiness + happinessDelta),
      };
      updated = applyGrowth(updated, growthDelta);

      const newSlots = [...state.slots];
      newSlots[slotIndex] = updated;

      let seedsGained = 0;
      if (updated.justBloomed) {
        seedsGained = PLANTS[plant.type].bloomReward;
      }

      return {
        ...state,
        slots: newSlots,
        hand: newHand,
        discard: newDiscard,
        seeds: state.seeds + seedsGained,
        totalBlooms: state.totalBlooms + (updated.justBloomed ? 1 : 0),
      };
    }

    case "TICK": {
      const newTick = state.tickCount + 1;
      let { deck, discard, hand } = state;
      let newSlots = [...state.slots];
      let seedsGained = 0;
      let bloomCount = 0;

      // Auto-draw a card
      if (newTick % AUTO_DRAW_EVERY === 0 && hand.length < HAND_SIZE) {
        const result = drawOne(deck, discard);
        if (result.card) {
          hand = [...hand, result.card];
          deck = result.deck;
          discard = result.discard;
        }
      }

      // Auto-growth and health loss
      newSlots = newSlots.map(plant => {
        if (!plant || plant.isDead || plant.hasBloomed) return plant;

        let updated = { ...plant };

        // Health loss every HEALTH_LOSS_EVERY ticks
        if (newTick % HEALTH_LOSS_EVERY === 0) {
          const loss = PLANTS[plant.type].healthLossRate;
          updated.health = Math.max(0, updated.health - loss);
          if (updated.health === 0) {
            updated.isDead = true;
            return updated;
          }
        }

        // Auto-growth every AUTO_GROWTH_EVERY ticks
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
        hand,
        deck,
        discard,
        seeds: state.seeds + seedsGained,
        totalBlooms: state.totalBlooms + bloomCount,
      };
    }

    case "SELECT_SLOT": {
      return { ...state, selectedSlot: action.slotIndex };
    }

    case "REMOVE_PLANT": {
      const newSlots = [...state.slots];
      newSlots[action.slotIndex] = null;
      return { ...state, slots: newSlots, selectedSlot: null };
    }

    case "CLEAR_BLOOMED": {
      const newSlots = [...state.slots];
      const plant = newSlots[action.slotIndex];
      if (plant) {
        newSlots[action.slotIndex] = { ...plant, justBloomed: false };
      }
      return { ...state, slots: newSlots };
    }

    default:
      return state;
  }
}
