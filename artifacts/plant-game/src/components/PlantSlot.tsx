import { motion } from "framer-motion";
import { ActivePlant } from "@/lib/game-types";
import { PlantSvg } from "./PlantSvg";
import { Plus } from "lucide-react";

interface PlantSlotProps {
  plant: ActivePlant | null;
  slotIndex: number;
  onTap: () => void;
}

export function PlantSlot({ plant, slotIndex, onTap }: PlantSlotProps) {
  const isEmpty = plant === null;

  return (
    <motion.button
      data-testid={`plant-slot-${slotIndex}`}
      onClick={onTap}
      className={`
        relative flex flex-col items-center justify-end
        w-full rounded-2xl pot-spot
        overflow-hidden
        active:scale-95 transition-transform
        ${plant?.hasBloomed ? "bloom-glow" : ""}
      `}
      style={{ aspectRatio: "3/4", maxWidth: 110 }}
      whileTap={{ scale: 0.93 }}
    >
      {isEmpty ? (
        <EmptySlot />
      ) : (
        <FilledSlot plant={plant} />
      )}
    </motion.button>
  );
}

function EmptySlot() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
      <div className="w-10 h-10 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
        <Plus className="w-5 h-5 text-white/30" />
      </div>
      <span className="text-[10px] font-medium text-white/25 tracking-wide uppercase">Plant</span>
    </div>
  );
}

function FilledSlot({ plant }: { plant: ActivePlant }) {
  const healthPct = plant.health;
  const healthColor =
    healthPct > 60 ? "#4dbb4d" :
    healthPct > 30 ? "#e8a020" : "#e84040";

  return (
    <>
      {/* Health bar at top */}
      <div className="absolute top-0 inset-x-0 h-1 bg-black/30">
        <motion.div
          className="h-full rounded-full"
          style={{ background: healthColor }}
          animate={{ width: `${healthPct}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 24 }}
        />
      </div>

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

      {/* Stage label */}
      <div className="relative z-10 px-2.5 py-0.5 mb-2 rounded-full text-[9px] font-bold uppercase tracking-wider"
        style={{
          background: plant.isDead ? "rgba(200,60,60,0.55)" :
                      plant.hasBloomed ? "rgba(220,180,30,0.55)" :
                      "rgba(0,0,0,0.35)",
          color: plant.isDead ? "#f99" :
                 plant.hasBloomed ? "#fde68a" :
                 "rgba(255,255,255,0.65)"
        }}
      >
        {plant.isDead ? "Dead" : plant.hasBloomed ? "Bloomed!" : `Stage ${plant.stage}`}
      </div>

      {/* Growth ring around pot area */}
      {!plant.isDead && !plant.hasBloomed && (
        <div className="absolute bottom-0 inset-x-0 h-1 bg-black/20">
          <motion.div
            className="h-full bg-green-500/60 rounded-full"
            animate={{ width: `${plant.growth}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
          />
        </div>
      )}
    </>
  );
}
