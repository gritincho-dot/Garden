import { CardDef } from "@/lib/game-types";
import {
  Droplet, Sprout, Scissors, Sun, Leaf, Cloud, MessageCircle, Box,
  Waves, Wind, Snowflake, Moon, Star, Heart, Zap, Shield, Sparkles,
  Music, Hand, RefreshCw, Layers, FlaskConical, Fish, Network, Flame,
  Lightbulb, LampDesk, Sunrise,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  droplet: Droplet, sprout: Sprout, scissors: Scissors, sun: Sun, leaf: Leaf,
  cloud: Cloud, "message-circle": MessageCircle, box: Box, waves: Waves, wind: Wind,
  snowflake: Snowflake, moon: Moon, star: Star, heart: Heart, zap: Zap,
  shield: Shield, sparkles: Sparkles, music: Music, hand: Hand,
  "refresh-cw": RefreshCw, layers: Layers, "flask-conical": FlaskConical,
  fish: Fish, network: Network, flame: Flame, lightbulb: Lightbulb,
  "lamp-desk": LampDesk, sunrise: Sunrise, "cloud-rain": Cloud,
  droplets: Droplet, "circle-dots": Sparkles, worm: Leaf, pillar: Box,
};

const THEME: Record<
  CardDef["theme"],
  { grad: [string, string]; border: string; selBorder: string; glow: string; artBg: string; iconColor: string }
> = {
  blue:       { grad: ["#1e3a8a","#172554"], border: "#3b82f6", selBorder: "#93c5fd", glow: "#3b82f6", artBg: "#1e3a8a", iconColor: "#93c5fd" },
  green:      { grad: ["#14532d","#052e16"], border: "#22c55e", selBorder: "#86efac", glow: "#22c55e", artBg: "#14532d", iconColor: "#86efac" },
  orange:     { grad: ["#7c2d12","#431407"], border: "#f97316", selBorder: "#fdba74", glow: "#f97316", artBg: "#7c2d12", iconColor: "#fdba74" },
  gold:       { grad: ["#78350f","#451a03"], border: "#f59e0b", selBorder: "#fde68a", glow: "#f59e0b", artBg: "#78350f", iconColor: "#fde68a" },
  brown:      { grad: ["#451a03","#2a0f01"], border: "#b45309", selBorder: "#d97706", glow: "#92400e", artBg: "#3b1f08", iconColor: "#d97706" },
  cyan:       { grad: ["#164e63","#0c2a35"], border: "#06b6d4", selBorder: "#67e8f9", glow: "#06b6d4", artBg: "#164e63", iconColor: "#67e8f9" },
  purple:     { grad: ["#4c1d95","#2e1065"], border: "#a855f7", selBorder: "#d8b4fe", glow: "#a855f7", artBg: "#4c1d95", iconColor: "#d8b4fe" },
  terracotta: { grad: ["#881337","#4c0519"], border: "#f43f5e", selBorder: "#fda4af", glow: "#f43f5e", artBg: "#881337", iconColor: "#fda4af" },
  teal:       { grad: ["#134e4a","#0f3d39"], border: "#14b8a6", selBorder: "#5eead4", glow: "#14b8a6", artBg: "#134e4a", iconColor: "#5eead4" },
  pink:       { grad: ["#831843","#500724"], border: "#ec4899", selBorder: "#f9a8d4", glow: "#ec4899", artBg: "#831843", iconColor: "#f9a8d4" },
  lime:       { grad: ["#1a2e05","#0f1a03"], border: "#84cc16", selBorder: "#bef264", glow: "#84cc16", artBg: "#1a2e05", iconColor: "#bef264" },
  amber:      { grad: ["#78350f","#451a03"], border: "#d97706", selBorder: "#fcd34d", glow: "#d97706", artBg: "#6b2d0a", iconColor: "#fcd34d" },
  indigo:     { grad: ["#1e1b4b","#0f0e26"], border: "#6366f1", selBorder: "#a5b4fc", glow: "#6366f1", artBg: "#1e1b4b", iconColor: "#a5b4fc" },
  rose:       { grad: ["#4c0519","#2d0310"], border: "#f43f5e", selBorder: "#fda4af", glow: "#f43f5e", artBg: "#4c0519", iconColor: "#fda4af" },
  emerald:    { grad: ["#022c22","#01150f"], border: "#10b981", selBorder: "#6ee7b7", glow: "#10b981", artBg: "#022c22", iconColor: "#6ee7b7" },
  slate:      { grad: ["#0f172a","#070b15"], border: "#64748b", selBorder: "#94a3b8", glow: "#64748b", artBg: "#0f172a", iconColor: "#94a3b8" },
  violet:     { grad: ["#2e1065","#1a0836"], border: "#7c3aed", selBorder: "#c4b5fd", glow: "#7c3aed", artBg: "#2e1065", iconColor: "#c4b5fd" },
};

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
  small?: boolean;
}

export function GameCard({ card, selected, onToggle, small }: GameCardProps) {
  const t = THEME[card.theme] ?? THEME.green;
  const pip = RARITY_PIP[card.rarity];
  const Icon = ICON_MAP[card.iconName] ?? Leaf;

  const w = small ? 54 : 66;
  const h = small ? 76 : 94;

  return (
    <button
      data-testid={`card-${card.id}`}
      onClick={onToggle}
      className="relative flex-shrink-0 flex flex-col items-stretch overflow-hidden rounded-xl border-2 active:scale-95 transition-transform"
      style={{
        width: w, height: h,
        borderColor: selected ? t.selBorder : t.border,
        background: `linear-gradient(165deg, ${t.grad[0]}, ${t.grad[1]})`,
        boxShadow: selected
          ? `0 0 0 1.5px ${t.glow}, 0 0 20px ${t.glow}88, 0 -8px 20px rgba(0,0,0,0.5)`
          : `0 2px 10px rgba(0,0,0,0.5)`,
      }}
    >
      {/* Art frame */}
      <div className="relative flex items-center justify-center" style={{ height: small ? 40 : 52, background: `${t.artBg}cc` }}>
        <div className="absolute top-1 left-1.5 text-[7px] font-bold" style={{ color: pip.color }}>{pip.char}</div>
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 30%, ${t.glow}33 0%, transparent 70%)` }} />
        <Icon className="relative z-10 drop-shadow-sm" style={{ width: small ? 16 : 22, height: small ? 16 : 22, color: t.iconColor }} />
        {selected && (
          <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${t.glow}22 0%, transparent 60%, ${t.glow}11 100%)` }} />
        )}
      </div>

      {/* Thin divider */}
      <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${t.border}66, transparent)` }} />

      {/* Card name */}
      <div className="flex-1 flex items-center justify-center px-1"
        style={{ background: `linear-gradient(to bottom, ${t.grad[1]}, rgba(0,0,0,0.4))` }}>
        <span className="text-center leading-tight text-white/90 font-bold"
          style={{ fontSize: small ? 7 : 9, fontFamily: "var(--app-font-display)", letterSpacing: "0.04em" }}>
          {card.name}
        </span>
      </div>
    </button>
  );
}
