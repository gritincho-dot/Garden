import { ActivePlant, CardDef } from "@/lib/game-types";
import { motion } from "framer-motion";
import { Droplet, ArrowUp, Scissors, Sun, Leaf, Cloud, MessageCircle, Box, Star } from "lucide-react";

const themeConfig: Record<CardDef["theme"], { bg: string; icon: any; border: string }> = {
  blue: { bg: "bg-blue-100 dark:bg-blue-900", border: "border-blue-300 dark:border-blue-700", icon: Droplet },
  green: { bg: "bg-green-100 dark:bg-green-900", border: "border-green-300 dark:border-green-700", icon: ArrowUp },
  orange: { bg: "bg-orange-100 dark:bg-orange-900", border: "border-orange-300 dark:border-orange-700", icon: Scissors },
  gold: { bg: "bg-yellow-100 dark:bg-yellow-900", border: "border-yellow-400 dark:border-yellow-600", icon: Sun },
  brown: { bg: "bg-amber-100 dark:bg-amber-900", border: "border-amber-300 dark:border-amber-700", icon: Leaf },
  cyan: { bg: "bg-cyan-100 dark:bg-cyan-900", border: "border-cyan-300 dark:border-cyan-700", icon: Cloud },
  purple: { bg: "bg-purple-100 dark:bg-purple-900", border: "border-purple-300 dark:border-purple-700", icon: MessageCircle },
  terracotta: { bg: "bg-rose-100 dark:bg-rose-900", border: "border-rose-300 dark:border-rose-700", icon: Box },
};

const rarityConfig: Record<CardDef["rarity"], string> = {
  common: "text-gray-500",
  uncommon: "text-green-500",
  rare: "text-blue-500",
  epic: "text-purple-500",
  legendary: "text-yellow-500",
};

export function Card({ card, isSelected }: { card: CardDef; isSelected: boolean }) {
  const Icon = themeConfig[card.theme].icon;
  
  return (
    <div className={`w-40 h-56 rounded-xl border-2 ${themeConfig[card.theme].border} ${themeConfig[card.theme].bg} p-3 flex flex-col relative shadow-md transition-shadow ${isSelected ? "shadow-xl" : ""}`}>
      <div className="absolute top-2 right-2">
        <Star className={`w-4 h-4 ${rarityConfig[card.rarity]} fill-current`} />
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center pt-4">
        <div className="w-12 h-12 rounded-full bg-white/50 dark:bg-black/20 flex items-center justify-center mb-3">
          <Icon className={`w-6 h-6 ${rarityConfig[card.rarity]}`} />
        </div>
        <h3 className="font-bold text-center text-sm mb-1">{card.name}</h3>
      </div>
      
      <div className="bg-white/60 dark:bg-black/30 rounded-lg p-2 mt-auto">
        <p className="text-[10px] text-center leading-tight font-medium text-foreground/80">
          {card.description}
        </p>
      </div>
    </div>
  );
}
