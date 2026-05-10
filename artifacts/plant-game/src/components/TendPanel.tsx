import { motion, AnimatePresence } from "framer-motion";
import { ActivePlant, GameState, GameAction } from "@/lib/game-types";
import { PLANTS } from "@/lib/game-data";
import { GameCard } from "./GameCard";
import { X, Trash2, Sprout } from "lucide-react";

interface TendPanelProps {
  plant: ActivePlant;
  slotIndex: number;
  hand: GameState["hand"];
  dispatch: React.Dispatch<GameAction>;
  onClose: () => void;
}

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-white/50">{label}</span>
        <span className="text-white/75 font-medium tabular-nums">{Math.round(value)}</span>
      </div>
      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 24 }}
        />
      </div>
    </div>
  );
}

const STAGE_NAMES = ["", "Seed", "Sprout", "Young", "Mature", "Blooming"];

export function TendPanel({ plant, slotIndex, hand, dispatch, onClose }: TendPanelProps) {
  const plantDef = PLANTS[plant.type];
  const canTend = !plant.isDead && !plant.hasBloomed;

  function handlePlayCard(cardIndex: number) {
    if (!canTend) return;
    dispatch({ type: "PLAY_CARD", slotIndex, cardIndex });
  }

  function handleRemove() {
    dispatch({ type: "REMOVE_PLANT", slotIndex });
  }

  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 z-50 rounded-t-3xl overflow-hidden"
      style={{ background: "hsl(140 26% 13%)", maxHeight: "72vh" }}
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 360, damping: 34 }}
    >
      {/* Handle */}
      <div className="flex justify-center pt-3 pb-1">
        <div className="w-10 h-1 rounded-full bg-white/20" />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-5 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-xl font-bold text-white/92">{plant.type}</h2>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              plant.isDead ? "bg-red-900/60 text-red-400" :
              plant.hasBloomed ? "bg-yellow-900/60 text-yellow-300" :
              "bg-white/10 text-white/50"
            }`}>
              {plant.isDead ? "Dead" : plant.hasBloomed ? "Bloomed" : STAGE_NAMES[plant.stage]}
            </span>
          </div>
          <p className="text-xs text-white/40 mt-0.5">
            -{plantDef.healthLossRate} HP every 30s
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(plant.isDead || plant.hasBloomed) && (
            <button
              data-testid="tend-remove"
              onClick={handleRemove}
              className="w-9 h-9 rounded-full bg-red-900/40 flex items-center justify-center active:bg-red-900/60"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </button>
          )}
          <button
            data-testid="tend-close"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20"
          >
            <X className="w-5 h-5 text-white/60" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 space-y-2.5 pb-4 border-b border-white/8">
        <StatBar label="Health"    value={plant.health}    color="hsl(0 65% 55%)" />
        <StatBar label="Growth"    value={plant.growth}    color="hsl(120 50% 45%)" />
        <StatBar label="Happiness" value={plant.happiness} color="hsl(45 85% 55%)" />
      </div>

      {/* Card hand */}
      <div className="px-5 pt-3 pb-6 overflow-y-auto hide-scrollbar" style={{ maxHeight: "44vh" }}>
        {canTend ? (
          <>
            <p className="text-xs text-white/40 mb-3 flex items-center gap-1.5">
              <Sprout className="w-3.5 h-3.5" />
              Tap a card to use it
            </p>
            {hand.length === 0 ? (
              <div className="text-center py-6 text-white/30 text-sm">
                No cards in hand — wait a moment for auto-draw
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {hand.map((card, idx) => (
                  <GameCard
                    key={`${card.id}-${idx}`}
                    card={card}
                    onPlay={() => handlePlayCard(idx)}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-8 text-white/30 text-sm">
            {plant.isDead ? "This plant has wilted." : "This plant has bloomed! Remove it to free the slot."}
          </div>
        )}
      </div>
    </motion.div>
  );
}
