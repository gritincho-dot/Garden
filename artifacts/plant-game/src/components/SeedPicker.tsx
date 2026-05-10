import { motion, AnimatePresence } from "framer-motion";
import { GameState, GameAction } from "@/lib/game-types";
import { PLANTS } from "@/lib/game-data";
import { PlantSvg } from "./PlantSvg";
import { X } from "lucide-react";

interface SeedPickerProps {
  open: boolean;
  state: GameState;
  onPick: (type: string) => void;
  onClose: () => void;
}

const DIFF_COLOR: Record<string, string> = {
  "Very Easy": "text-emerald-400",
  Easy:        "text-green-400",
  Medium:      "text-yellow-400",
  Hard:        "text-red-400",
};

const RARITY_COLOR: Record<string, string> = {
  common:    "#9ca3af",
  uncommon:  "#22c55e",
  rare:      "#60a5fa",
  legendary: "#fbbf24",
};

export function SeedPicker({ open, state, onPick, onClose }: SeedPickerProps) {
  // Only show plants that have seeds in inventory
  const availablePlants = Object.values(PLANTS).filter(p => (state.seedInventory[p.id] ?? 0) > 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 z-40"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl overflow-hidden flex flex-col"
            style={{ background: "hsl(140 28% 11%)", maxHeight: "75vh" }}
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            <div className="px-5 pb-3 flex items-center justify-between shrink-0">
              <h2 className="font-serif text-lg font-bold text-white/90">Plant a Seed</h2>
              <div className="flex items-center gap-3">
                <span className="text-sm text-white/50">✦ {state.gold} gold</span>
                <button onClick={onClose} data-testid="seed-picker-close"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20">
                  <X className="w-4 h-4 text-white/60" />
                </button>
              </div>
            </div>

            {availablePlants.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 pb-12">
                <span className="text-4xl">🌱</span>
                <div className="text-center">
                  <div className="text-white/60 font-medium mb-1">No seeds in inventory</div>
                  <div className="text-white/30 text-sm">Visit the Seed Shop to buy seeds</div>
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto hide-scrollbar px-4 pb-8">
                <div className="grid grid-cols-2 gap-3">
                  {availablePlants.map(plant => {
                    const qty = state.seedInventory[plant.id] ?? 0;
                    return (
                      <button
                        key={plant.id}
                        data-testid={`pick-plant-${plant.id}`}
                        onClick={() => onPick(plant.id)}
                        className="flex flex-col items-start p-3 rounded-2xl border text-left transition-all active:scale-95"
                        style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)" }}
                      >
                        <div className="w-full flex items-center justify-between mb-1.5">
                          <div className="rounded-lg overflow-hidden flex items-center justify-center"
                            style={{ width: 44, height: 52, background: "rgba(0,0,0,0.3)" }}>
                            <PlantSvg type={plant.id} stage={2} size={28} />
                          </div>
                          <div className="px-2 py-0.5 rounded-full text-[9px] font-bold"
                            style={{ background: "rgba(134,239,172,0.15)", color: "#86efac", border: "1px solid rgba(134,239,172,0.25)" }}>
                            ×{qty}
                          </div>
                        </div>
                        <div className="font-bold text-white/90 text-sm leading-tight">{plant.name}</div>
                        <div className="text-[9px] italic text-white/30 mb-0.5">{plant.scientificName}</div>
                        <div className={`text-xs font-medium mt-0.5 ${DIFF_COLOR[plant.difficulty]}`}>{plant.difficulty}</div>
                        <p className="text-[10px] text-white/40 mt-1 leading-snug line-clamp-2">{plant.description}</p>
                        <div className="mt-1.5 flex items-center justify-between w-full">
                          <span className="text-[10px] text-white/30">-{plant.healthLossRate} HP/30s</span>
                          <span className="text-[10px] font-bold" style={{ color: "#fbbf24" }}>+{plant.bloomReward} on bloom</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
