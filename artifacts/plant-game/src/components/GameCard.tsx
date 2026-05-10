import { CardDef } from "@/lib/game-types";
import { Droplet, Sprout, Scissors, Sun, Leaf, Cloud, MessageCircle, Box } from "lucide-react";

const THEME = {
  blue:       { grad: ["#1e3a8a","#172554"], border: "#3b82f6", selBorder: "#93c5fd", Icon: Droplet,        glow: "#3b82f6", artBg: "#1e3a8a" },
  green:      { grad: ["#14532d","#052e16"], border: "#22c55e", selBorder: "#86efac", Icon: Sprout,         glow: "#22c55e", artBg: "#14532d" },
  orange:     { grad: ["#7c2d12","#431407"], border: "#f97316", selBorder: "#fdba74", Icon: Scissors,       glow: "#f97316", artBg: "#7c2d12" },
  gold:       { grad: ["#78350f","#451a03"], border: "#f59e0b", selBorder: "#fde68a", Icon: Sun,            glow: "#f59e0b", artBg: "#78350f" },
  brown:      { grad: ["#451a03","#2a0f01"], border: "#b45309", selBorder: "#d97706", Icon: Leaf,           glow: "#92400e", artBg: "#3b1f08" },
  cyan:       { grad: ["#164e63","#0c2a35"], border: "#06b6d4", selBorder: "#67e8f9", Icon: Cloud,          glow: "#06b6d4", artBg: "#164e63" },
  purple:     { grad: ["#4c1d95","#2e1065"], border: "#a855f7", selBorder: "#d8b4fe", Icon: MessageCircle,  glow: "#a855f7", artBg: "#4c1d95" },
  terracotta: { grad: ["#881337","#4c0519"], border: "#f43f5e", selBorder: "#fda4af", Icon: Box,            glow: "#f43f5e", artBg: "#881337" },
} as const;

const RARITY_PIP: Record<CardDef["rarity"], { color: string; char: string }> = {
  common:    { color: "#9ca3af", char: "·" },
  uncommon:  { color: "#22c55e", char: "◆" },
  rare:      { color: "#60a5fa", char: "★" },
  epic:      { color: "#a855f7", char: "★★" },
  legendary: { color: "#fbbf24", char: "✦" },
};

interface GameCardProps {
  card: CardDef;
  selected?: boolean;
  onToggle?: () => void;
  fanAngle?: number;
  fanYOffset?: number;
}

export function GameCard({ card, selected, onToggle, fanAngle = 0, fanYOffset = 0 }: GameCardProps) {
  const t = THEME[card.theme];
  const { Icon } = t;
  const pip = RARITY_PIP[card.rarity];

  return (
    <button
      data-testid={`card-${card.id}`}
      onClick={onToggle}
      className="relative flex-shrink-0 flex flex-col items-stretch overflow-hidden rounded-xl border-2 active:scale-95 transition-colors"
      style={{
        width: 66,
        height: 94,
        borderColor: selected ? t.selBorder : t.border,
        background: `linear-gradient(165deg, ${t.grad[0]}, ${t.grad[1]})`,
        boxShadow: selected
          ? `0 0 0 1.5px ${t.glow}, 0 0 20px ${t.glow}88, 0 -8px 20px rgba(0,0,0,0.5)`
          : `0 2px 10px rgba(0,0,0,0.5)`,
      }}
    >
      {/* Art frame */}
      <div className="relative flex items-center justify-center" style={{ height: 52, background: `${t.artBg}cc` }}>
        {/* Corner pip */}
        <div className="absolute top-1 left-1.5 text-[7px] font-bold" style={{ color: pip.color }}>
          {pip.char}
        </div>
        {/* Gradient depth */}
        <div className="absolute inset-0" style={{
          background: `radial-gradient(ellipse at 50% 30%, ${t.glow}33 0%, transparent 70%)`
        }} />
        {/* Icon */}
        <Icon className="relative z-10 w-6 h-6 drop-shadow-sm" style={{ color: "white" }} />
        {/* Selected shimmer */}
        {selected && (
          <div className="absolute inset-0" style={{
            background: `linear-gradient(135deg, ${t.glow}22 0%, transparent 60%, ${t.glow}11 100%)`
          }} />
        )}
      </div>

      {/* Thin divider */}
      <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${t.border}66, transparent)` }} />

      {/* Card name */}
      <div
        className="flex-1 flex items-center justify-center px-1"
        style={{ background: `linear-gradient(to bottom, ${t.grad[1]}, rgba(0,0,0,0.4))` }}
      >
        <span
          className="text-[9px] font-bold text-center leading-tight text-white/90"
          style={{ fontFamily: "var(--app-font-display)", letterSpacing: "0.04em" }}
        >
          {card.name}
        </span>
      </div>
    </button>
  );
}
