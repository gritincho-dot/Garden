import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameState, GameAction, PlantDef, PlantCategory } from "@/lib/game-types";
import { PLANTS } from "@/lib/game-data";
import { PlantSvg } from "./PlantSvg";
import { X, Seedling } from "lucide-react";

interface SeedShopProps {
  open: boolean;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  onClose: () => void;
}

const CATEGORY_LABEL: Record<PlantCategory, string> = {
  succulent: "🪴 Succulents",
  cactus:    "🌵 Cacti",
  tropical:  "🌿 Tropicals",
  flower:    "🌸 Flowers",
  herb:      "🌿 Herbs",
  fern:      "🍃 Ferns",
  vine:      "🍀 Vines",
  tree:      "🌳 Trees",
  aquatic:   "💧 Aquatic",
};

const DIFF_COLOR: Record<string, string> = {
  "Very Easy": "#4ade80",
  Easy:        "#86efac",
  Medium:      "#fbbf24",
  Hard:        "#f87171",
};

const RARITY_COLOR: Record<string, string> = {
  common:    "#9ca3af",
  uncommon:  "#22c55e",
  rare:      "#60a5fa",
  legendary: "#fbbf24",
};

const ALL_PLANTS = Object.values(PLANTS).sort((a, b) => {
  const cats = Object.keys(CATEGORY_LABEL) as PlantCategory[];
  const ci = cats.indexOf(a.category) - cats.indexOf(b.category);
  if (ci !== 0) return ci;
  return a.shopCost - b.shopCost;
});

const CATEGORIES: PlantCategory[] = Object.keys(CATEGORY_LABEL) as PlantCategory[];

