import { motion, AnimatePresence } from "framer-motion";
import { PlantType } from "@/lib/game-types";

// Just rendering different basic geometric shapes as placeholders for plants, scaled based on stage
export function PlantSvg({ type, stage, isDead }: { type: PlantType; stage: number; isDead: boolean }) {
  const scale = 0.4 + (stage * 0.15); // scales from 0.55 to 1.15
  
  const filter = isDead ? "grayscale(100%) sepia(100%) hue-rotate(30deg) brightness(80%)" : "none";

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale, opacity: 1, filter }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={`origin-bottom relative ${isDead ? 'opacity-50' : ''}`}
    >
      <svg width="120" height="160" viewBox="0 0 120 160" className="overflow-visible">
        {/* Pot */}
        <path d="M30 140 L90 140 L100 160 L20 160 Z" fill="#b45f06" />
        <rect x="25" y="130" width="70" height="10" fill="#e69138" rx="2" />
        
        {/* Plant content based on type and stage */}
        <g transform="translate(60, 130)">
          {type === "Succulent" && (
            <>
              {stage >= 1 && <circle cx="0" cy="-10" r="10" fill="#8fce00" />}
              {stage >= 2 && <>
                <circle cx="-15" cy="-15" r="12" fill="#6aa84f" />
                <circle cx="15" cy="-15" r="12" fill="#6aa84f" />
              </>}
              {stage >= 3 && <>
                <circle cx="-10" cy="-30" r="14" fill="#8fce00" />
                <circle cx="10" cy="-30" r="14" fill="#8fce00" />
              </>}
              {stage >= 4 && <circle cx="0" cy="-40" r="18" fill="#6aa84f" />}
              {stage >= 5 && <path d="M-10,-55 L10,-55 L0,-70 Z" fill="#ffd966" />}
            </>
          )}
          
          {type === "Rose" && (
            <>
              {stage >= 1 && <path d="M0,0 Q-10,-20 0,-40" stroke="#38761d" strokeWidth="4" fill="none" />}
              {stage >= 2 && <path d="M-2,-20 Q-15,-15 -20,-30" stroke="#38761d" strokeWidth="3" fill="none" />}
              {stage >= 3 && <path d="M2,-30 Q15,-25 20,-40" stroke="#38761d" strokeWidth="3" fill="none" />}
              {stage >= 4 && <circle cx="0" cy="-45" r="8" fill="#cc0000" />}
              {stage >= 5 && (
                <g transform="translate(0, -50)">
                  <circle cx="-10" cy="0" r="15" fill="#cc0000" />
                  <circle cx="10" cy="0" r="15" fill="#cc0000" />
                  <circle cx="0" cy="-10" r="15" fill="#ff0000" />
                  <circle cx="0" cy="10" r="15" fill="#990000" />
                  <circle cx="0" cy="0" r="10" fill="#ff4d4d" />
                </g>
              )}
            </>
          )}
          
          {type === "Monstera" && (
            <>
              {stage >= 1 && <path d="M0,0 L0,-30" stroke="#274e13" strokeWidth="6" fill="none" />}
              {stage >= 2 && <path d="M0,-20 Q-30,-20 -25,-40 Q-10,-35 0,-20" fill="#38761d" />}
              {stage >= 3 && <path d="M0,-10 Q30,-10 25,-30 Q10,-25 0,-10" fill="#38761d" />}
              {stage >= 4 && <path d="M0,-30 Q-40,-40 -30,-70 Q-15,-60 0,-30" fill="#274e13" />}
              {stage >= 5 && <path d="M0,-30 Q40,-40 30,-70 Q15,-60 0,-30" fill="#274e13" />}
            </>
          )}
          
          {type === "Orchid" && (
            <>
              {stage >= 1 && <path d="M0,0 Q10,-30 -5,-60 Q5,-90 0,-110" stroke="#8fce00" strokeWidth="4" fill="none" />}
              {stage >= 2 && <path d="M0,-10 Q-20,-10 -30,-5 Q-15,-20 0,-10" fill="#6aa84f" />}
              {stage >= 3 && <path d="M0,-20 Q20,-20 30,-15 Q15,-30 0,-20" fill="#6aa84f" />}
              {stage >= 4 && <circle cx="-5" cy="-60" r="6" fill="#d5a6bd" />}
              {stage >= 5 && (
                <g transform="translate(0, -100)">
                  <path d="M0,0 Q-20,-20 0,-30 Q20,-20 0,0" fill="#c90076" />
                  <path d="M0,0 Q-30,10 -20,20 Q-10,10 0,0" fill="#d5a6bd" />
                  <path d="M0,0 Q30,10 20,20 Q10,10 0,0" fill="#d5a6bd" />
                  <circle cx="0" cy="0" r="5" fill="#ffd966" />
                </g>
              )}
            </>
          )}
          
          {type === "Cactus" && (
            <>
              {stage >= 1 && <path d="M-15,0 L-15,-40 A15,15 0 0,1 15,-40 L15,0 Z" fill="#38761d" />}
              {stage >= 2 && <path d="M15,-20 L25,-20 A8,8 0 0,0 33,-28 L33,-40 A5,5 0 0,0 23,-40 L23,-28 L15,-28 Z" fill="#38761d" />}
              {stage >= 3 && <path d="M-15,-30 L-25,-30 A8,8 0 0,1 -33,-38 L-33,-50 A5,5 0 0,1 -23,-50 L-23,-38 L-15,-38 Z" fill="#38761d" />}
              {stage >= 4 && <path d="M-20,0 L-20,-60 A20,20 0 0,1 20,-60 L20,0 Z" fill="#274e13" />}
              {stage >= 5 && (
                <g transform="translate(0, -65)">
                  <path d="M-10,0 L10,0 L0,-15 Z" fill="#e06666" />
                  <circle cx="0" cy="0" r="5" fill="#cc0000" />
                </g>
              )}
            </>
          )}
          
          {type === "Sunflower" && (
            <>
              {stage >= 1 && <path d="M0,0 L0,-40" stroke="#6aa84f" strokeWidth="6" fill="none" />}
              {stage >= 2 && <path d="M0,-20 Q-20,-20 -30,-30 Q-15,-40 0,-20" fill="#38761d" />}
              {stage >= 3 && <path d="M0,0 L0,-80" stroke="#6aa84f" strokeWidth="8" fill="none" />}
              {stage >= 4 && <circle cx="0" cy="-80" r="15" fill="#f1c232" />}
              {stage >= 5 && (
                <g transform="translate(0, -80)">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <path key={i} transform={`rotate(${i * 30})`} d="M0,-10 Q10,-30 0,-40 Q-10,-30 0,-10" fill="#ffd966" />
                  ))}
                  <circle cx="0" cy="0" r="20" fill="#b45f06" />
                  <circle cx="0" cy="0" r="15" fill="#783f04" />
                </g>
              )}
            </>
          )}
        </g>
      </svg>
    </motion.div>
  );
}
