import { motion, AnimatePresence } from "framer-motion";
import { ActivePlant, PlantRarity, PlantVisualState, Weather } from "@/lib/game-types";
import { PlantSvg } from "./PlantSvg";
import { PLANTS } from "@/lib/game-data";
import { Plus, X } from "lucide-react";

interface PlantCardProps {
  plant: ActivePlant | null;
  slotIndex: number;
  isFocused: boolean;
  weather: Weather;
  onTap: () => void;
  onRemove?: () => void;
}

const RARITY_CONFIG: Record<PlantRarity, {
  color: string; label: string; artBg: string; cardBg: string; className: string;
}> = {
  common:    { color: "#9ca3af", label: "C",   artBg: "from-slate-900 to-slate-800",   cardBg: "from-slate-900/90 to-slate-950/90",   className: "rarity-common" },
  uncommon:  { color: "#22c55e", label: "U",   artBg: "from-emerald-950 to-slate-900", cardBg: "from-emerald-950/90 to-slate-950/90", className: "rarity-uncommon" },
  rare:      { color: "#60a5fa", label: "R",   artBg: "from-blue-950 to-slate-900",    cardBg: "from-blue-950/90 to-slate-950/90",    className: "rarity-rare" },
  legendary: { color: "#fbbf24", label: "★",   artBg: "from-amber-950 to-yellow-950", cardBg: "from-amber-950/90 to-slate-950/90",   className: "rarity-legendary legendary-shimmer" },
};

function getVisualState(plant: ActivePlant, weather: Weather): PlantVisualState {
  if (plant.health < 25 && !plant.isDead && !plant.hasBloomed) return "burned";
  if (weather === "rain" || weather === "storm") return "wet";
  if (weather === "frost") return "frozen";
  if (weather === "sunshine" || plant.hasBloomed) return "glowing";
  return "normal";
}

const VISUAL_CLASS: Record<PlantVisualState, string> = {
  normal:  "",
  wet:     "state-wet",
  frozen:  "state-frozen",
  burned:  "state-burned",
  glowing: "state-glowing",
};

const VISUAL_ART_TINT: Record<PlantVisualState, string> = {
  normal:  "transparent",
  wet:     "rgba(59,130,246,0.12)",
  frozen:  "rgba(186,230,253,0.15)",
  burned:  "rgba(239,68,68,0.12)",
  glowing: "rgba(251,191,36,0.10)",
};

