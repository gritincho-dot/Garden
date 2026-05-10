import { ActivePlant } from "@/lib/game-types";
import { motion } from "framer-motion";
import { PlantSvg } from "./PlantSvg";

export function PlantSlot({ plant, isSelected, onSelect }: { plant: ActivePlant; isSelected: boolean; onSelect: () => void }) {
  return (
    <motion.div 
      className={`w-64 h-96 relative flex flex-col items-center justify-end pb-8 cursor-pointer rounded-xl transition-colors
        ${isSelected ? 'bg-primary/5 hover:bg-primary/10 ring-2 ring-primary border-transparent' : 'border border-transparent hover:border-card-border hover:bg-card/30'}
      `}
      onClick={onSelect}
      whileHover={{ y: -5 }}
    >
      {isSelected && (
        <div className="absolute inset-0 rounded-xl bg-primary/5 animate-pulse pointer-events-none" />
      )}
      
      <div className="absolute top-4 left-4 right-4 bg-card/80 backdrop-blur rounded-lg p-3 border border-card-border shadow-sm">
        <h3 className="font-bold font-serif text-center mb-2">{plant.type}</h3>
        
        <div className="space-y-2">
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-red-500">Health</span>
              <span>{plant.health}/100</span>
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-red-500"
                initial={{ width: 0 }}
                animate={{ width: `${plant.health}%` }}
                transition={{ type: "spring", bounce: 0 }}
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-green-600 dark:text-green-400">Growth</span>
              <span>{plant.stage === 5 ? 'MAX' : `${plant.growth}/100`}</span>
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-green-500"
                initial={{ width: 0 }}
                animate={{ width: `${plant.stage === 5 ? 100 : plant.growth}%` }}
                transition={{ type: "spring", bounce: 0 }}
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-yellow-600 dark:text-yellow-400">Happiness</span>
              <span>{plant.happiness}/100</span>
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-yellow-400"
                initial={{ width: 0 }}
                animate={{ width: `${plant.happiness}%` }}
                transition={{ type: "spring", bounce: 0 }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-end justify-center w-full h-48">
        <PlantSvg type={plant.type} stage={plant.stage} isDead={plant.isDead} />
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-card/80 backdrop-blur rounded-full border border-card-border text-xs font-medium whitespace-nowrap">
        {plant.isDead ? 'Dead' : plant.stage === 5 ? 'Blooming' : `Stage ${plant.stage}`}
      </div>
    </motion.div>
  );
}
