import { PlantType } from "@/lib/game-types";

interface PlantSvgProps {
  type: PlantType;
  stage: number;
  isDead?: boolean;
  hasBloomed?: boolean;
  size?: number;
}

export function PlantSvg({ type, stage, isDead, hasBloomed, size = 120 }: PlantSvgProps) {
  const filter = isDead ? "saturate(0) brightness(0.5)" : undefined;
  const cls = isDead ? "wilt-anim" : (!hasBloomed ? "plant-sway" : "");

  return (
    <div className={cls} style={{ display: "inline-block", filter }}>
      <svg
        width={size}
        height={size * 1.4}
        viewBox="0 0 120 168"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Pot */}
        <Pot />
        {/* Plant */}
        <g transform="translate(60, 112)">
          {type === "Succulent" && <Succulent stage={stage} />}
          {type === "Cactus" && <Cactus stage={stage} />}
          {type === "Monstera" && <Monstera stage={stage} />}
          {type === "Rose" && <Rose stage={stage} />}
          {type === "Sunflower" && <Sunflower stage={stage} />}
          {type === "Orchid" && <Orchid stage={stage} />}
        </g>
        {/* Bloom sparkles */}
        {hasBloomed && !isDead && <BloomSparkles />}
      </svg>
    </div>
  );
}

function Pot() {
  return (
    <>
      {/* Pot body */}
      <path d="M38 130 L82 130 L88 155 L32 155 Z" fill="#b5541a" />
      {/* Pot rim */}
      <rect x="34" y="122" width="52" height="10" rx="4" fill="#d4692a" />
      {/* Pot shine */}
      <ellipse cx="50" cy="126" rx="8" ry="2.5" fill="rgba(255,255,255,0.15)" />
      {/* Soil */}
      <ellipse cx="60" cy="122" rx="22" ry="5" fill="#5a3a1a" />
      <ellipse cx="60" cy="121" rx="18" ry="3.5" fill="#6b4a22" />
    </>
  );
}

function Succulent({ stage }: { stage: number }) {
  const colors = { outer: "#7dc47d", mid: "#5aaa5a", inner: "#9dd49d", center: "#d4f7a0", pink: "#e8a0b8" };
  return (
    <>
      {/* Stage 1: tiny seedling, 3 leaves */}
      {stage >= 1 && (
        <g>
          <ellipse cx="0" cy="-8" rx="7" ry="10" fill={colors.mid} />
          <ellipse cx="-9" cy="-5" rx="6" ry="8" fill={colors.outer} transform="rotate(-25 -9 -5)" />
          <ellipse cx="9" cy="-5" rx="6" ry="8" fill={colors.outer} transform="rotate(25 9 -5)" />
          <ellipse cx="0" cy="-16" rx="3" ry="4" fill={colors.inner} />
        </g>
      )}
      {/* Stage 2: rosette with 6 leaves */}
      {stage >= 2 && (
        <g>
          {[0,60,120,180,240,300].map(angle => (
            <ellipse
              key={angle}
              cx={Math.sin(angle * Math.PI / 180) * 16}
              cy={-10 + Math.cos(angle * Math.PI / 180) * -10}
              rx="7" ry="11"
              fill={angle % 120 === 0 ? colors.outer : colors.mid}
              transform={`rotate(${angle} ${Math.sin(angle * Math.PI / 180) * 16} ${-10 + Math.cos(angle * Math.PI / 180) * -10})`}
            />
          ))}
          <circle cx="0" cy="-10" r="8" fill={colors.inner} />
          <circle cx="0" cy="-10" r="4" fill={colors.center} />
        </g>
      )}
      {/* Stage 3: taller rosette, 8 leaves */}
      {stage >= 3 && (
        <g transform="translate(0,-6)">
          {[0,45,90,135,180,225,270,315].map(angle => (
            <ellipse
              key={angle}
              cx={Math.sin(angle * Math.PI / 180) * 19}
              cy={-12 + Math.cos(angle * Math.PI / 180) * -12}
              rx="8" ry="13"
              fill={angle % 90 === 0 ? colors.mid : colors.outer}
              transform={`rotate(${angle} ${Math.sin(angle * Math.PI / 180) * 19} ${-12 + Math.cos(angle * Math.PI / 180) * -12})`}
            />
          ))}
          <circle cx="0" cy="-12" r="9" fill={colors.inner} />
          <circle cx="0" cy="-12" r="5" fill={colors.center} />
        </g>
      )}
      {/* Stage 4: chubby leaves, small offset rosette */}
      {stage >= 4 && (
        <g transform="translate(0,-20)">
          {[0,45,90,135,180,225,270,315].map(angle => (
            <ellipse
              key={angle}
              cx={Math.sin(angle * Math.PI / 180) * 22}
              cy={-14 + Math.cos(angle * Math.PI / 180) * -14}
              rx="9" ry="14"
              fill={angle % 45 === 0 ? colors.outer : colors.mid}
              transform={`rotate(${angle} ${Math.sin(angle * Math.PI / 180) * 22} ${-14 + Math.cos(angle * Math.PI / 180) * -14})`}
            />
          ))}
          <circle cx="0" cy="-14" r="10" fill={colors.inner} />
          <circle cx="0" cy="-14" r="5" fill={colors.center} />
        </g>
      )}
      {/* Stage 5: flower in center */}
      {stage >= 5 && (
        <g transform="translate(0,-46)">
          {[0,60,120,180,240,300].map(angle => (
            <ellipse
              key={angle}
              cx={Math.sin(angle * Math.PI / 180) * 8}
              cy={-6 + Math.cos(angle * Math.PI / 180) * -6}
              rx="5" ry="9"
              fill={colors.pink}
              transform={`rotate(${angle} ${Math.sin(angle * Math.PI / 180) * 8} ${-6 + Math.cos(angle * Math.PI / 180) * -6})`}
            />
          ))}
          <circle cx="0" cy="-6" r="5" fill="#f9d8e2" />
          <circle cx="0" cy="-6" r="2.5" fill="#e87fa8" />
        </g>
      )}
    </>
  );
}