export function PlantCard({ plant, slotIndex, isFocused, weather, onTap, onRemove }: PlantCardProps) {
  if (plant === null) return <EmptyPlantCard slotIndex={slotIndex} onTap={onTap} />;

  const def = PLANTS[plant.type];
  const rarity = RARITY_CONFIG[def.rarity];
  const visualState = getVisualState(plant, weather);
  const stageLabel = plant.isDead ? "✝ Wilted" : plant.hasBloomed ? "✦ Bloomed!" : def.stageNames[plant.stage - 1];

  const statusColor =
    plant.isDead      ? "#f87171" :
    plant.hasBloomed  ? "#fbbf24" :
    rarity.color;

  return (
    <div className="flex flex-col items-center gap-1 relative">
      <motion.button
        data-testid={`plant-slot-${slotIndex}`}
        onClick={onTap}
        className={`relative overflow-hidden rounded-xl transition-all ${rarity.className} ${VISUAL_CLASS[visualState]}`}
        style={{ width: 106, height: 188 }}
        whileTap={{ scale: 0.96 }}
        animate={{
          y: isFocused ? -6 : 0,
          scale: isFocused ? 1.03 : 1,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
      >
        {/* Card background */}
        <div className={`absolute inset-0 bg-gradient-to-b ${rarity.cardBg}`} />

        {/* Art section ── top 46% */}
        <div className="relative" style={{ height: 86 }}>
          {/* Art background */}
          <div className={`absolute inset-0 bg-gradient-to-b ${rarity.artBg}`} />
          {/* Weather art tint */}
          <div className="absolute inset-0" style={{ background: VISUAL_ART_TINT[visualState] }} />

          {/* Plant art */}
          <div className="absolute inset-0 flex items-end justify-center pb-1">
            <PlantSvg
              type={plant.type} stage={plant.stage}
              isDead={plant.isDead} hasBloomed={plant.hasBloomed}
              size={60}
            />
          </div>

          {/* Flash burst */}
          <AnimatePresence>
            {plant.flashEffect && (
              <motion.div
                key="flash"
                className="absolute inset-0 pointer-events-none z-20"
                initial={{ opacity: 0.9 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                style={{ background: "radial-gradient(circle, rgba(255,255,255,0.75) 0%, transparent 70%)" }}
              />
            )}
          </AnimatePresence>

          {/* Bloom burst particles */}
          <AnimatePresence>
            {plant.justBloomed && (
              <motion.div key="bloom" className="absolute inset-0 z-20 pointer-events-none">
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full"
                    style={{ background: i % 3 === 0 ? "#fbbf24" : i % 3 === 1 ? "#f59e0b" : "#fde68a", left: "50%", top: "40%" }}
                    initial={{ x: 0, y: 0, scale: 1.2, opacity: 1 }}
                    animate={{ x: Math.cos((i / 10) * Math.PI * 2) * 36, y: Math.sin((i / 10) * Math.PI * 2) * 36, scale: 0, opacity: 0 }}
                    transition={{ duration: 0.7, delay: i * 0.04 }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Focus target ring */}
          {isFocused && !plant.isDead && !plant.hasBloomed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 pointer-events-none"
              style={{ border: "1.5px solid rgba(134,239,172,0.7)", borderRadius: "inherit" }}
            />
          )}

          {/* Rarity indicator top-right */}
          <div
            className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold"
            style={{ background: `${rarity.color}28`, color: rarity.color, border: `1px solid ${rarity.color}55` }}
          >
            {rarity.label}
          </div>

          {/* Visual state icon top-left */}
          {visualState !== "normal" && (
            <div className="absolute top-1 left-1 text-[10px] leading-none">
              {visualState === "wet"     ? "💧" :
               visualState === "frozen"  ? "❄" :
               visualState === "burned"  ? "🔥" :
               visualState === "glowing" ? "✨" : ""}
            </div>
          )}
        </div>

        {/* Ornate divider */}
        <div className="relative flex items-center justify-center" style={{ height: 10 }}>
          <div className="absolute inset-x-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${rarity.color}66, ${rarity.color}88, ${rarity.color}66, transparent)`, top: "50%" }} />
          <div className="relative w-2 h-2 rotate-45" style={{ background: rarity.color, opacity: 0.7 }} />
        </div>

        {/* Card body ── bottom */}
        <div className="relative flex flex-col px-1.5 pt-0.5" style={{ height: 92 }}>
          {/* Plant name */}
          <div className="flex items-baseline justify-between mb-px">
            <span
              className="text-[9px] font-bold leading-tight tracking-wide uppercase truncate"
              style={{ fontFamily: "var(--app-font-display)", color: statusColor }}
            >
              {plant.type}
            </span>
          </div>

          {/* Stage name */}
          <div
            className="text-[7.5px] font-medium mb-1 truncate"
            style={{ color: `${statusColor}bb` }}
          >
            {stageLabel}
          </div>

          {/* Flavor text */}
          <div
            className="text-[6.5px] leading-tight mb-1.5 line-clamp-2"
            style={{ color: "rgba(255,255,255,0.35)", fontStyle: "italic" }}
          >
            {def.flavorText}
          </div>

          {/* Stat bars */}
          {!plant.isDead && !plant.hasBloomed ? (
            <div className="flex flex-col gap-0.5 mt-auto pb-1">
              <StatBar label="HP"  value={plant.health}    color="#f87171" />
              <StatBar label="GR"  value={plant.growth}    color="#4ade80" />
              <StatBar label="JY"  value={plant.happiness}  color="#fbbf24" />
            </div>
          ) : plant.hasBloomed ? (
            <div className="flex-1 flex items-center justify-center">
              <span className="text-[8px] font-bold" style={{ color: "#fbbf24", textShadow: "0 0 8px #fbbf2466" }}>
                ✦ Full Bloom ✦
              </span>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <span className="text-[8px] font-bold" style={{ color: "#f87171" }}>Wilted</span>
            </div>
          )}

          {/* Focus indicator bottom */}
          {isFocused && !plant.isDead && !plant.hasBloomed && (
            <div
              className="absolute bottom-1 left-1/2 -translate-x-1/2 px-2 py-px rounded-full text-[7px] font-bold uppercase tracking-widest whitespace-nowrap"
              style={{ background: "#22c55e28", color: "#86efac", border: "1px solid #22c55e44" }}
            >
              Target
            </div>
          )}
        </div>

        {/* Legendary shimmer (handled by CSS ::after pseudo) */}
      </motion.button>

      {/* Remove button */}
      {plant && (plant.isDead || plant.hasBloomed) && onRemove && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          onClick={onRemove}
          data-testid={`remove-plant-${slotIndex}`}
          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-medium active:scale-95"
          style={{ background: "rgba(200,60,60,0.22)", color: "#f87171", border: "1px solid rgba(200,60,60,0.28)" }}
        >
          <X className="w-2.5 h-2.5" /> Clear
        </motion.button>
      )}
    </div>
  );
}

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-[6.5px] font-bold w-4 shrink-0" style={{ color: `${color}99` }}>{label}</span>
      <div className="flex-1 rounded-full overflow-hidden" style={{ height: 3, background: "rgba(255,255,255,0.06)" }}>
        <div
          className="h-full rounded-full stat-bar-fill"
          style={{ width: `${value}%`, background: color, boxShadow: `0 0 4px ${color}88` }}
        />
      </div>
    </div>
  );
}

function EmptyPlantCard({ slotIndex, onTap }: { slotIndex: number; onTap: () => void }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <motion.button
        data-testid={`plant-slot-${slotIndex}`}
        onClick={onTap}
        className="relative overflow-hidden rounded-xl flex flex-col items-center justify-center"
        style={{
          width: 106, height: 188,
          background: "rgba(255,255,255,0.02)",
          border: "1.5px dashed rgba(255,255,255,0.10)",
        }}
        whileTap={{ scale: 0.95 }}
        whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
      >
        {/* Inner ring */}
        <div className="flex flex-col items-center gap-2">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ border: "1.5px dashed rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.03)" }}
          >
            <Plus className="w-4 h-4" style={{ color: "rgba(255,255,255,0.2)" }} />
          </div>
          <span
            className="text-[8px] font-medium uppercase tracking-widest"
            style={{ fontFamily: "var(--app-font-display)", color: "rgba(255,255,255,0.18)" }}
          >
            Plant Seed
          </span>
        </div>
        {/* Corner botanical decoration */}
        <div className="absolute top-2 left-2 text-[8px]" style={{ color: "rgba(255,255,255,0.08)" }}>❧</div>
        <div className="absolute bottom-2 right-2 text-[8px]" style={{ color: "rgba(255,255,255,0.08)" }}>❧</div>
      </motion.button>
    </div>
  );
}
