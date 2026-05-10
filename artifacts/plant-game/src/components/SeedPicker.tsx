import { motion, AnimatePresence } from "framer-motion";
import { PlantType } from "@/lib/game-types";
import { PLANTS } from "@/lib/game-data";
import { X } from "lucide-react";

interface SeedPickerProps {
  open: boolean;
  seeds: number;
  onPick: (type: PlantType) => void;
  onClose: () => void;
}

const DIFFICULTY_COLOR: Record<string, string> = {
  "Very Easy": "text-emerald-400",
  Easy:        "text-green-400",
  Medium:      "text-yellow-400",
  Hard:        "text-red-400",
};

const PLANT_EMOJI: Record<string, string> = {
  Succulent: "🌵",
  Cactus:    "🌵",
  Monstera:  "🌿",
  Rose:      "🌹",
  Sunflower: "🌻",
  Orchid:    "🌸",
};

export function SeedPicker({ open, seeds, onPick, onClose }: SeedPickerProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl overflow-hidden"
            style={{ background: "hsl(140 28% 13%)", maxHeight: "75vh" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            <div className="px-5 pb-3 flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold text-white/90">Plant a seed</h2>
              <div className="flex items-center gap-3">
                <span className="text-sm text-white/50">{seeds} seeds available</span>
                <button
                  data-testid="seed-picker-close"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20"
                >
                  <X className="w-4 h-4 text-white/60" />
                </button>
              </div>
            </div>

            <div className="px-4 pb-8 overflow-y-auto hide-scrollbar" style={{ maxHeight: "55vh" }}>
              <div className="grid grid-cols-2 gap-3">
                {Object.values(PLANTS).map((plant) => {
                  const canAfford = seeds >= plant.seedCost;
                  return (
                    <button
                      key={plant.id}
                      data-testid={`pick-plant-${plant.id}`}
                      onClick={() => canAfford && onPick(plant.id)}
                      disabled={!canAfford}
                      className={`
                        flex flex-col items-start p-3.5 rounded-2xl border text-left
                        transition-all active:scale-95
                        ${canAfford
                          ? "border-white/15 bg-white/5 active:bg-white/10"
                          : "border-white/5 bg-white/[0.02] opacity-40 cursor-not-allowed"
                        }
                      `}
                    >
                      <div className="text-3xl mb-2">{PLANT_EMOJI[plant.id]}</div>
                      <div className="font-bold text-white/90 text-sm">{plant.name}</div>
                      <div className={`text-xs font-medium mt-0.5 ${DIFFICULTY_COLOR[plant.difficulty]}`}>
                        {plant.difficulty}
                      </div>
                      <p className="text-[11px] text-white/45 mt-1 leading-snug">{plant.description}</p>
                      <div className="mt-2 flex items-center justify-between w-full">
                        <span className="text-[11px] text-white/40">-{plant.healthLossRate} HP/30s</span>
                        <span className={`text-xs font-bold ${canAfford ? "text-yellow-400" : "text-white/30"}`}>
                          {plant.seedCost === 0 ? "Free" : `${plant.seedCost} seeds`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
