import { motion, AnimatePresence } from "framer-motion";
import { ActivePlant } from "@/lib/game-types";
import { PlantSvg } from "./PlantSvg";
import { Plus, Trash2 } from "lucide-react";

interface PlantSlotProps {
  plant: ActivePlant | null;
  slotIndex: number;
  isFocused: boolean;
  onTap: () => void;
  onRemove?: () => void;
}

export function PlantSlot({ plant, slotIndex, isFocused, onTap, onRemove }: PlantSlotProps) {
  const isEmpty = plant === null;

  return (
    <div className="flex flex-col items-center gap-1.5 relative" style={{ flex: 1, maxWidth: 110 }}>
      <motion.button
        data-testid={`plant-slot-${slotIndex}`}
        onClick={onTap}
        className={`
          relative flex flex-col items-center justify-end
          w-full rounded-2xl pot-spot overflow-hidden
          transition-shadow
          ${plant?.hasBloomed ? "bloom-glow" : ""}
        `}
        style={{
          aspectRatio: "3/4",
          boxShadow: isFocused
            ? "0 0 0 2.5px #86efac, 0 0 20px #22c55e66"
            : undefined,
        }}
        whileTap={{ scale: 0.93 }}
      >
        {isEmpty ? (
          <EmptySlot />
        ) : (
          <FilledSlot plant={plant} isFocused={isFocused} />
        )}
      </motion.button>

      {/* Remove button for dead/bloomed */}
      {plant && (plant.isDead || plant.hasBloomed) && onRemove && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={onRemove}
          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium active:scale-95 transition-transform"
          style={{ background: "rgba(200,60,60,0.25)", color: "#f87171", border: "1px solid rgba(200,60,60,0.3)" }}
          data-testid={`remove-plant-${slotIndex}`}
        >
          <Trash2 className="w-2.5 h-2.5" />
          Remove
        </motion.button>
      )}
    </div>
  );
}

function EmptySlot() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
      <div className="w-10 h-10 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
        <Plus className="w-5 h-5 text-white/30" />
      </div>
      <span className="text-[9px] font-medium text-white/22 tracking-widest uppercase">Plant</span>
    </div>
  );
}

function FilledSlot({ plant, isFocused }: { plant: ActivePlant; isFocused: boolean }) {
  const healthPct = plant.health;
  const healthColor =
    healthPct > 60 ? "#4dbb4d" :
    healthPct > 30 ? "#e8a020" : "#e84040";

  return (
    <>
      {/* Health bar */}
      <div className="absolute top-0 inset-x-0 h-1 bg-black/30 z-10">
        <motion.div
          className="h-full rounded-full"
          style={{ background: healthColor }}
          animate={{ width: `${healthPct}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 24 }}
        />
      </div>

      {/* Flash effect when card played */}
      <AnimatePresence>
        {plant.flashEffect && (
          <motion.div
            key="flash"
            className="absolute inset-0 rounded-2xl z-20 pointer-events-none"
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)" }}
          />
        )}
      </AnimatePresence>

      {/* Bloom burst */}
      <AnimatePresence>
        {plant.justBloomed && (
          <motion.div
            key="bloom-burst"
            className="absolute inset-0 z-20 pointer-events-none"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: i % 2 === 0 ? "#fde68a" : "#f59e0b",
                  left: "50%", top: "40%",
                }}
                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                animate={{
                  x: Math.cos((i / 8) * Math.PI * 2) * 40,
                  y: Math.sin((i / 8) * Math.PI * 2) * 40,
                  scale: 0, opacity: 0,
                }}
                transition={{ duration: 0.8, delay: i * 0.05 }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Plant illustration */}
      <div className="absolute inset-0 flex items-end justify-center pb-4">
        <PlantSvg
          type={plant.type}
          stage={plant.stage}
          isDead={plant.isDead}
          hasBloomed={plant.hasBloomed}
          size={86}
        />
      </div>

      {/* Focus ring label */}
      {isFocused && !plant.isDead && !plant.hasBloomed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest z-10"
          style={{ background: "#22c55e33", color: "#86efac", border: "1px solid #22c55e55" }}
        >
          Target
        </motion.div>
      )}

      {/* Stage label */}
      <div
        className="relative z-10 px-2 py-0.5 mb-2 rounded-full text-[9px] font-bold uppercase tracking-wider"
        style={{
          background: plant.isDead ? "rgba(200,60,60,0.55)" :
                      plant.hasBloomed ? "rgba(220,180,30,0.55)" :
                      "rgba(0,0,0,0.38)",
          color: plant.isDead ? "#f99" :
                 plant.hasBloomed ? "#fde68a" :
                 "rgba(255,255,255,0.65)"
        }}
      >
        {plant.isDead ? "Dead" : plant.hasBloomed ? "Bloomed!" : `Stage ${plant.stage}`}
      </div>

      {/* Growth bar at bottom */}
      {!plant.isDead && !plant.hasBloomed && (
        <div className="absolute bottom-0 inset-x-0 h-0.5 bg-black/20">
          <motion.div
            className="h-full bg-green-400/70 rounded-full"
            animate={{ width: `${plant.growth}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
          />
        </div>
      )}
    </>
  );
}
