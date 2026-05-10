import { CardDef } from "@/lib/game-types";
import { Droplet, Sprout, Scissors, Sun, Leaf, Cloud, MessageCircle, Package } from "lucide-react";

const THEME = {
  blue:       { grad: "from-blue-600 to-blue-900",    border: "border-blue-500",   selBorder: "border-blue-300",   icon: Droplet,       glow: "#3b82f6" },
  green:      { grad: "from-green-600 to-green-900",   border: "border-green-500",  selBorder: "border-green-300",  icon: Sprout,        glow: "#22c55e" },
  orange:     { grad: "from-orange-600 to-orange-900", border: "border-orange-500", selBorder: "border-orange-300", icon: Scissors,      glow: "#f97316" },
  gold:       { grad: "from-yellow-500 to-yellow-800", border: "border-yellow-400", selBorder: "border-yellow-200", icon: Sun,           glow: "#eab308" },
  brown:      { grad: "from-amber-700 to-amber-950",   border: "border-amber-600",  selBorder: "border-amber-300",  icon: Leaf,          glow: "#d97706" },
  cyan:       { grad: "from-cyan-600 to-cyan-900",     border: "border-cyan-500",   selBorder: "border-cyan-300",   icon: Cloud,         glow: "#06b6d4" },
  purple:     { grad: "from-purple-600 to-purple-900", border: "border-purple-500", selBorder: "border-purple-300", icon: MessageCircle, glow: "#a855f7" },
  terracotta: { grad: "from-rose-600 to-rose-900",     border: "border-rose-500",   selBorder: "border-rose-300",   icon: Package,       glow: "#f43f5e" },
} as const;

const RARITY_DOT: Record<CardDef["rarity"], string> = {
  common: "bg-gray-400", uncommon: "bg-green-400", rare: "bg-blue-400",
  epic: "bg-purple-400", legendary: "bg-yellow-400",
};

interface GameCardProps {
  card: CardDef;
  selected?: boolean;
  onToggle?: () => void;
}

export function GameCard({ card, selected, onToggle }: GameCardProps) {
  const t = THEME[card.theme];
  const Icon = t.icon;

  return (
    <button
      data-testid={`card-${card.id}`}
      onClick={onToggle}
      className={`
        relative flex-shrink-0 flex flex-col items-center justify-between
        w-[70px] rounded-xl border-2 overflow-hidden
        transition-all duration-150
        active:scale-95
        ${selected ? `${t.selBorder} scale-105` : t.border}
      `}
      style={{
        height: 96,
        background: `linear-gradient(160deg, var(--tw-gradient-from), var(--tw-gradient-to))`,
        boxShadow: selected
          ? `0 0 0 2px ${t.glow}, 0 0 18px ${t.glow}66, 0 4px 12px rgba(0,0,0,0.5)`
          : "0 2px 8px rgba(0,0,0,0.4)",
        transform: selected ? "translateY(-10px) scale(1.08)" : undefined,
      }}
    >
      {/* Gradient overlay for depth */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          background: `linear-gradient(160deg, ${t.glow}55 0%, transparent 55%, rgba(0,0,0,0.3) 100%)`
        }}
      />

      {/* Rarity dot */}
      <div className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full z-10 ${RARITY_DOT[card.rarity]}`} />

      {/* Selected checkmark shimmer */}
      {selected && (
        <div
          className="absolute inset-0 rounded-xl pointer-events-none z-20"
          style={{ background: `linear-gradient(135deg, transparent 60%, ${t.glow}33 100%)` }}
        />
      )}

      {/* Icon */}
      <div className="relative z-10 flex items-center justify-center mt-3">
        <Icon className="w-7 h-7 text-white drop-shadow" />
      </div>

      {/* Name */}
      <div className="relative z-10 pb-2 px-1 text-center">
        <span className="text-[10px] font-bold text-white/90 leading-tight block">
          {card.name}
        </span>
      </div>
    </button>
  );
}
