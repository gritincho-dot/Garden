import { CardDef } from "@/lib/game-types";
import { Droplet, Sprout, Scissors, Sun, Leaf, Cloud, MessageCircle, Package } from "lucide-react";

const THEME = {
  blue:       { bg: "from-blue-900 to-blue-950",   border: "border-blue-600",   icon: Droplet,       glow: "shadow-blue-700/40" },
  green:      { bg: "from-green-900 to-green-950",  border: "border-green-600",  icon: Sprout,        glow: "shadow-green-700/40" },
  orange:     { bg: "from-orange-900 to-orange-950",border: "border-orange-600", icon: Scissors,      glow: "shadow-orange-700/40" },
  gold:       { bg: "from-yellow-800 to-yellow-950",border: "border-yellow-500", icon: Sun,           glow: "shadow-yellow-600/40" },
  brown:      { bg: "from-amber-900 to-amber-950",  border: "border-amber-700",  icon: Leaf,          glow: "shadow-amber-700/40" },
  cyan:       { bg: "from-cyan-900 to-cyan-950",    border: "border-cyan-600",   icon: Cloud,         glow: "shadow-cyan-700/40" },
  purple:     { bg: "from-purple-900 to-purple-950",border: "border-purple-600", icon: MessageCircle, glow: "shadow-purple-700/40" },
  terracotta: { bg: "from-rose-900 to-rose-950",    border: "border-rose-600",   icon: Package,       glow: "shadow-rose-700/40" },
} as const;

const RARITY_DOT: Record<CardDef["rarity"], string> = {
  common:    "bg-gray-400",
  uncommon:  "bg-green-400",
  rare:      "bg-blue-400",
  epic:      "bg-purple-400",
  legendary: "bg-yellow-400",
};

const RARITY_RING: Record<CardDef["rarity"], string> = {
  common:    "ring-gray-600/40",
  uncommon:  "ring-green-500/50",
  rare:      "ring-blue-500/60",
  epic:      "ring-purple-500/60",
  legendary: "ring-yellow-500/70",
};

interface GameCardProps {
  card: CardDef;
  onPlay?: () => void;
  compact?: boolean;
}

export function GameCard({ card, onPlay, compact }: GameCardProps) {
  const t = THEME[card.theme];
  const Icon = t.icon;

  if (compact) {
    return (
      <button
        data-testid={`card-compact-${card.id}`}
        onClick={onPlay}
        className={`
          relative flex flex-col items-center justify-center
          w-16 h-22 rounded-xl border-2 ${t.border}
          bg-gradient-to-b ${t.bg}
          shadow-lg ${t.glow}
          ring-2 ${RARITY_RING[card.rarity]}
          active:scale-95 transition-transform
          card-shine
        `}
        style={{ height: "88px" }}
      >
        <div className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full ${RARITY_DOT[card.rarity]}`} />
        <Icon className="w-6 h-6 text-white/90 mb-1" />
        <span className="text-[10px] font-semibold text-white/80 text-center leading-tight px-1">
          {card.name}
        </span>
      </button>
    );
  }

  return (
    <button
      data-testid={`card-${card.id}`}
      onClick={onPlay}
      className={`
        relative flex flex-col items-start
        w-full rounded-2xl border-2 ${t.border}
        bg-gradient-to-br ${t.bg}
        shadow-lg ${t.glow}
        ring-1 ${RARITY_RING[card.rarity]}
        p-3 gap-2
        active:scale-[0.97] transition-transform
        card-shine
      `}
    >
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-bold text-white">{card.name}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${RARITY_DOT[card.rarity]}`} />
          <span className="text-[10px] text-white/50 capitalize">{card.rarity}</span>
        </div>
      </div>
      <p className="text-xs text-white/65 leading-snug">{card.description}</p>
    </button>
  );
}
