import { GameState, GameAction, ActivePlant, PlantType, CardDef } from "./game-types";
import { BASE_DECK, PLANTS } from "./game-data";

const MAX_STATS = 100;
const HAND_SIZE = 5;

function shuffle<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export const initialGameState: GameState = {
  day: 1,
  seeds: 0,
  deck: [],
  hand: [],
  discard: [],
  plants: [],
  maxPlants: 3,
  selectedCardIndex: null,
  gameStatus: "start",
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START_GAME": {
      const initialDeck = shuffle([...BASE_DECK]);
      const initialHand = initialDeck.splice(0, HAND_SIZE);
      
      const newPlant: ActivePlant = {
        id: Math.random().toString(36).substr(2, 9),
        type: action.plantType,
        stage: 1,
        health: 50,
        growth: 0,
        happiness: 50,
        isDead: false,
        hasBloomed: false,
      };

      return {
        ...initialGameState,
        gameStatus: "playing",
        deck: initialDeck,
        hand: initialHand,
        plants: [newPlant],
      };
    }

    case "DRAW_CARDS": {
      let currentDeck = [...state.deck];
      let currentDiscard = [...state.discard];
      let currentHand = [...state.hand];

      while (currentHand.length < HAND_SIZE) {
        if (currentDeck.length === 0) {
          if (currentDiscard.length === 0) break; // no cards left at all
          currentDeck = shuffle(currentDiscard);
          currentDiscard = [];
        }
        currentHand.push(currentDeck.pop()!);
      }

      return {
        ...state,
        deck: currentDeck,
        hand: currentHand,
        discard: currentDiscard,
      };
    }

    case "SELECT_CARD": {
      return { ...state, selectedCardIndex: action.index };
    }

    case "PLAY_CARD": {
      if (state.selectedCardIndex === null) return state;
      
      const card = state.hand[state.selectedCardIndex];
      const newHand = [...state.hand];
      newHand.splice(state.selectedCardIndex, 1);
      
      const newDiscard = [...state.discard, card];

      const newPlants = state.plants.map(plant => {
        if (plant.id !== action.plantId || plant.isDead || plant.hasBloomed) return plant;

        let newHealth = Math.min(MAX_STATS, plant.health + (card.effects.health || 0));
        let newHappiness = Math.min(MAX_STATS, plant.happiness + (card.effects.happiness || 0));
        let newGrowth = plant.growth + (card.effects.growth || 0);
        let newStage = plant.stage;

        if (newGrowth >= MAX_STATS && plant.stage < 5) {
          newGrowth = newGrowth - MAX_STATS;
          newStage = (plant.stage + 1) as 1 | 2 | 3 | 4 | 5;
        } else if (plant.stage === 5) {
          newGrowth = Math.min(MAX_STATS, newGrowth);
        }
        
        if (newGrowth < 0) newGrowth = 0;

        const hasBloomed = newStage === 5;
        
        return {
          ...plant,
          health: newHealth,
          happiness: newHappiness,
          growth: newGrowth,
          stage: newStage,
          hasBloomed
        };
      });

      // Award seeds if bloomed
      let seedsGained = 0;
      state.plants.forEach((p, i) => {
        if (!p.hasBloomed && newPlants[i].hasBloomed) {
          seedsGained += PLANTS[p.type].bloomReward;
        }
      });

      return {
        ...state,
        hand: newHand,
        discard: newDiscard,
        plants: newPlants,
        selectedCardIndex: null,
        seeds: state.seeds + seedsGained,
      };
    }

    case "END_TURN": {
      const newPlants = state.plants.map(plant => {
        if (plant.isDead || plant.hasBloomed) return plant;
        
        const loss = PLANTS[plant.type].healthLossPerDay;
        const newHealth = Math.max(0, plant.health - loss);
        
        return {
          ...plant,
          health: newHealth,
          isDead: newHealth === 0
        };
      });

      // Trigger DRAW_CARDS basically but returning the state modified
      let currentDeck = [...state.deck];
      let currentDiscard = [...state.discard];
      let currentHand = [...state.hand];

      // Discard remaining hand
      currentDiscard.push(...currentHand);
      currentHand = [];

      while (currentHand.length < HAND_SIZE) {
        if (currentDeck.length === 0) {
          if (currentDiscard.length === 0) break;
          currentDeck = shuffle(currentDiscard);
          currentDiscard = [];
        }
        const card = currentDeck.pop();
        if (card) currentHand.push(card);
      }

      return {
        ...state,
        day: state.day + 1,
        plants: newPlants,
        deck: currentDeck,
        hand: currentHand,
        discard: currentDiscard,
        selectedCardIndex: null,
      };
    }
    
    default:
      return state;
  }
}
