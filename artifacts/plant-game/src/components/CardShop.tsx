import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameState, GameAction, CardDef } from "@/lib/game-types";
import { CARDS } from "@/lib/game-data";
import { GameCard } from "./GameCard";
import { X, ShoppingBag, ChevronRight } from "lucide-react";

interface CardShopProps {
  open: boolean;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  onClose: () => void;
}

const RARITY_ORDER: CardDef["rarity"][] = ["common", "uncommon", "rare", "epic", "legendary"];
const RARITY_COLOR: Record<CardDef["rarity"], string> = {
  common:    "#9ca3af",
  uncommon:  "#22c55e",
  rare:      "#60a5fa",
  epic:      "#a855f7",
  legendary: "#fbbf24",
};
const RARITY_LABEL: Record<CardDef["rarity"], string> = {
  common: "Common", uncommon: "Uncommon", rare: "Rare", epic: "Epic", legendary: "Legendary",
};

const SUIT_LABEL: Record<CardDef["suit"], string> = {
  water: "💧 Water", light: "☀️ Light", care: "💚 Care", earth: "🌱 Earth",
};

const ALL_SHOP_CARDS = Object.values(CARDS).sort((a, b) => {
  const ri = RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity);
  if (ri !== 0) return ri;
  return a.name.localeCompare(b.name);
});

type ShopStep = "browse" | "replace";

