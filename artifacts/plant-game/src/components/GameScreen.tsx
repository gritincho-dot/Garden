import { GameState, GameAction } from "@/lib/game-types";
import { motion, AnimatePresence } from "framer-motion";
import { PlantSlot } from "./PlantSlot";
import { Card } from "./Card";
import { Droplet, Sun, Sprout, Wind } from "lucide-react";

export function GameScreen({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  
  const handlePlayCard = (plantId: string) => {
    if (state.selectedCardIndex !== null) {
      dispatch({ type: "PLAY_CARD", plantId });
    }
  };

  return (
    <div className="h-screen w-full flex flex-col relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-orange-50/20 dark:from-blue-950/20 dark:to-orange-950/10">
      
      {/* Top Bar */}
      <header className="h-16 px-6 flex items-center justify-between bg-card/80 backdrop-blur-sm border-b border-card-border z-10">
        <div className="flex items-center gap-2">
          <Sprout className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-serif font-bold text-foreground">Bloomcraft</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-muted-foreground">Day</span>
            <span className="text-lg text-foreground">{state.day}</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <Sun className="w-4 h-4 text-yellow-500" />
            <span className="text-lg text-foreground">{state.seeds}</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            Cards: {state.deck.length} / {state.discard.length}
          </div>
        </div>
      </header>

      {/* Main Garden Area */}
      <main className="flex-1 relative z-0 flex items-end justify-center pb-8">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-primary/10 to-transparent" />
        </div>

        <div className="flex gap-8 px-8 items-end w-full max-w-6xl justify-center h-full pt-8 relative z-10">
          {state.plants.map(plant => (
            <PlantSlot 
              key={plant.id} 
              plant={plant} 
              isSelected={state.selectedCardIndex !== null}
              onSelect={() => handlePlayCard(plant.id)}
            />
          ))}
          
          {/* Empty Slots */}
          {Array.from({ length: state.maxPlants - state.plants.length }).map((_, i) => (
            <div key={`empty-${i}`} className="w-64 h-96 rounded-xl border-2 border-dashed border-card-border flex items-center justify-center bg-card/20">
              <span className="text-muted-foreground text-sm font-medium">Empty Slot</span>
            </div>
          ))}
        </div>
      </main>

      {/* Bottom Hand Area */}
      <footer className="h-64 flex flex-col items-center justify-end pb-8 relative z-20">
        <div className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-background to-transparent pointer-events-none" />
        
        <div className="flex gap-[-20px] relative z-10 justify-center w-full items-end h-full group/hand">
          <AnimatePresence>
            {state.hand.map((card, idx) => (
              <motion.div
                key={`${card.id}-${idx}`}
                layoutId={`card-${idx}`}
                initial={{ y: 100, opacity: 0, rotate: -10 }}
                animate={{ 
                  y: state.selectedCardIndex === idx ? -40 : 0, 
                  opacity: 1, 
                  rotate: (idx - (state.hand.length - 1) / 2) * 5,
                  scale: state.selectedCardIndex === idx ? 1.1 : 1,
                  zIndex: state.selectedCardIndex === idx ? 50 : idx
                }}
                exit={{ y: -100, opacity: 0, scale: 0.5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="cursor-pointer -mx-4 hover:z-40"
                onClick={() => dispatch({ type: "SELECT_CARD", index: idx })}
              >
                <Card card={card} isSelected={state.selectedCardIndex === idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <button 
          onClick={() => dispatch({ type: "END_TURN" })}
          className="absolute right-8 bottom-8 px-6 py-3 bg-secondary text-secondary-foreground rounded-full font-bold shadow-lg hover:scale-105 transition-transform z-30 font-serif"
        >
          End Turn
        </button>
      </footer>
    </div>
  );
}
