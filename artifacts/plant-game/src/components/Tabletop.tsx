import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GameState, GameAction, PlantType } from "@/lib/game-types";
import { PlantSlot } from "./PlantSlot";
import { TendPanel } from "./TendPanel";
import { SeedPicker } from "./SeedPicker";
import { GameCard } from "./GameCard";
import { Sprout } from "lucide-react";

interface TabletopProps {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

export function Tabletop({ state, dispatch }: TabletopProps) {
  const [showSeedPicker, setShowSeedPicker] = useState(false);
  const [pendingSlot, setPendingSlot] = useState<number | null>(null);

  // Clear bloom flag shortly after it fires
  useEffect(() => {
    state.slots.forEach((plant, idx) => {
      if (plant?.justBloomed) {
        const t = setTimeout(() => dispatch({ type: "CLEAR_BLOOMED", slotIndex: idx }), 3000);
        return () => clearTimeout(t);
      }
    });
  }, [state.slots, dispatch]);

  function handleSlotTap(slotIndex: number) {
    const plant = state.slots[slotIndex];
    if (plant === null) {
      // Open seed picker
      setPendingSlot(slotIndex);
      setShowSeedPicker(true);
    } else {
      // Open tend panel
      dispatch({ type: "SELECT_SLOT", slotIndex });
    }
  }

  function handlePickSeed(type: PlantType) {
    if (pendingSlot === null) return;
    dispatch({ type: "PLANT_SEED", slotIndex: pendingSlot, plantType: type });
    setShowSeedPicker(false);
    setPendingSlot(null);
  }

  function handleCloseTend() {
    dispatch({ type: "SELECT_SLOT", slotIndex: null });
  }

  const selectedPlant = state.selectedSlot !== null ? state.slots[state.selectedSlot] : null;

  // Cards remaining in deck + discard (total not in hand)
  const cardsLeft = state.deck.length + state.discard.length;
  const nextDraw = 8 - (state.tickCount % 8);

  return (
    <div className="fixed inset-0 flex flex-col" data-testid="tabletop">

      {/* ── Top bar ── */}
      <header className="flex items-center justify-between px-4 pt-safe pt-3 pb-2 z-10"
        style={{ background: "hsl(30 20% 9%)" }}>
        <div className="flex items-center gap-2">
          <Sprout className="w-5 h-5 text-green-500" />
          <span className="font-serif font-bold text-white/90 text-lg tracking-tight">Bloomcraft</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-white/40 uppercase tracking-wide">Seeds</span>
            <motion.span
              key={state.seeds}
              initial={{ scale: 1.4, color: "#fde68a" }}
              animate={{ scale: 1, color: "#ffffff" }}
              className="text-base font-bold text-white tabular-nums"
            >
              {state.seeds}
            </motion.span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-white/40 uppercase tracking-wide">Blooms</span>
            <span className="text-base font-bold text-white tabular-nums">{state.totalBlooms}</span>
          </div>
        </div>
      </header>

      {/* ── Felt tabletop ── */}
      <main className="flex-1 felt-surface flex flex-col items-center justify-center py-4 gap-2 relative">

        {/* Bloom notification toasts */}
        <div className="absolute top-3 inset-x-0 flex flex-col items-center gap-1.5 z-30 pointer-events-none">
          <AnimatePresence>
            {state.slots.map((plant, idx) =>
              plant?.justBloomed ? (
                <motion.div
                  key={`bloom-toast-${idx}`}
                  initial={{ opacity: 0, y: -16, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.9 }}
                  className="px-4 py-2 rounded-full text-sm font-bold text-yellow-100 shadow-lg"
                  style={{ background: "rgba(160,100,0,0.85)", backdropFilter: "blur(4px)" }}
                >
                  {plant.type} bloomed! +{3} seeds
                </motion.div>
              ) : null
            )}
          </AnimatePresence>
        </div>

        {/* Table label strip */}
        <div className="w-full px-4 mb-1">
          <div className="h-px bg-white/6 rounded" />
        </div>

        {/* Three plant slots */}
        <div className="flex items-end justify-center gap-4 px-4 w-full max-w-xs" data-testid="slot-row">
          {state.slots.map((plant, idx) => (
            <PlantSlot
              key={idx}
              plant={plant}
              slotIndex={idx}
              onTap={() => handleSlotTap(idx)}
            />
          ))}
        </div>

        {/* Table edge */}
        <div className="w-full px-4 mt-1">
          <div className="h-px bg-white/6 rounded" />
        </div>

        {/* Helper hint */}
        {state.slots.every(s => s === null) && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xs text-white/30 text-center mt-3"
          >
            Tap a slot to plant your first seed
          </motion.p>
        )}
      </main>

      {/* ── Card tray ── */}
      <footer className="card-tray z-10" data-testid="card-tray">
        {/* Tray header */}
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <span className="text-[11px] text-white/35 uppercase tracking-wide">Your Hand</span>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-white/25">
              {state.hand.length} cards · next draw in {nextDraw}s
            </span>
            <span className="text-[10px] text-white/20">{cardsLeft} in deck</span>
          </div>
        </div>

        {/* Cards */}
        <div className="flex gap-2.5 px-4 pb-safe pb-4 overflow-x-auto hide-scrollbar">
          <AnimatePresence mode="popLayout">
            {state.hand.map((card, idx) => (
              <motion.div
                key={`${card.id}-${idx}`}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 400, damping: 28, delay: idx * 0.04 }}
                className="flex-shrink-0"
              >
                <GameCard
                  card={card}
                  compact
                  onPlay={() => {
                    // If a slot is selected, play there; otherwise hint to tap a plant
                    if (state.selectedSlot !== null) {
                      dispatch({ type: "PLAY_CARD", slotIndex: state.selectedSlot, cardIndex: idx });
                    }
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {state.hand.length === 0 && (
            <div className="flex items-center justify-center w-full py-3">
              <span className="text-xs text-white/20">Waiting for cards…</span>
            </div>
          )}
        </div>
      </footer>

      {/* ── Seed picker modal ── */}
      <SeedPicker
        open={showSeedPicker}
        seeds={state.seeds}
        onPick={handlePickSeed}
        onClose={() => { setShowSeedPicker(false); setPendingSlot(null); }}
      />

      {/* ── Tend panel backdrop + sheet ── */}
      <AnimatePresence>
        {state.selectedSlot !== null && selectedPlant !== null && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseTend}
            />
            <TendPanel
              plant={selectedPlant}
              slotIndex={state.selectedSlot}
              hand={state.hand}
              dispatch={dispatch}
              onClose={handleCloseTend}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
