import { motion, AnimatePresence } from "framer-motion";
import { HandResult, PokerHandType } from "@/lib/game-types";

const HAND_ICONS: Record<PokerHandType, string> = {
  "high-card":       "♠",
  "pair":            "♣♣",
  "two-pair":        "♦♦",
  "three-of-a-kind": "♥♥♥",
  "straight":        "→",
  "flush":           "≋",
  "full-house":      "♣♣♥",
  "four-of-a-kind":  "★★★★",
  "straight-flush":  "⚡",
};

interface Props {
  hand: HandResult | null;
  selectedCount: number;
  onPlay: () => void;
}

export function PokerHandDisplay({ hand, selectedCount, onPlay }: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-2 gap-3" style={{ minHeight: 52 }}>
      {/* Hand label area */}
      <div className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          {hand ? (
            <motion.div
              key={hand.type}
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="flex items-center gap-2"
            >
              <span
                className="text-xl font-bold shrink-0"
                style={{ color: hand.color, textShadow: `0 0 12px ${hand.color}88` }}
              >
                {HAND_ICONS[hand.type]}
              </span>
              <div className="min-w-0">
                <div
                  className="text-sm font-bold leading-tight truncate"
                  style={{ color: hand.color }}
                >
                  {hand.label}
                </div>
                <div className="text-[10px] text-white/40 leading-tight truncate">
                  {hand.tagline}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-white/25"
            >
              {selectedCount === 0 ? "Select 1–5 cards to build a hand" : `${selectedCount} card${selectedCount > 1 ? "s" : ""} selected…`}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Play button */}
      <AnimatePresence>
        {hand && (
          <motion.button
            key="play-btn"
            data-testid="play-hand-btn"
            onClick={onPlay}
            initial={{ opacity: 0, scale: 0.7, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.7, x: 20 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
            whileTap={{ scale: 0.9 }}
            className="shrink-0 px-5 py-2 rounded-xl font-bold text-sm text-white shadow-lg active:brightness-90"
            style={{
              background: `linear-gradient(135deg, ${hand.color}dd, ${hand.color}88)`,
              boxShadow: `0 0 16px ${hand.color}55, 0 4px 12px rgba(0,0,0,0.4)`,
              border: `1px solid ${hand.color}66`,
            }}
          >
            Play
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