function Cactus({ stage }: { stage: number }) {
  const g = "#3d8a3d";
  const lg = "#4faa4f";
  const s = "#e8e8e8";
  const spines = (cx: number, cy: number) => (
    <>
      <line x1={cx-6} y1={cy} x2={cx-11} y2={cy-4} stroke={s} strokeWidth="1.2" />
      <line x1={cx-6} y1={cy+5} x2={cx-12} y2={cy+2} stroke={s} strokeWidth="1.2" />
      <line x1={cx+6} y1={cy} x2={cx+11} y2={cy-4} stroke={s} strokeWidth="1.2" />
      <line x1={cx+6} y1={cy+5} x2={cx+12} y2={cy+2} stroke={s} strokeWidth="1.2" />
    </>
  );
  return (
    <>
      {stage >= 1 && (
        <>
          <rect x="-10" y="-22" width="20" height="22" rx="10" fill={g} />
          <line x1="-10" y1="-14" x2="-15" y2="-18" stroke={s} strokeWidth="1.2" />
          <line x1="10" y1="-14" x2="15" y2="-18" stroke={s} strokeWidth="1.2" />
        </>
      )}
      {stage >= 2 && (
        <>
          <rect x="-12" y="-48" width="24" height="28" rx="12" fill={lg} />
          {spines(-12, -38)}
          {spines(-12, -26)}
        </>
      )}
      {stage >= 3 && (
        <>
          {/* Left arm */}
          <path d="M-12,-36 Q-32,-36 -32,-22 L-24,-22 Q-24,-30 -12,-30Z" fill={g} />
          <rect x="-36" y="-36" width="12" height="18" rx="6" fill={lg} />
          <line x1="-30" y1="-32" x2="-37" y2="-36" stroke={s} strokeWidth="1.2" />
          <line x1="-30" y1="-25" x2="-37" y2="-28" stroke={s} strokeWidth="1.2" />
        </>
      )}
      {stage >= 4 && (
        <>
          {/* Right arm */}
          <path d="M12,-30 Q32,-30 32,-18 L24,-18 Q24,-24 12,-24Z" fill={g} />
          <rect x="24" y="-40" width="12" height="24" rx="6" fill={lg} />
          <line x1="30" y1="-36" x2="37" y2="-40" stroke={s} strokeWidth="1.2" />
          <line x1="30" y1="-28" x2="37" y2="-32" stroke={s} strokeWidth="1.2" />
          <rect x="-14" y="-60" width="28" height="14" rx="12" fill={g} />
        </>
      )}
      {stage >= 5 && (
        <>
          {/* Cactus flower on top */}
          {[0,45,90,135,180,225,270,315].map(angle => (
            <ellipse
              key={angle}
              cx={Math.sin(angle * Math.PI / 180) * 10 + 0}
              cy={-64 + Math.cos(angle * Math.PI / 180) * -8}
              rx="4" ry="7"
              fill={angle % 90 === 0 ? "#ff6b8a" : "#ff9aad"}
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="-64" r="5" fill="#ffd966" />
        </>
      )}
    </>
  );
}

function Monstera({ stage }: { stage: number }) {
  const dg = "#2d7a2d";
  const lg = "#4aaa4a";
  const vein = "#236623";
  function Leaf({ cx, cy, w, h, angle }: { cx: number; cy: number; w: number; h: number; angle: number }) {
    return (
      <g transform={`translate(${cx},${cy}) rotate(${angle})`}>
        {/* Main leaf blob */}
        <ellipse cx="0" cy={-h/2} rx={w} ry={h/2} fill={lg} />
        {/* Splits */}
        <ellipse cx={-w*0.5} cy={-h*0.3} rx={w*0.2} ry={h*0.15} fill={dg} />
        <ellipse cx={w*0.5} cy={-h*0.3} rx={w*0.2} ry={h*0.15} fill={dg} />
        <ellipse cx={-w*0.3} cy={-h*0.6} rx={w*0.15} ry={h*0.12} fill={dg} />
        <ellipse cx={w*0.3} cy={-h*0.6} rx={w*0.15} ry={h*0.12} fill={dg} />
        {/* Mid vein */}
        <line x1="0" y1="0" x2="0" y2={-h} stroke={vein} strokeWidth="1.5" />
      </g>
    );
  }
  return (
    <>
      {/* Stem */}
      {stage >= 1 && <line x1="0" y1="0" x2="0" y2={-(stage * 12 + 8)} stroke={dg} strokeWidth="4" strokeLinecap="round" />}
      {stage >= 1 && <Leaf cx={-8} cy={-14} w={12} h={16} angle={-30} />}
      {stage >= 2 && <Leaf cx={10} cy={-22} w={15} h={20} angle={25} />}
      {stage >= 3 && <Leaf cx={-14} cy={-34} w={18} h={24} angle={-35} />}
      {stage >= 4 && <Leaf cx={12} cy={-44} w={22} h={30} angle={30} />}
      {stage >= 5 && (
        <>
          <Leaf cx={-16} cy={-56} w={24} h={34} angle={-28} />
          {/* Aerial roots */}
          <line x1="-4" y1="-20" x2="-4" y2="2" stroke={dg} strokeWidth="1.5" strokeDasharray="3,2" />
          <line x1="6" y1="-30" x2="6" y2="2" stroke={dg} strokeWidth="1.5" strokeDasharray="3,2" />
        </>
      )}
    </>
  );
}

function Rose({ stage }: { stage: number }) {
  const stem = "#2d6a1e";
  const leaf = "#3a8a28";
  const petals = ["#d42d2d", "#e84040", "#c01818", "#f55555", "#b01010"];
  function Leaf2({ cx, cy, flip }: { cx: number; cy: number; flip?: boolean }) {
    return (
      <g transform={`translate(${cx},${cy}) scale(${flip ? -1 : 1},1)`}>
        <path d="M0,0 Q16,-4 18,-18 Q8,-8 0,0" fill={leaf} />
        <line x1="0" y1="0" x2="12" y2="-12" stroke={stem} strokeWidth="0.8" />
      </g>
    );
  }
  return (
    <>
      {stage >= 1 && (
        <>
          <path d="M0,0 Q-2,-14 0,-28" stroke={stem} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="0" cy="-28" rx="5" ry="6" fill="#5aaa3a" />
        </>
      )}
      {stage >= 2 && (
        <>
          <path d="M0,0 Q2,-18 0,-40" stroke={stem} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <Leaf2 cx={-2} cy={-18} />
          <Leaf2 cx={2} cy={-26} flip />
        </>
      )}
      {stage >= 3 && (
        <>
          <path d="M0,0 Q-2,-22 0,-54" stroke={stem} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <Leaf2 cx={-2} cy={-30} />
          <Leaf2 cx={2} cy={-40} flip />
          {/* Bud */}
          <ellipse cx="0" cy="-56" rx="6" ry="8" fill={petals[0]} />
          <path d="M-6,-56 Q0,-70 6,-56 Z" fill={petals[1]} />
        </>
      )}
      {stage >= 4 && (
        <>
          {/* Half open rose */}
          <g transform="translate(0,-58)">
            {[0,72,144,216,288].map((a,i) => (
              <ellipse
                key={a}
                cx={Math.sin(a*Math.PI/180)*9}
                cy={-7+Math.cos(a*Math.PI/180)*-9}
                rx="8" ry="12"
                fill={petals[i%petals.length]}
                transform={`rotate(${a})`}
              />
            ))}
            <circle cx="0" cy="-7" r="7" fill={petals[1]} />
            <circle cx="0" cy="-7" r="4" fill={petals[4]} />
          </g>
        </>
      )}
      {stage >= 5 && (
        <>
          {/* Full bloom */}
          <g transform="translate(0,-64)">
            {[0,40,80,120,160,200,240,280,320].map((a,i) => (
              <ellipse
                key={a}
                cx={Math.sin(a*Math.PI/180)*13}
                cy={-9+Math.cos(a*Math.PI/180)*-9}
                rx="10" ry="14"
                fill={petals[i%petals.length]}
                transform={`rotate(${a})`}
              />
            ))}
            {[0,60,120,180,240,300].map((a,i) => (
              <ellipse
                key={`i${a}`}
                cx={Math.sin(a*Math.PI/180)*7}
                cy={-9+Math.cos(a*Math.PI/180)*-7}
                rx="6" ry="9"
                fill={petals[(i+1)%petals.length]}
                transform={`rotate(${a})`}
              />
            ))}
            <circle cx="0" cy="-9" r="6" fill="#ffd966" />
          </g>
        </>
      )}
    </>
  );
}

function Sunflower({ stage }: { stage: number }) {
  const stem = "#4a8a20";
  const leafColor = "#3d7a1a";
  function Leaf3({ cx, cy, flip }: { cx: number; cy: number; flip?: boolean }) {
    return (
      <g transform={`translate(${cx},${cy}) scale(${flip ? -1 : 1},1)`}>
        <path d="M0,0 Q20,-8 22,-26 Q8,-10 0,0" fill={leafColor} />
      </g>
    );
  }
  const headY = -(stage * 12 + 18);
  return (
    <>
      {stage >= 1 && (
        <path d="M0,0 L0,-24" stroke={stem} strokeWidth="4" strokeLinecap="round" />
      )}
      {stage >= 2 && (
        <>
          <path d={`M0,0 L0,${headY}`} stroke={stem} strokeWidth="4.5" strokeLinecap="round" />
          <Leaf3 cx={-2} cy={-18} />
        </>
      )}
      {stage >= 3 && (
        <>
          <Leaf3 cx={2} cy={-32} flip />
          <Leaf3 cx={-2} cy={-44} />
        </>
      )}
      {stage >= 4 && (
        <>
          <Leaf3 cx={2} cy={-54} flip />
          {/* Head */}
          {[0,30,60,90,120,150,180,210,240,270,300,330].map(a => (
            <ellipse
              key={a}
              cx={Math.sin(a*Math.PI/180)*18 + 0}
              cy={headY + Math.cos(a*Math.PI/180)*-18}
              rx="6" ry="12"
              fill="#f5c500"
              transform={`rotate(${a} 0 ${headY})`}
            />
          ))}
          <circle cx="0" cy={headY} r="14" fill="#5a2800" />
          <circle cx="0" cy={headY} r="10" fill="#3d1a00" />
        </>
      )}
      {stage >= 5 && (
        <>
          {/* Seed dots on disk */}
          {[-4,-1,2,5].map(dx => [-4,-1,2,5].map(dy => (
            <circle key={`${dx},${dy}`} cx={dx} cy={headY+dy} r="1.2" fill="#8b4500" />
          )))}
          {/* Second smaller flower */}
          {[0,60,120,180,240,300].map(a => (
            <ellipse
              key={`s${a}`}
              cx={Math.sin(a*Math.PI/180)*12 + 24}
              cy={headY+8 + Math.cos(a*Math.PI/180)*-12}
              rx="4" ry="8"
              fill="#f5c500"
              transform={`rotate(${a} 24 ${headY+8})`}
            />
          ))}
          <circle cx="24" cy={headY+8} r="8" fill="#5a2800" />
        </>
      )}
    </>
  );
}

function Orchid({ stage }: { stage: number }) {
  const stem = "#5a9a2a";
  const leafC = "#4a8a22";
  const petalC1 = "#c060d0";
  const petalC2 = "#e090f0";
  const petalC3 = "#a030b0";
  function OLeaf({ cx, cy, flip }: { cx: number; cy: number; flip?: boolean }) {
    return (
      <g transform={`translate(${cx},${cy}) scale(${flip ? -1 : 1},1)`}>
        <ellipse cx="14" cy="-8" rx="15" ry="8" fill={leafC} transform="rotate(-20 14 -8)" />
        <line x1="0" y1="0" x2="24" y2="-14" stroke={stem} strokeWidth="1" />
      </g>
    );
  }
  function Flower({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
    return (
      <g transform={`translate(${cx},${cy}) scale(${scale})`}>
        {/* 3 back petals */}
        <ellipse cx="-10" cy="-4" rx="8" ry="14" fill={petalC2} transform="rotate(-40 -10 -4)" />
        <ellipse cx="10" cy="-4" rx="8" ry="14" fill={petalC2} transform="rotate(40 10 -4)" />
        <ellipse cx="0" cy="-14" rx="8" ry="14" fill={petalC2} />
        {/* 2 side petals */}
        <ellipse cx="-14" cy="4" rx="12" ry="6" fill={petalC1} transform="rotate(-10 -14 4)" />
        <ellipse cx="14" cy="4" rx="12" ry="6" fill={petalC1} transform="rotate(10 14 4)" />
        {/* Lip */}
        <path d="M-6,4 Q0,16 6,4 Q2,6 0,8 Q-2,6 -6,4Z" fill={petalC3} />
        <circle cx="0" cy="0" r="4" fill="#fff6c0" />
        <circle cx="0" cy="0" r="2" fill="#e0c020" />
      </g>
    );
  }
  return (
    <>
      {stage >= 1 && (
        <>
          <path d="M0,0 Q4,-16 0,-30" stroke={stem} strokeWidth="3" fill="none" strokeLinecap="round" />
          <OLeaf cx={-2} cy={-8} />
        </>
      )}
      {stage >= 2 && (
        <>
          <path d="M0,0 Q-4,-24 0,-52" stroke={stem} strokeWidth="3" fill="none" strokeLinecap="round" />
          <OLeaf cx={2} cy={-20} flip />
          <OLeaf cx={-2} cy={-34} />
        </>
      )}
      {stage >= 3 && (
        <>
          {/* Arching flower spike */}
          <path d="M0,-50 Q14,-58 12,-68" stroke={stem} strokeWidth="2" fill="none" />
          <Flower cx={12} cy={-68} scale={0.7} />
        </>
      )}
      {stage >= 4 && (
        <>
          <path d="M0,-50 Q-14,-62 -10,-76" stroke={stem} strokeWidth="2" fill="none" />
          <Flower cx={-10} cy={-76} scale={0.85} />
          <Flower cx={12} cy={-68} />
        </>
      )}
      {stage >= 5 && (
        <>
          <Flower cx={-10} cy={-76} />
          <Flower cx={12} cy={-68} />
          <path d="M0,-50 Q18,-72 14,-88" stroke={stem} strokeWidth="2" fill="none" />
          <Flower cx={14} cy={-88} scale={0.9} />
          <Flower cx={0} cy={-96} scale={0.75} />
        </>
      )}
    </>
  );
}

function BloomSparkles() {
  const sparks = [
    { cx: 30, cy: 30, r: 3, c: "#ffd966" },
    { cx: 90, cy: 20, r: 2.5, c: "#ff9f50" },
    { cx: 15, cy: 55, r: 2, c: "#fff" },
    { cx: 105, cy: 60, r: 3, c: "#ffd966" },
    { cx: 60, cy: 10, r: 2, c: "#ff9f50" },
    { cx: 45, cy: 35, r: 1.5, c: "#fff" },
    { cx: 75, cy: 40, r: 1.5, c: "#ffd966" },
  ];
  return (
    <g>
      {sparks.map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill={s.c} opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.2;0.9" dur={`${1.2 + i * 0.3}s`} repeatCount="indefinite" />
          <animate attributeName="r" values={`${s.r};${s.r * 1.8};${s.r}`} dur={`${1.5 + i * 0.2}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </g>
  );
}