export function CardShop({ open, state, dispatch, onClose }: CardShopProps) {
  const [step, setStep] = useState<ShopStep>("browse");
  const [pendingCard, setPendingCard] = useState<CardDef | null>(null);
  const [filterRarity, setFilterRarity] = useState<CardDef["rarity"] | "all">("all");
  const [filterSuit, setFilterSuit] = useState<CardDef["suit"] | "all">("all");

  const filteredCards = ALL_SHOP_CARDS.filter(c => {
    if (filterRarity !== "all" && c.rarity !== filterRarity) return false;
    if (filterSuit !== "all" && c.suit !== filterSuit) return false;
    return true;
  });

  const handleBuyClick = (card: CardDef) => {
    if (state.gold < card.shopCost) return;
    setPendingCard(card);
    setStep("replace");
  };

  const handleReplace = (deckIdx: number) => {
    if (!pendingCard) return;
    dispatch({ type: "BUY_CARD", cardId: pendingCard.id, replaceIndex: deckIdx });
    setStep("browse");
    setPendingCard(null);
  };

  const handleClose = () => {
    setStep("browse");
    setPendingCard(null);
    onClose();
  };

  // Unique card counts in deck
  const deckCounts: Record<string, number> = {};
  state.deckPool.forEach(id => { deckCounts[id] = (deckCounts[id] ?? 0) + 1; });

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/70 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleClose} />
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl flex flex-col"
            style={{ background: "hsl(215 28% 10%)", maxHeight: "88vh" }}
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            {/* Header */}
            <div className="px-5 pb-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h2 className="font-serif text-lg font-bold text-white/90">
                  {step === "browse" ? "Card Shop" : `Replace a Card`}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-3 py-1 rounded-full text-sm font-bold" style={{ background: "rgba(251,191,36,0.15)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.3)" }}>
                  ✦ {state.gold} gold
                </div>
                <button onClick={handleClose} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20">
                  <X className="w-4 h-4 text-white/60" />
                </button>
              </div>
            </div>

            {step === "browse" ? (
              <>
                {/* Filters */}
                <div className="px-4 pb-3 flex gap-2 overflow-x-auto hide-scrollbar shrink-0">
                  {(["all", "common", "uncommon", "rare", "epic", "legendary"] as const).map(r => (
                    <button key={r} onClick={() => setFilterRarity(r)}
                      className="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 active:scale-95 transition-transform"
                      style={{
                        background: filterRarity === r ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)",
                        color: r === "all" ? "#f5e6c8" : RARITY_COLOR[r as CardDef["rarity"]],
                        border: `1px solid ${filterRarity === r ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.08)"}`,
                      }}>
                      {r === "all" ? "All" : RARITY_LABEL[r as CardDef["rarity"]]}
                    </button>
                  ))}
                </div>
                <div className="px-4 pb-3 flex gap-2 overflow-x-auto hide-scrollbar shrink-0">
                  {(["all", "water", "light", "care", "earth"] as const).map(s => (
                    <button key={s} onClick={() => setFilterSuit(s)}
                      className="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 active:scale-95 transition-transform"
                      style={{
                        background: filterSuit === s ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)",
                        color: "#f5e6c8",
                        border: `1px solid ${filterSuit === s ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.08)"}`,
                      }}>
                      {s === "all" ? "⭐ All Suits" : SUIT_LABEL[s as CardDef["suit"]]}
                    </button>
                  ))}
                </div>

                {/* Card list */}
                <div className="flex-1 overflow-y-auto hide-scrollbar px-4 pb-8">
                  <div className="flex flex-col gap-2">
                    {filteredCards.map(card => {
                      const canAfford = state.gold >= card.shopCost;
                      const inDeck = deckCounts[card.id] ?? 0;
                      return (
                        <motion.div key={card.id}
                          className="flex items-center gap-3 p-3 rounded-2xl"
                          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
                          whileTap={{ scale: 0.98 }}>
                          <div className="shrink-0">
                            <GameCard card={card} small />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-2 mb-0.5">
                              <span className="font-bold text-white/90 text-sm">{card.name}</span>
                              <span className="text-[10px] font-bold" style={{ color: RARITY_COLOR[card.rarity] }}>{RARITY_LABEL[card.rarity]}</span>
                            </div>
                            <div className="text-[11px] text-white/50 mb-1">{card.description}</div>
                            <div className="text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>
                              {SUIT_LABEL[card.suit]} {inDeck > 0 && <span style={{ color: "#86efac" }}>· {inDeck} in deck</span>}
                            </div>
                          </div>
                          <button
                            onClick={() => handleBuyClick(card)}
                            disabled={!canAfford}
                            className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold active:scale-95 transition-all"
                            style={{
                              background: canAfford ? "rgba(251,191,36,0.18)" : "rgba(255,255,255,0.05)",
                              color: canAfford ? "#fbbf24" : "rgba(255,255,255,0.2)",
                              border: `1px solid ${canAfford ? "rgba(251,191,36,0.35)" : "rgba(255,255,255,0.08)"}`,
                            }}>
                            ✦ {card.shopCost}
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              /* Replace step */
              <>
                <div className="px-4 pb-3 shrink-0">
                  <div className="p-3 rounded-2xl flex items-center gap-3" style={{ background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.2)" }}>
                    {pendingCard && <GameCard card={pendingCard} small />}
                    <div>
                      <div className="text-sm font-bold text-white/90 mb-0.5">Buying {pendingCard?.name}</div>
                      <div className="text-[11px] text-white/50">Choose a card in your deck to replace it permanently.</div>
                    </div>
  				  </div>
                </div>

                <div className="flex-1 overflow-y-auto hide-scrollbar px-4 pb-8">
                  <div className="text-[10px] uppercase tracking-widest text-white/30 mb-2" style={{ fontFamily: "var(--app-font-display)" }}>
                    Your Deck ({state.deckPool.length} cards)
                  </div>
                  <div className="flex flex-col gap-2">
                    {state.deckPool.map((cardId, idx) => {
                      const c = CARDS[cardId];
                      if (!c) return null;
                      return (
                        <motion.button key={idx}
                          className="flex items-center gap-3 p-3 rounded-2xl text-left active:scale-97 transition-transform"
                          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
                          onClick={() => handleReplace(idx)}
                          whileTap={{ scale: 0.97 }}>
                          <div className="shrink-0">
                            <GameCard card={c} small />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-white/80 text-sm">{c.name}</div>
                            <div className="text-[11px] text-white/40">{c.description}</div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-white/20 shrink-0" />
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className="px-4 pb-6 shrink-0">
                  <button onClick={() => { setStep("browse"); setPendingCard(null); }}
                    className="w-full py-2 rounded-xl text-sm text-white/50 active:bg-white/5 transition-colors">
                    ← Back to shop
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
