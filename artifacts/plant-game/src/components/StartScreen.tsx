import { PlantType } from "@/lib/game-types";
import { PLANTS } from "@/lib/game-data";

export function StartScreen({ onStart }: { onStart: (t: PlantType) => void }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-8 relative overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_70%)]" />
      
      <div className="text-center mb-12 relative z-10">
        <h1 className="text-6xl font-serif font-bold text-primary mb-4 drop-shadow-sm">Bloomcraft</h1>
        <p className="text-xl text-muted-foreground font-serif">Tend to your garden. Watch it grow.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl relative z-10">
        {Object.values(PLANTS).map((plant) => (
          <button
            key={plant.id}
            onClick={() => onStart(plant.id)}
            className="group flex flex-col items-start text-left p-6 rounded-xl border border-card-border bg-card shadow-sm hover:shadow-md hover:border-primary transition-all hover:-translate-y-1"
          >
            <div className="w-full flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold font-serif text-card-foreground">{plant.name}</h3>
              <span className={`text-xs px-2 py-1 rounded-full font-bold
                ${plant.difficulty === 'Easy' || plant.difficulty === 'Very Easy' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                  plant.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                  'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}
              `}>
                {plant.difficulty}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-4 flex-grow">{plant.description}</p>
            <div className="w-full mt-auto flex justify-between text-xs text-muted-foreground">
              <span>Drops {plant.healthLossPerDay} HP/day</span>
              <span>Yields {plant.bloomReward} Seeds</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
