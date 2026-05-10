import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GameState, GameAction, PlantType } from "@/lib/game-types";
import { PlantSlot } from "./PlantSlot";
import { SeedPicker } from "./SeedPicker";
import { GameCard } from "./GameCard";
import { PokerHandDisplay } from "./PokerHandDisplay";
import { Sprout } from "lucide-react";
import { PLANTS } from "@/lib/game-data";

interface TabletopProps {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

export function Tabletop({ state, dispatch }: TabletopProps) {
  const [showSeedPicker, setShowSeedPicker] = useState(false);
  const [pendingSlot, setPendingSlot] = useState<number | null>(null);

  // Clear flash effects after animation
  useEffect(() => {
    if (state.slots.some(p => p?.flashEffect || p?.justBloomed)) {
      const t = setTimeout(() => dispatch({ type: "CLEAR_FLASH" }), 800);
      return () => clearTimeout(t);
    }
  }, [state.slots, dispatch]);

  // Clear last played hand display
  useEffect(() => {
    if (state.lastPlayedHand) {
      const t = setTimeout(() => dispatch({ type: "CLEAR_LAST_HAND" }), 2500);
      return () => clearTimeout(t);
    }
  }, [state.lastPlayedHand, dispatch]);

  const handleSlotTap = useCallback((slotIndex: number) => {
    const plant = state.slots[slotIndex];
    if (plant === null) {
      setPendingSlot(slotIndex);
      setShowSeedPicker(true);
    } else if (!plant.isDead && !plant.hasBloomed) {
      dispatch({ type: "FOCUS_SLOT", slotIndex });
    }
  }, [state.slots, dispatch]);

  const handlePickSeed = useCallback((type: PlantType) => {
    if (pendingSlot === null) return;
    dispatch({ type: "PLANT_SEED", slotIndex: pendingSlot, plantType: type });
    setShowSeedPicker(false);
    setPendingSlot(null);
  }, [pendingSlot, dispatch]);

  const handlePlayHand = useCallback(() => {
    dispatch({ type: "PLAY_HAND" });
  }, [dispatch]);

  // Focused plant info
  const focusedPlant = state.focusedSlot !== null ? state.slots[state.focusedSlot] : null;

  return (
    <div className="fixed inset-0 flex flex-col" data-testid="tabletop">

      {/* ── Header ── */}
      <header
        className="flex items-center justify-between px-4 pt-3 pb-2 z-10 shrink-0"
        style={{ background: "hsl(30 20% 9%)" }}
      >
        <div className="flex items-center gap-2">
          <Sprout className="w-5 h-5 text-green-500" />
          <span className="font-serif font-bold text-white/90 text-lg tracking-tight">Bloomcraft</span>
        </div>
        <div className="flex items-center gap-4">
          <Stat label="Seeds" value={state.seeds} highlight />
          <Stat label="Blooms" value={state.totalBlooms} />
        </div>
      </header>

      {/* ── Green felt table ── */}
      <main className="flex-1 felt-surface flex flex-col items-center justify-center relative overflow-hidden">

        {/* Last played hand big toast */}
        <AnimatePresence>
          {state.lastPlayedHand && (
            <motion.div
              key="last-hand"
              className="absolute top-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
              initial={{ opacity: 0, y: -20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.85 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              <div
                className="px-5 py-2.5 rounded-2xl text-center shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${state.lastPlayedHand.color}dd, ${state.lastPlayedHand.color}88)`,
                  boxShadow: `0 0 30px ${state.lastPlayedHand.color}77`,
                  border: `1px solid ${state.lastPlayedHand.color}88`,
                }}
              >
                <div className="text-white font-bold text-base">{state.lastPlayedHand.label}</div>
                <div className="text-white/70 text-xs">{state.lastPlayedHand.tagline}</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bloom toasts */}
        <div className="absolute top-14 inset-x-0 flex flex-col items-center gap-1 z-20 pointer-events-none">
          <AnimatePresence>
            {state.slots.map((plant, idx) =>
              plant?.justBloomed ? (
                <motion.div
                  key={`bloom-${idx}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  className="px-4 py-1.5 rounded-full text-xs font-bold text-yellow-100"
                  style={{ background: "rgba(150,90,0,0.85)" }}
                >
                  {plant.type} bloomed! +{PLANTS[plant.type].bloomReward} seeds
                </motion.div>
              ) : null
            )}
          </AnimatePresence>
        </div>

        {/* Plant slots row */}
        <div className="flex items-end justify-center gap-3 px-4 w-full max-w-sm" data-testid="slot-row">
          {state.slots.map((plant, idx) => (
            <PlantSlot
              key={idx}
              plant={plant}
              slotIndex={idx}
              isFocused={state.focusedSlot === idx}
              onTap={() => handleSlotTap(idx)}
              onRemove={plant && (plant.isDead || plant.hasBloomed)
                ? () => dispatch({ type: "REMOVE_PLANT", slotIndex: idx })
                : undefined
              }
            />
          ))}
        </div>

        {/* Focused plant mini-stats */}
        <AnimatePresence>
          {focusedPlant && !focusedPlant.isDead && !focusedPlant.hasBloomed && (
            <motion.div
              key={`stats-${state.focusedSlot}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              className="mt-3 flex items-center gap-3 px-4 py-2 rounded-xl"
              style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <MiniStat label="HP" value={focusedPlant.health} color="#f87171" />
              <div className="w-px h-4 bg-white/10" />
              <MiniStat label="Growth" value={focusedPlant.growth} color="#4ade80" />
              <div className="w-px h-4 bg-white/10" />
              <MiniStat label="Joy" value={focusedPlant.happiness} color="#fbbf24" />
              <div className="w-px h-4 bg-white/10" />
              <span className="text-[10px] text-white/30">Stage {focusedPlant.stage}/5</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* First-time hint */}
        {state.slots.every(s => s === null) && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-6 text-xs text-white/25 text-center"
          >
            Tap a slot to plant your first seed
          </motion.p>
        )}
      </main>

      {/* ── Card area ── */}
      <footer className="card-tray shrink-0 z-10" data-testid="card-tray">

        {/* Poker hand detector + play button */}
        <PokerHandDisplay
          hand={state.detectedHand}
          selectedCount={state.selectedIndices.length}
          onPlay={handlePlayHand}
        />

        {/* Card hand — scrollable row */}
        <div
          className="flex gap-2 px-4 pb-4 overflow-x-auto hide-scrollbar"
          data-testid="card-hand"
        >
          {state.hand.map((card, idx) => {
            const isSelected = state.selectedIndices.includes(idx);
            return (
              <motion.div
                key={`${card.id}-slot-${idx}`}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.7 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.5, rotate: isSelected ? 20 : 0 }}
                transition={{ type: "spring", stiffness: 450, damping: 28, delay: idx * 0.03 }}
                className="shrink-0"
              >
                <GameCard
                  card={card}
                  selected={isSelected}
                  onToggle={() => dispatch({ type: "TOGGLE_CARD", index: idx })}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Selection hint */}
        <div className="px-4 pb-3 flex items-center justify-between">
          <span className="text-[10px] text-white/20">
            {state.selectedIndices.length > 0
              ? `${state.selectedIndices.length}/5 selected`
              : "Tap cards to select • max 5"}
          </span>
          {state.selectedIndices.length > 0 && !state.detectedHand?.targetAll && (
            <span className="text-[10px] text-green-400/60">
              {state.focusedSlot !== null
                ? `→ ${state.slots[state.focusedSlot]?.type}`
                : "Tap a plant to target it"}
            </span>
          )}
          {state.detectedHand?.targetAll && (
            <span className="text-[10px] text-white/30">→ all plants</span>
          )}
        </div>
      </footer>

      {/* ── Seed picker ── */}
      <SeedPicker
        open={showSeedPicker}
        seeds={state.seeds}
        onPick={handlePickSeed}
        onClose={() => { setShowSeedPicker(false); setPendingSlot(null); }}
      />
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[11px] text-white/40 uppercase tracking-wide">{label}</span>
      <motion.span
        key={value}
        initial={highlight ? { scale: 1.5, color: "#fde68a" } : undefined}
        animate={{ scale: 1, color: "#ffffff" }}
        className="text-base font-bold text-white tabular-nums"
      >
        {value}
      </motion.span>
    </div>
  );
}

function MiniStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-[9px] text-white/35 uppercase">{label}</span>
      <span className="text-xs font-bold tabular-nums" style={{ color }}>{Math.round(value)}</span>
    </div>
  );
}