export function SeedShop({ open, state, dispatch, onClose }: SeedShopProps) {
  const [activeCategory, setActiveCategory] = useState<PlantCategory | "all">("all");
  const [qty, setQty] = useState<Record<string, number>>({});
  const [search, setSearch] = useState("");

  const getQty = (id: string) => qty[id] ?? 1;
  const setPlantQty = (id: string, v: number) => setQty(prev => ({ ...prev, [id]: Math.max(1, Math.min(v, 10)) }));

  const filtered = ALL_PLANTS.filter(p => {
    if (activeCategory !== "all" && p.category !== activeCategory) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.scientificName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleBuy = (plant: PlantDef, quantity: number) => {
    const cost = plant.shopCost * quantity;
    if (state.gold < cost) return;
    dispatch({ type: "BUY_SEED", plantId: plant.id, quantity });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/70 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl flex flex-col"
            style={{ background: "hsl(148 28% 9%)", maxHeight: "92vh" }}
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            {/* Header */}
            <div className="px-5 pb-2 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-lg">🌱</span>
                <h2 className="font-serif text-lg font-bold text-white/90">Seed Shop</h2>
                <span className="text-[11px] text-white/30">{ALL_PLANTS.length} varieties</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-3 py-1 rounded-full text-sm font-bold" style={{ background: "rgba(251,191,36,0.15)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.3)" }}>
                  ✦ {state.gold}
                </div>
                <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20">
                  <X className="w-4 h-4 text-white/60" />
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="px-4 pb-2 shrink-0">
              <input
                type="text"
                placeholder="Search plants..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full px-4 py-2 rounded-xl text-sm text-white/80 outline-none"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
              />
            </div>

            {/* Category tabs */}
            <div className="px-4 pb-3 flex gap-2 overflow-x-auto hide-scrollbar shrink-0">
              <button onClick={() => setActiveCategory("all")}
                className="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 active:scale-95 transition-transform"
                style={{
                  background: activeCategory === "all" ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)",
                  color: "#f5e6c8",
                  border: `1px solid ${activeCategory === "all" ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.08)"}`,
                }}>
                🌍 All
              </button>
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 active:scale-95 transition-transform"
                  style={{
                    background: activeCategory === cat ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)",
                    color: "#f5e6c8",
                    border: `1px solid ${activeCategory === cat ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.08)"}`,
                  }}>
                  {CATEGORY_LABEL[cat]}
                </button>
              ))}
            </div>

            {/* Plant grid */}
            <div className="flex-1 overflow-y-auto hide-scrollbar px-4 pb-8">
              {filtered.length === 0 && (
                <div className="text-center py-12 text-white/30 text-sm">No plants found</div>
              )}
              <div className="flex flex-col gap-3">
                {filtered.map(plant => {
                  const canAfford = state.gold >= plant.shopCost;
                  const owned = state.seedInventory[plant.id] ?? 0;
                  const q = getQty(plant.id);
                  const totalCost = plant.shopCost * q;
                  const canAffordQty = state.gold >= totalCost;
                  return (
                    <motion.div key={plant.id}
                      className="flex items-start gap-3 p-3 rounded-2xl"
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
                    >
                      {/* SVG preview */}
                      <div className="shrink-0 rounded-xl overflow-hidden flex items-center justify-center"
                        style={{ width: 60, height: 72, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.08)" }}>
                        <PlantSvg type={plant.id} stage={3} size={38} />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 mb-px">
                          <span className="font-bold text-white/90 text-sm leading-tight">{plant.name}</span>
                          <span className="text-[9px] font-bold" style={{ color: RARITY_COLOR[plant.rarity] }}>{plant.rarity}</span>
                        </div>
                        <div className="text-[9px] italic text-white/30 mb-1">{plant.scientificName}</div>
                        <div className="text-[10px] text-white/45 mb-1.5 leading-snug line-clamp-2">{plant.description}</div>
                        <div className="flex items-center gap-3 text-[10px]">
                          <span style={{ color: DIFF_COLOR[plant.difficulty] ?? "#9ca3af" }}>{plant.difficulty}</span>
                          <span style={{ color: "rgba(255,255,255,0.3)" }}>-{plant.healthLossRate} HP/30s</span>
                          <span style={{ color: "#fbbf24" }}>+{plant.bloomReward} on bloom</span>
                          {owned > 0 && <span style={{ color: "#86efac" }}>Owned: {owned}</span>}
                        </div>
                      </div>

                      {/* Buy controls */}
                      <div className="shrink-0 flex flex-col items-end gap-2">
                        {plant.shopCost === 0 ? (
                          <button onClick={() => handleBuy(plant, q)}
                            className="px-3 py-1.5 rounded-xl text-xs font-bold active:scale-95 transition-transform"
                            style={{ background: "rgba(34,197,94,0.18)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.35)" }}>
                            Free
                          </button>
                        ) : (
                          <>
                            <div className="flex items-center gap-1">
                              <button onClick={() => setPlantQty(plant.id, q - 1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold"
                                style={{ background: "rgba(255,255,255,0.08)", color: "#f5e6c8" }}>−</button>
                              <span className="text-sm font-bold text-white/80 w-5 text-center">{q}</span>
                              <button onClick={() => setPlantQty(plant.id, q + 1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold"
                                style={{ background: "rgba(255,255,255,0.08)", color: "#f5e6c8" }}>+</button>
                            </div>
                            <button onClick={() => handleBuy(plant, q)}
                              disabled={!canAffordQty}
                              className="px-3 py-1.5 rounded-xl text-xs font-bold active:scale-95 transition-all"
                              style={{
                                background: canAffordQty ? "rgba(251,191,36,0.18)" : "rgba(255,255,255,0.05)",
                                color: canAffordQty ? "#fbbf24" : "rgba(255,255,255,0.2)",
                                border: `1px solid ${canAffordQty ? "rgba(251,191,36,0.35)" : "rgba(255,255,255,0.08)"}`,
                              }}>
                              ✦ {totalCost}
                            </button>
                          </>
                        )}
                      </div>
                    </motion.div>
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
