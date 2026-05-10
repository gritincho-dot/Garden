import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GameState, GameAction, PlantType } from "@/lib/game-types";
import { PlantCard } from "./PlantCard";
import { SeedPicker } from "./SeedPicker";
import { GameCard } from "./GameCard";
import { PokerHandDisplay } from "./PokerHandDisplay";
import { WeatherOverlay } from "./WeatherOverlay";
import { Sprout, Layers } from "lucide-react";
import { PLANTS, CARD_POOL } from "@/lib/game-data";

interface TabletopProps {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

export function Tabletop({ state, dispatch }: TabletopProps) {
  const [showSeedPicker, setShowSeedPicker] = useState(false);
  const [pendingSlot, setPendingSlot] = useState<number | null>(null);

  useEffect(() => {
    if (!state.slots.some(p => p?.flashEffect || p?.justBloomed)) return;
    const t = setTimeout(() => dispatch({ type: "CLEAR_FLASH" }), 800);
    return () => clearTimeout(t);
  }, [state.slots, dispatch]);

  useEffect(() => {
    if (!state.lastPlayedHand) return;
    const t = setTimeout(() => dispatch({ type: "CLEAR_LAST_HAND" }), 2800);
    return () => clearTimeout(t);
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

  const handlePlayHand = useCallback(() => dispatch({ type: "PLAY_HAND" }), [dispatch]);

  const total = state.hand.length;
  const mid = (total - 1) / 2;

  return (
    <div className="fixed inset-0 flex flex-col" data-testid="tabletop">

      {/* ── Header — aged dark wood ── */}
      <header
        className="flex items-center justify-between px-4 pt-3 pb-2 z-20 shrink-0"
        style={{
          background: "linear-gradient(to bottom, hsl(28 22% 9%), hsl(26 18% 8%))",
          boxShadow: "0 1px 0 rgba(255,255,255,0.04), 0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
        <div className="flex items-center gap-2">
          <Sprout className="w-4 h-4" style={{ color: "#4ade80" }} />
          <span
            className="font-bold text-base tracking-wide"
            style={{ fontFamily: "var(--app-font-display)", color: "#f5e6c8", letterSpacing: "0.08em" }}
          >
            BLOOMCRAFT
          </span>
        </div>
        <div className="flex items-center gap-4">
          <HeaderStat label="Seeds" value={state.seeds} pulse />
          <HeaderStat label="Blooms" value={state.totalBlooms} />
        </div>
      </header>

      {/* ── Field — botanical desk ── */}
      <main
        className="flex-1 relative overflow-hidden flex flex-col items-center justify-center"
        style={{
          background: "linear-gradient(180deg, hsl(150 22% 8%) 0%, hsl(148 20% 7%) 100%)",
          backgroundImage: `
            radial-gradient(ellipse at 50% 0%, hsl(140 30% 11%) 0%, transparent 55%),
            repeating-linear-gradient(0deg, transparent, transparent 5px, rgba(0,0,0,0.04) 5px, rgba(0,0,0,0.04) 6px),
            repeating-linear-gradient(90deg, transparent, transparent 5px, rgba(0,0,0,0.02) 5px, rgba(0,0,0,0.02) 6px)
          `,
        }}
      >
        {/* Weather particle overlay */}
        <WeatherOverlay weather={state.weather} weatherTicksLeft={state.weatherTicksLeft} />

        {/* Botanical corner decorations */}
        <div className="absolute top-2 left-3 text-lg" style={{ color: "rgba(255,255,255,0.04)", pointerEvents: "none" }}>❧</div>
        <div className="absolute top-2 right-3 text-lg" style={{ color: "rgba(255,255,255,0.04)", pointerEvents: "none" }}>❧</div>
        <div className="absolute bottom-2 left-3 text-sm" style={{ color: "rgba(255,255,255,0.03)", pointerEvents: "none" }}>✦</div>
        <div className="absolute bottom-2 right-3 text-sm" style={{ color: "rgba(255,255,255,0.03)", pointerEvents: "none" }}>✦</div>

        {/* Field zone label */}
        <div
          className="absolute top-2 left-1/2 -translate-x-1/2 text-[8px] font-medium uppercase tracking-[0.2em] z-10"
          style={{ fontFamily: "var(--app-font-display)", color: "rgba(255,255,255,0.12)" }}
        >
          Field
        </div>

        {/* Faint field zone outline */}
        <div
          className="absolute rounded-2xl pointer-events-none z-0"
          style={{
            width: 360, height: 220,
            border: "1px solid rgba(255,255,255,0.04)",
            background: "rgba(255,255,255,0.01)",
            left: "50%", top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* ── Last played hand toast ── */}
        <AnimatePresence>
          {state.lastPlayedHand && (
            <motion.div
              key="last-hand"
              className="absolute top-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
              initial={{ opacity: 0, y: -16, scale: 0.82 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
            >
              <div
                className="px-5 py-2.5 rounded-2xl text-center"
                style={{
                  background: `linear-gradient(135deg, ${state.lastPlayedHand.color}dd, ${state.lastPlayedHand.color}77)`,
                  boxShadow: `0 0 40px ${state.lastPlayedHand.color}77, 0 8px 24px rgba(0,0,0,0.5)`,
                  border: `1px solid ${state.lastPlayedHand.color}88`,
                  backdropFilter: "blur(8px)",
                }}
              >
                <div className="text-white font-bold text-sm" style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.05em" }}>
                  {state.lastPlayedHand.label}
                </div>
                <div className="text-white/65 text-[10px] mt-0.5">{state.lastPlayedHand.tagline}</div>
                {state.lastPlayedHand.weatherTrigger && (
                  <div className="text-white/50 text-[9px] mt-0.5 italic">Weather changed!</div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Bloom toasts ── */}
        <div className="absolute top-20 inset-x-0 flex flex-col items-center gap-1 z-30 pointer-events-none">
          <AnimatePresence>
            {state.slots.map((plant, idx) =>
              plant?.justBloomed ? (
                <motion.div
                  key={`bloom-${idx}`}
                  initial={{ opacity: 0, scale: 0.7, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: -8 }}
                  transition={{ type: "spring", stiffness: 500, damping: 28 }}
                  className="px-4 py-1.5 rounded-full text-[10px] font-bold"
                  style={{
                    background: "rgba(120,70,0,0.85)",
                    color: "#fde68a",
                    border: "1px solid rgba(251,191,36,0.4)",
                    boxShadow: "0 0 16px rgba(251,191,36,0.3)",
                    fontFamily: "var(--app-font-display)",
                  }}
                >
                  ✦ {plant.type} bloomed! +{PLANTS[plant.type].bloomReward} seeds
                </motion.div>
              ) : null
            )}
          </AnimatePresence>
        </div>

        {/* ── Plant card field row ── */}
        <div
          className="relative z-10 flex items-end justify-center gap-2.5 px-3 w-full"
          data-testid="slot-row"
          style={{ maxWidth: 380 }}
        >
          {state.slots.map((plant, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, type: "spring", stiffness: 400, damping: 28 }}
            >
              <PlantCard
                plant={plant}
                slotIndex={idx}
                isFocused={state.focusedSlot === idx}
                weather={state.weather}
                onTap={() => handleSlotTap(idx)}
                onRemove={plant && (plant.isDead || plant.hasBloomed)
                  ? () => dispatch({ type: "REMOVE_PLANT", slotIndex: idx })
                  : undefined
                }
              />
            </motion.div>
          ))}
        </div>

        {/* ── Hint when empty ── */}
        {state.slots.every(s => s === null) && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="absolute bottom-4 text-[10px] text-center"
            style={{ color: "rgba(255,255,255,0.2)", fontFamily: "var(--app-font-display)", letterSpacing: "0.12em" }}
          >
            TAP A CARD TO PLANT YOUR FIRST SEED
          </motion.p>
        )}
      </main>

      {/* ── Card area — dark wood tray ── */}
      <footer
        className="shrink-0 z-20"
        style={{
          background: "linear-gradient(to bottom, hsl(28 22% 9%), hsl(26 18% 7%))",
          boxShadow: "0 -1px 0 rgba(255,255,255,0.04), 0 -10px 30px rgba(0,0,0,0.6)",
        }}
        data-testid="card-tray"
      >
        {/* Poker hand label + play button */}
        <PokerHandDisplay
          hand={state.detectedHand}
          selectedCount={state.selectedIndices.length}
          onPlay={handlePlayHand}
        />

        {/* ── Fanned card hand ── */}
        <div className="relative" style={{ height: 132, overflow: "visible" }}>
          {/* Deck pile — left */}
          <DeckPile count={CARD_POOL.length} />
          {/* Discard pile — right */}
          <DiscardPile count={state.animatingCards.length} />

          {/* Fan of cards — flex with negative margins + bottom pivot rotation */}
          <div
            className="absolute inset-0 flex items-end justify-center"
            style={{ paddingBottom: 10, paddingLeft: 52, paddingRight: 52 }}
          >
            <div className="flex items-end justify-center" style={{ gap: 0 }}>
              {state.hand.map((card, idx) => {
                const isSelected = state.selectedIndices.includes(idx);
                const dx = idx - mid;
                const angle = dx * 4.0;
                const yArc = dx * dx * 1.4;

                return (
                  <motion.div
                    key={`card-slot-${idx}`}
                    className="shrink-0"
                    style={{
                      marginLeft: idx === 0 ? 0 : -36,
                      transformOrigin: "bottom center",
                      zIndex: isSelected ? 50 : (idx <= mid ? idx + 1 : total - idx),
                    }}
                    initial={{ y: 70, opacity: 0, rotate: angle }}
                    animate={{
                      rotate: angle,
                      y: isSelected ? -(yArc + 24) : yArc,
                      opacity: 1,
                    }}
                    exit={{ y: -50, opacity: 0, rotate: angle + (isSelected ? 18 : 0) }}
                    transition={{ type: "spring", stiffness: 420, damping: 28, delay: idx * 0.025 }}
                  >
                    <GameCard
                      card={card}
                      selected={isSelected}
                      onToggle={() => dispatch({ type: "TOGGLE_CARD", index: idx })}
                      fanAngle={angle}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Selection & target info ── */}
        <div className="px-4 pb-2.5 flex items-center justify-between">
          <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.22)" }}>
            {state.selectedIndices.length > 0
              ? `${state.selectedIndices.length} / 5 selected`
              : "Tap cards to select · max 5"}
          </span>
          {state.selectedIndices.length > 0 && !state.detectedHand?.targetAll && (
            <span className="text-[9px]" style={{ color: "#86efac", opacity: 0.7 }}>
              {state.focusedSlot !== null
                ? `→ ${state.slots[state.focusedSlot]?.type ?? "slot"}`
                : "Tap a plant to target"}
            </span>
          )}
          {state.detectedHand?.targetAll && (
            <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.3)" }}>
              → All plants
            </span>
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
    </div>
  );
}

/* ── Header stat ── */
function HeaderStat({ label, value, pulse }: { label: string; value: number; pulse?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[9px] font-medium uppercase tracking-[0.12em]" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--app-font-display)" }}>
        {label}
      </span>
      <motion.span
        key={value}
        initial={pulse ? { scale: 1.5, color: "#fde68a" } : undefined}
        animate={{ scale: 1, color: "#f5e6c8" }}
        transition={{ type: "spring", stiffness: 500, damping: 20 }}
        className="text-sm font-bold tabular-nums"
        style={{ fontFamily: "var(--app-font-display)" }}
      >
        {value}
      </motion.span>
    </div>
  );
}

/* ── Deck pile visual ── */
function DeckPile({ count }: { count: number }) {
  return (
    <div className="absolute left-3 bottom-10 flex flex-col items-center gap-0.5 z-10">
      {/* Stack of 3 cards */}
      {[2, 1, 0].map(offset => (
        <div
          key={offset}
          className="absolute rounded-lg deck-card-back"
          style={{
            width: 36, height: 50,
            bottom: offset * 1.5,
            left: offset * -1,
            transform: `rotate(${-5 + offset * 2}deg)`,
            zIndex: offset,
          }}
        >
          {/* Card back pattern */}
          <div className="absolute inset-1 rounded opacity-30"
            style={{ background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 1px, transparent 0, transparent 50%)", backgroundSize: "8px 8px" }}
          />
        </div>
      ))}
      <div className="relative z-10 flex items-center gap-1 mt-14">
        <Layers className="w-2.5 h-2.5" style={{ color: "rgba(255,255,255,0.25)" }} />
        <span className="text-[8px] font-medium" style={{ color: "rgba(255,255,255,0.25)" }}>∞</span>
      </div>
    </div>
  );
}

/* ── Discard pile visual ── */
function DiscardPile({ count }: { count: number }) {
  return (
    <div className="absolute right-3 bottom-10 flex flex-col items-center gap-0.5 z-10">
      <div
        className="rounded-lg"
        style={{
          width: 36, height: 50,
          background: "rgba(255,255,255,0.04)",
          border: "1px dashed rgba(255,255,255,0.1)",
        }}
      />
      <span className="text-[8px] font-medium" style={{ color: "rgba(255,255,255,0.2)" }}>
        {count > 0 ? `${count}` : "—"}
      </span>
    </div>
  );
}
