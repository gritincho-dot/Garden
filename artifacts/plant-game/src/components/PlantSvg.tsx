import { PlantColorPalette, SvgFamily } from "@/lib/game-types";
import { PLANTS } from "@/lib/game-data";

interface PlantSvgProps {
  type: string;
  stage: number;
  isDead?: boolean;
  hasBloomed?: boolean;
  size?: number;
}

export function PlantSvg({ type, stage, isDead, hasBloomed, size = 120 }: PlantSvgProps) {
  const def = PLANTS[type];
  const palette = def?.palette ?? { leaf: "#4aaa4a", leaf2: "#2d7a2d", stem: "#5a3a1a", flower: "#ff8aad", accent: "#d4f7a0" };
  const family: SvgFamily = def?.svgFamily ?? "rosette";

  const filter = isDead ? "saturate(0) brightness(0.5)" : undefined;
  const cls = isDead ? "wilt-anim" : (!hasBloomed ? "plant-sway" : "");

  return (
    <div className={cls} style={{ display: "inline-block", filter }}>
      <svg width={size} height={size * 1.4} viewBox="0 0 120 168" xmlns="http://www.w3.org/2000/svg">
        <Pot />
        <g transform="translate(60, 112)">
          {family === "rosette"       && <Rosette stage={stage} p={palette} />}
          {family === "cactus-tall"   && <CactusTall stage={stage} p={palette} />}
          {family === "cactus-barrel" && <CactusBarrel stage={stage} p={palette} />}
          {family === "broad-leaf"    && <BroadLeaf stage={stage} p={palette} />}
          {family === "sword"         && <Sword stage={stage} p={palette} />}
          {family === "flower-rose"   && <FlowerRose stage={stage} p={palette} />}
          {family === "flower-round"  && <FlowerRound stage={stage} p={palette} />}
          {family === "orchid"        && <Orchid stage={stage} p={palette} />}
          {family === "vine"          && <Vine stage={stage} p={palette} />}
          {family === "fern"          && <Fern stage={stage} p={palette} />}
          {family === "tree"          && <Tree stage={stage} p={palette} />}
          {family === "shrub"         && <Shrub stage={stage} p={palette} />}
          {family === "aquatic"       && <Aquatic stage={stage} p={palette} />}
        </g>
        {hasBloomed && !isDead && <BloomSparkles color={palette.flower} />}
      </svg>
    </div>
  );
}

// ─── Shared pot ──────────────────────────────────────────────────────────────
function Pot() {
  return (
    <>
      <path d="M38 130 L82 130 L88 155 L32 155 Z" fill="#b5541a" />
      <rect x="34" y="122" width="52" height="10" rx="4" fill="#d4692a" />
      <ellipse cx="50" cy="126" rx="8" ry="2.5" fill="rgba(255,255,255,0.15)" />
      <ellipse cx="60" cy="122" rx="22" ry="5" fill="#5a3a1a" />
      <ellipse cx="60" cy="121" rx="18" ry="3.5" fill="#6b4a22" />
    </>
  );
}

// ─── Rosette (succulents) ────────────────────────────────────────────────────
function Rosette({ stage, p }: { stage: number; p: PlantColorPalette }) {
  const petals = (n: number, rx: number, ry: number, r: number, offset: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 360 + offset;
      const cx = Math.sin(a * Math.PI / 180) * r;
      const cy = -10 + Math.cos(a * Math.PI / 180) * -r;
      return <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
        fill={i % 2 === 0 ? p.leaf : p.leaf2}
        transform={`rotate(${a} ${cx} ${cy})`} />;
    });
  return (
    <>
      {stage >= 1 && (
        <g>
          <ellipse cx="0" cy="-8" rx="7" ry="10" fill={p.leaf2} />
          <ellipse cx="-9" cy="-5" rx="6" ry="8" fill={p.leaf} transform="rotate(-25 -9 -5)" />
          <ellipse cx="9" cy="-5" rx="6" ry="8" fill={p.leaf} transform="rotate(25 9 -5)" />
        </g>
      )}
      {stage >= 2 && (
        <g>{petals(6, 7, 11, 14, 0)}<circle cx="0" cy="-10" r="7" fill={p.leaf} /><circle cx="0" cy="-10" r="3" fill={p.accent} /></g>
      )}
      {stage >= 3 && (
        <g transform="translate(0,-6)">{petals(8, 8, 13, 18, 22)}<circle cx="0" cy="-12" r="8" fill={p.leaf2} /><circle cx="0" cy="-12" r="4" fill={p.accent} /></g>
      )}
      {stage >= 4 && (
        <g transform="translate(0,-20)">{petals(8, 9, 14, 22, 0)}<circle cx="0" cy="-14" r="10" fill={p.leaf} /><circle cx="0" cy="-14" r="5" fill={p.accent} /></g>
      )}
      {stage >= 5 && (
        <g transform="translate(0,-46)">
          {[0,60,120,180,240,300].map(a => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*8} cy={-6+Math.cos(a*Math.PI/180)*-6}
              rx="5" ry="9" fill={p.flower}
              transform={`rotate(${a} ${Math.sin(a*Math.PI/180)*8} ${-6+Math.cos(a*Math.PI/180)*-6})`} />
          ))}
          <circle cx="0" cy="-6" r="5" fill={p.accent} />
          <circle cx="0" cy="-6" r="2.5" fill={p.flower} />
        </g>
      )}
    </>
  );
}

// ─── Tall cactus ─────────────────────────────────────────────────────────────
function CactusTall({ stage, p }: { stage: number; p: PlantColorPalette }) {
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
      {stage >= 1 && <><rect x="-10" y="-22" width="20" height="22" rx="10" fill={p.leaf} /><line x1="-10" y1="-14" x2="-15" y2="-18" stroke={s} strokeWidth="1.2" /><line x1="10" y1="-14" x2="15" y2="-18" stroke={s} strokeWidth="1.2" /></>}
      {stage >= 2 && <><rect x="-12" y="-48" width="24" height="28" rx="12" fill={p.leaf2} />{spines(-12,-38)}{spines(-12,-26)}</>}
      {stage >= 3 && <><path d="M-12,-36 Q-32,-36 -32,-22 L-24,-22 Q-24,-30 -12,-30Z" fill={p.leaf} /><rect x="-36" y="-36" width="12" height="18" rx="6" fill={p.leaf2} /></>}
      {stage >= 4 && <><path d="M12,-30 Q32,-30 32,-18 L24,-18 Q24,-24 12,-24Z" fill={p.leaf} /><rect x="24" y="-40" width="12" height="24" rx="6" fill={p.leaf2} /><rect x="-14" y="-60" width="28" height="14" rx="12" fill={p.leaf} /></>}
      {stage >= 5 && (
        <g>
          {[0,45,90,135,180,225,270,315].map(a => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*10} cy={-64+Math.cos(a*Math.PI/180)*-8}
              rx="4" ry="7" fill={p.flower} transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="-64" r="5" fill={p.accent} />
        </g>
      )}
    </>
  );
}

// ─── Barrel cactus ───────────────────────────────────────────────────────────
function CactusBarrel({ stage, p }: { stage: number; p: PlantColorPalette }) {
  const s = "#e8e8e8";
  const sizes = [0, 12, 18, 24, 30, 34];
  const w = sizes[Math.min(stage, 5)];
  const h = w * 1.3;
  return (
    <>
      {stage >= 1 && (
        <>
          <ellipse cx="0" cy={-h/2} rx={w} ry={h/2} fill={p.leaf} />
          {Array.from({ length: Math.min(stage+3, 8) }, (_, i) => {
            const a = (i / Math.min(stage+3, 8)) * 360;
            const bx = Math.sin(a*Math.PI/180) * w * 0.85;
            const by = -h/2 + Math.cos(a*Math.PI/180) * h * 0.4;
            return (
              <g key={i}>
                <line x1={bx} y1={by} x2={bx + Math.sin(a*Math.PI/180)*8} y2={by - 4} stroke={s} strokeWidth="1.5" />
              </g>
            );
          })}
          {/* Vertical ribs */}
          {Array.from({ length: Math.min(stage+4, 8) }, (_, i) => {
            const a = (i / Math.min(stage+4, 8)) * 360;
            const x = Math.sin(a*Math.PI/180) * w * 0.7;
            return <line key={i} x1={x} y1={-2} x2={x*0.9} y2={-(h-2)} stroke={p.leaf2} strokeWidth="1" opacity="0.5" />;
          })}
        </>
      )}
      {stage >= 5 && (
        <g transform={`translate(0, ${-h - 4})`}>
          {[0,60,120,180,240,300].map(a => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*8} cy={-6+Math.cos(a*Math.PI/180)*-6}
              rx="5" ry="8" fill={p.flower} transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="-6" r="5" fill={p.accent} />
        </g>
      )}
    </>
  );
}

// ─── Broad leaf (monstera-style) ─────────────────────────────────────────────
function BroadLeaf({ stage, p }: { stage: number; p: PlantColorPalette }) {
  function Leaf({ cx, cy, w, h, angle }: { cx: number; cy: number; w: number; h: number; angle: number }) {
    return (
      <g transform={`translate(${cx},${cy}) rotate(${angle})`}>
        <ellipse cx="0" cy={-h/2} rx={w} ry={h/2} fill={p.leaf} />
        <ellipse cx={-w*0.45} cy={-h*0.3} rx={w*0.18} ry={h*0.14} fill={p.leaf2} />
        <ellipse cx={w*0.45} cy={-h*0.3} rx={w*0.18} ry={h*0.14} fill={p.leaf2} />
        <line x1="0" y1="0" x2="0" y2={-h} stroke={p.stem} strokeWidth="1.5" />
      </g>
    );
  }
  return (
    <>
      {stage >= 1 && <line x1="0" y1="0" x2="0" y2={-(stage * 12 + 8)} stroke={p.stem} strokeWidth="4" strokeLinecap="round" />}
      {stage >= 1 && <Leaf cx={-8} cy={-14} w={12} h={16} angle={-30} />}
      {stage >= 2 && <Leaf cx={10} cy={-22} w={15} h={20} angle={25} />}
      {stage >= 3 && <Leaf cx={-14} cy={-34} w={18} h={24} angle={-35} />}
      {stage >= 4 && <Leaf cx={12} cy={-44} w={22} h={30} angle={30} />}
      {stage >= 5 && <><Leaf cx={-16} cy={-56} w={24} h={34} angle={-28} /><line x1="-4" y1="-20" x2="-4" y2="2" stroke={p.stem} strokeWidth="1.5" strokeDasharray="3,2" /><line x1="6" y1="-30" x2="6" y2="2" stroke={p.stem} strokeWidth="1.5" strokeDasharray="3,2" /></>}
    </>
  );
}

// ─── Sword leaves (snake plant, agave, iris) ─────────────────────────────────
function Sword({ stage, p }: { stage: number; p: PlantColorPalette }) {
  const swords = [
    { cx: 0,    h: 22, w: 5,  a: 0   },
    { cx: -10,  h: 30, w: 5,  a: -18 },
    { cx: 10,   h: 28, w: 5,  a: 18  },
    { cx: -18,  h: 38, w: 6,  a: -28 },
    { cx: 18,   h: 36, w: 6,  a: 28  },
    { cx: -6,   h: 48, w: 5,  a: -8  },
    { cx: 6,    h: 44, w: 5,  a: 8   },
  ];
  return (
    <>
      {swords.slice(0, Math.min(stage * 2, 7)).map((s, i) => (
        <g key={i} transform={`translate(${s.cx}, 0) rotate(${s.a})`}>
          <ellipse cx="0" cy={-s.h/2} rx={s.w} ry={s.h/2} fill={i % 2 === 0 ? p.leaf : p.leaf2} />
          <line x1="0" y1="0" x2="0" y2={-s.h + 2} stroke={p.accent} strokeWidth="0.8" opacity="0.6" />
        </g>
      ))}
      {stage >= 5 && (
        <g transform="translate(0,-58)">
          {[0,72,144,216,288].map((a, i) => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*9} cy={-7+Math.cos(a*Math.PI/180)*-9}
              rx="7" ry="11" fill={p.flower} transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="-7" r="5" fill={p.accent} />
        </g>
      )}
    </>
  );
}

// ─── Flower on stem (rose-style) ─────────────────────────────────────────────
function FlowerRose({ stage, p }: { stage: number; p: PlantColorPalette }) {
  function Leaf2({ cx, cy, flip }: { cx: number; cy: number; flip?: boolean }) {
    return (
      <g transform={`translate(${cx},${cy}) scale(${flip ? -1 : 1},1)`}>
        <path d="M0,0 Q16,-4 18,-18 Q8,-8 0,0" fill={p.leaf} />
        <line x1="0" y1="0" x2="12" y2="-12" stroke={p.stem} strokeWidth="0.8" />
      </g>
    );
  }
  const pArray = [p.flower, p.leaf, p.flower, p.accent, p.flower];
  return (
    <>
      {stage >= 1 && <><path d={`M0,0 Q-2,-14 0,-28`} stroke={p.stem} strokeWidth="3.5" fill="none" strokeLinecap="round" /><ellipse cx="0" cy="-28" rx="5" ry="6" fill={p.leaf} /></>}
      {stage >= 2 && <><path d={`M0,0 Q2,-18 0,-40`} stroke={p.stem} strokeWidth="3.5" fill="none" strokeLinecap="round" /><Leaf2 cx={-2} cy={-18} /><Leaf2 cx={2} cy={-26} flip /></>}
      {stage >= 3 && <><path d={`M0,0 Q-2,-22 0,-54`} stroke={p.stem} strokeWidth="3.5" fill="none" strokeLinecap="round" /><Leaf2 cx={-2} cy={-30} /><Leaf2 cx={2} cy={-40} flip /><ellipse cx="0" cy="-56" rx="6" ry="8" fill={p.flower} /><path d="M-6,-56 Q0,-70 6,-56 Z" fill={p.leaf} /></>}
      {stage >= 4 && (
        <g transform="translate(0,-58)">
          {[0,72,144,216,288].map((a,i) => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*9} cy={-7+Math.cos(a*Math.PI/180)*-9} rx="8" ry="12" fill={pArray[i%pArray.length]} transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="-7" r="7" fill={p.flower} />
          <circle cx="0" cy="-7" r="4" fill={p.accent} />
        </g>
      )}
      {stage >= 5 && (
        <g transform="translate(0,-64)">
          {[0,40,80,120,160,200,240,280,320].map((a,i) => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*13} cy={-9+Math.cos(a*Math.PI/180)*-9} rx="10" ry="14" fill={pArray[i%pArray.length]} transform={`rotate(${a})`} />
          ))}
          {[0,60,120,180,240,300].map((a,i) => (
            <ellipse key={`i${a}`} cx={Math.sin(a*Math.PI/180)*7} cy={-9+Math.cos(a*Math.PI/180)*-7} rx="6" ry="9" fill={pArray[(i+1)%pArray.length]} transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="-9" r="6" fill={p.accent} />
        </g>
      )}
    </>
  );
}

// ─── Round flower (sunflower-style) ──────────────────────────────────────────
function FlowerRound({ stage, p }: { stage: number; p: PlantColorPalette }) {
  function Leaf3({ cx, cy, flip }: { cx: number; cy: number; flip?: boolean }) {
    return (
      <g transform={`translate(${cx},${cy}) scale(${flip ? -1 : 1},1)`}>
        <path d="M0,0 Q20,-8 22,-26 Q8,-10 0,0" fill={p.leaf} />
      </g>
    );
  }
  const headY = -(stage * 12 + 18);
  return (
    <>
      {stage >= 1 && <path d="M0,0 L0,-24" stroke={p.stem} strokeWidth="4" strokeLinecap="round" />}
      {stage >= 2 && <><path d={`M0,0 L0,${headY}`} stroke={p.stem} strokeWidth="4.5" strokeLinecap="round" /><Leaf3 cx={-2} cy={-18} /></>}
      {stage >= 3 && <><Leaf3 cx={2} cy={-32} flip /><Leaf3 cx={-2} cy={-44} /></>}
      {stage >= 4 && (
        <>
          <Leaf3 cx={2} cy={-54} flip />
          {[0,30,60,90,120,150,180,210,240,270,300,330].map(a => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*18} cy={headY+Math.cos(a*Math.PI/180)*-18}
              rx="6" ry="12" fill={p.flower} transform={`rotate(${a} 0 ${headY})`} />
          ))}
          <circle cx="0" cy={headY} r="14" fill={p.leaf2} />
          <circle cx="0" cy={headY} r="10" fill={p.stem} />
        </>
      )}
      {stage >= 5 && (
        <>
          {[-4,-1,2,5].map(dx => [-4,-1,2,5].map(dy => (
            <circle key={`${dx},${dy}`} cx={dx} cy={headY+dy} r="1.2" fill={p.accent} />
          )))}
          {[0,60,120,180,240,300].map(a => (
            <ellipse key={`s${a}`} cx={Math.sin(a*Math.PI/180)*12+24} cy={headY+8+Math.cos(a*Math.PI/180)*-12}
              rx="4" ry="8" fill={p.flower} transform={`rotate(${a} 24 ${headY+8})`} />
          ))}
          <circle cx="24" cy={headY+8} r="8" fill={p.leaf2} />
        </>
      )}
    </>
  );
}

// ─── Orchid ───────────────────────────────────────────────────────────────────
function Orchid({ stage, p }: { stage: number; p: PlantColorPalette }) {
  function OLeaf({ cx, cy, flip }: { cx: number; cy: number; flip?: boolean }) {
    return (
      <g transform={`translate(${cx},${cy}) scale(${flip ? -1 : 1},1)`}>
        <ellipse cx="14" cy="-8" rx="15" ry="8" fill={p.leaf} transform="rotate(-20 14 -8)" />
        <line x1="0" y1="0" x2="24" y2="-14" stroke={p.stem} strokeWidth="1" />
      </g>
    );
  }
  function Flower({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
    return (
      <g transform={`translate(${cx},${cy}) scale(${scale})`}>
        <ellipse cx="-10" cy="-4" rx="8" ry="14" fill={p.accent} transform="rotate(-40 -10 -4)" />
        <ellipse cx="10" cy="-4" rx="8" ry="14" fill={p.accent} transform="rotate(40 10 -4)" />
        <ellipse cx="0" cy="-14" rx="8" ry="14" fill={p.accent} />
        <ellipse cx="-14" cy="4" rx="12" ry="6" fill={p.flower} transform="rotate(-10 -14 4)" />
        <ellipse cx="14" cy="4" rx="12" ry="6" fill={p.flower} transform="rotate(10 14 4)" />
        <path d="M-6,4 Q0,16 6,4 Q2,6 0,8 Q-2,6 -6,4Z" fill={p.leaf2} />
        <circle cx="0" cy="0" r="4" fill="#fff6c0" />
        <circle cx="0" cy="0" r="2" fill={p.accent} />
      </g>
    );
  }
  return (
    <>
      {stage >= 1 && <><path d="M0,0 Q4,-16 0,-30" stroke={p.stem} strokeWidth="3" fill="none" strokeLinecap="round" /><OLeaf cx={-2} cy={-8} /></>}
      {stage >= 2 && <><path d="M0,0 Q-4,-24 0,-52" stroke={p.stem} strokeWidth="3" fill="none" strokeLinecap="round" /><OLeaf cx={2} cy={-20} flip /><OLeaf cx={-2} cy={-34} /></>}
      {stage >= 3 && <><path d="M0,-50 Q14,-58 12,-68" stroke={p.stem} strokeWidth="2" fill="none" /><Flower cx={12} cy={-68} scale={0.7} /></>}
      {stage >= 4 && <><path d="M0,-50 Q-14,-62 -10,-76" stroke={p.stem} strokeWidth="2" fill="none" /><Flower cx={-10} cy={-76} scale={0.85} /><Flower cx={12} cy={-68} /></>}
      {stage >= 5 && <><Flower cx={-10} cy={-76} /><Flower cx={12} cy={-68} /><path d="M0,-50 Q18,-72 14,-88" stroke={p.stem} strokeWidth="2" fill="none" /><Flower cx={14} cy={-88} scale={0.9} /><Flower cx={0} cy={-96} scale={0.75} /></>}
    </>
  );
}

// ─── Vine ─────────────────────────────────────────────────────────────────────
function Vine({ stage, p }: { stage: number; p: PlantColorPalette }) {
  function Leaf({ cx, cy, flip, s }: { cx: number; cy: number; flip?: boolean; s: number }) {
    return (
      <g transform={`translate(${cx},${cy}) scale(${flip ? -1 : 1},1) scale(${s})`}>
        <path d="M0,0 Q-12,-8 -10,-22 Q0,-12 8,-18 Q10,-8 0,0Z" fill={p.leaf} />
        <line x1="0" y1="0" x2="-6" y2="-14" stroke={p.stem} strokeWidth="0.8" />
      </g>
    );
  }
  return (
    <>
      {stage >= 1 && <><path d="M0,0 Q8,-12 4,-28" stroke={p.stem} strokeWidth="2.5" fill="none" strokeLinecap="round" /><Leaf cx={4} cy={-12} s={0.7} /></>}
      {stage >= 2 && <><path d="M4,-28 Q-6,-40 -2,-55" stroke={p.stem} strokeWidth="2.5" fill="none" strokeLinecap="round" /><Leaf cx={-4} cy={-40} flip s={0.9} /></>}
      {stage >= 3 && <><path d="M-2,-55 Q10,-65 6,-80" stroke={p.stem} strokeWidth="2.5" fill="none" strokeLinecap="round" /><Leaf cx={8} cy={-65} s={1} /></>}
      {stage >= 4 && (
        <>
          <path d="M6,-80 Q-8,-90 -4,-104" stroke={p.stem} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Leaf cx={-6} cy={-90} flip s={1.1} />
          <Leaf cx={12} cy={-75} s={0.8} />
        </>
      )}
      {stage >= 5 && (
        <>
          <path d="M-4,-104 Q8,-112 4,-122" stroke={p.stem} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Leaf cx={6} cy={-112} s={0.9} />
          {[0,72,144,216,288].map((a,i) => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*8} cy={-122+Math.cos(a*Math.PI/180)*-8}
              rx="6" ry="10" fill={p.flower} transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="-122" r="5" fill={p.accent} />
        </>
      )}
    </>
  );
}

// ─── Fern ────────────────────────────────────────────────────────────────────
function Fern({ stage, p }: { stage: number; p: PlantColorPalette }) {
  function Frond({ cx, cy, len, a }: { cx: number; cy: number; len: number; a: number }) {
    const pinnae = Math.floor(len / 8);
    return (
      <g transform={`translate(${cx},${cy}) rotate(${a})`}>
        <line x1="0" y1="0" x2="0" y2={-len} stroke={p.stem} strokeWidth="1.5" strokeLinecap="round" />
        {Array.from({ length: pinnae }, (_, i) => {
          const y = -(i + 1) * 8;
          const side = i % 2 === 0 ? 1 : -1;
          return (
            <g key={i}>
              <line x1="0" y1={y} x2={side * 10} y2={y - 4} stroke={p.leaf} strokeWidth="1.2" strokeLinecap="round" />
              <ellipse cx={side * 12} cy={y - 6} rx="4" ry="2.5" fill={p.leaf} transform={`rotate(${side * -30} ${side * 12} ${y - 6})`} />
            </g>
          );
        })}
      </g>
    );
  }
  const configs = [
    [{ cx: 0, cy: 0, len: 28, a: 0 }],
    [{ cx: -4, cy: 0, len: 34, a: -20 }, { cx: 4, cy: 0, len: 32, a: 20 }],
    [{ cx: -8, cy: -2, len: 40, a: -30 }, { cx: 0, cy: 0, len: 44, a: 0 }, { cx: 8, cy: -2, len: 38, a: 30 }],
    [{ cx: -12, cy: -2, len: 44, a: -38 }, { cx: -4, cy: 0, len: 50, a: -12 }, { cx: 4, cy: 0, len: 50, a: 12 }, { cx: 12, cy: -2, len: 44, a: 38 }],
    [{ cx: -14, cy: -2, len: 48, a: -44 }, { cx: -7, cy: 0, len: 56, a: -18 }, { cx: 0, cy: 0, len: 60, a: 0 }, { cx: 7, cy: 0, len: 56, a: 18 }, { cx: 14, cy: -2, len: 48, a: 44 }],
  ];
  return <>{configs[Math.min(stage - 1, 4)].map((f, i) => <Frond key={i} {...f} />)}</>;
}

// ─── Tree / bonsai ───────────────────────────────────────────────────────────
function Tree({ stage, p }: { stage: number; p: PlantColorPalette }) {
  const trunkH = [16, 26, 36, 44, 50];
  const th = trunkH[Math.min(stage - 1, 4)];
  const canopyR = [0, 0, 18, 24, 30];
  const cr = canopyR[Math.min(stage - 1, 4)];
  return (
    <>
      <rect x="-5" y={-th} width="10" height={th} rx="4" fill={p.stem} />
      {stage >= 2 && <rect x="-3" y={-th * 0.7} width="7" height={th * 0.5} rx="3" fill={p.stem} transform="rotate(-15)" />}
      {stage >= 3 && (
        <>
          <rect x="-3" y={-th * 0.5} width="7" height={th * 0.4} rx="3" fill={p.stem} transform="rotate(20)" />
          <ellipse cx="0" cy={-th - cr * 0.6} rx={cr} ry={cr * 0.75} fill={p.leaf} />
        </>
      )}
      {stage >= 4 && (
        <>
          <ellipse cx={-cr * 0.5} cy={-th - cr * 0.4} rx={cr * 0.75} ry={cr * 0.6} fill={p.leaf2} />
          <ellipse cx={cr * 0.5} cy={-th - cr * 0.45} rx={cr * 0.7} ry={cr * 0.55} fill={p.leaf} />
        </>
      )}
      {stage >= 5 && (
        <>
          <ellipse cx="0" cy={-th - cr} rx={cr * 1.1} ry={cr * 0.85} fill={p.leaf2} />
          {[0,60,120,180,240,300].map(a => (
            <circle key={a} cx={Math.sin(a*Math.PI/180) * cr * 0.6} cy={-th - cr * 0.7 + Math.cos(a*Math.PI/180) * cr * 0.3}
              r="4" fill={p.flower} opacity="0.9" />
          ))}
        </>
      )}
    </>
  );
}

// ─── Shrub (herbs, lavender, jade) ───────────────────────────────────────────
function Shrub({ stage, p }: { stage: number; p: PlantColorPalette }) {
  const branches = [
    [{ x: 0, h: 18, a: 0 }],
    [{ x: -6, h: 22, a: -15 }, { x: 6, h: 20, a: 15 }],
    [{ x: -10, h: 24, a: -22 }, { x: 0, h: 28, a: 0 }, { x: 10, h: 22, a: 22 }],
    [{ x: -14, h: 28, a: -30 }, { x: -5, h: 32, a: -10 }, { x: 5, h: 30, a: 10 }, { x: 14, h: 26, a: 30 }],
    [{ x: -16, h: 30, a: -35 }, { x: -8, h: 36, a: -14 }, { x: 0, h: 38, a: 0 }, { x: 8, h: 34, a: 14 }, { x: 16, h: 28, a: 35 }],
  ];
  const leafBalls = [4, 6, 8, 10, 12];
  const br = branches[Math.min(stage - 1, 4)];
  const lr = leafBalls[Math.min(stage - 1, 4)];
  return (
    <>
      {br.map((b, i) => (
        <g key={i} transform={`rotate(${b.a}) translate(${b.x},0)`}>
          <line x1="0" y1="0" x2="0" y2={-b.h} stroke={p.stem} strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="0" cy={-b.h - lr * 0.6} rx={lr} ry={lr * 0.7} fill={i % 2 === 0 ? p.leaf : p.leaf2} />
          {stage >= 4 && (
            <ellipse cx="0" cy={-b.h - lr} rx={lr * 0.6} ry={lr * 0.5} fill={p.flower} opacity="0.8" />
          )}
        </g>
      ))}
      {stage >= 5 && (
        <g transform={`translate(0,-${br[0].h + lr + 10})`}>
          {[0,60,120,180,240,300].map(a => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*8} cy={-6+Math.cos(a*Math.PI/180)*-6}
              rx="4" ry="7" fill={p.flower} transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="-6" r="4" fill={p.accent} />
        </g>
      )}
    </>
  );
}

// ─── Aquatic ─────────────────────────────────────────────────────────────────
function Aquatic({ stage, p }: { stage: number; p: PlantColorPalette }) {
  return (
    <>
      {/* Water surface line */}
      <line x1="-30" y1="0" x2="30" y2="0" stroke="rgba(96,165,250,0.4)" strokeWidth="1.5" />
      {stage >= 1 && <ellipse cx="0" cy="-2" rx="12" ry="8" fill={p.leaf} />}
      {stage >= 2 && (
        <>
          <ellipse cx="14" cy="-3" rx="14" ry="9" fill={p.leaf2} />
          <ellipse cx="-12" cy="-2" rx="12" ry="8" fill={p.leaf} />
        </>
      )}
      {stage >= 3 && (
        <>
          <ellipse cx="0" cy="-4" rx="18" ry="12" fill={p.leaf} />
          <ellipse cx="20" cy="-2" rx="14" ry="9" fill={p.leaf2} />
          <ellipse cx="-18" cy="-3" rx="14" ry="9" fill={p.leaf2} />
        </>
      )}
      {stage >= 4 && (
        <>
          <ellipse cx="0" cy="-5" rx="22" ry="14" fill={p.leaf} />
          <line x1="0" y1="0" x2="0" y2="-28" stroke={p.stem} strokeWidth="2" strokeDasharray="4,2" opacity="0.6" />
          {[0,72,144,216,288].map((a,i) => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*10} cy={-28+Math.cos(a*Math.PI/180)*-10}
              rx="8" ry="12" fill={p.flower} transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="-28" r="7" fill={p.accent} />
        </>
      )}
      {stage >= 5 && (
        <>
          <line x1="14" y1="0" x2="14" y2="-24" stroke={p.stem} strokeWidth="1.5" strokeDasharray="3,2" opacity="0.5" />
          {[0,60,120,180,240,300].map(a => (
            <ellipse key={a} cx={Math.sin(a*Math.PI/180)*8+14} cy={-24+Math.cos(a*Math.PI/180)*-8}
              rx="5" ry="8" fill={p.flower} opacity="0.75" transform={`rotate(${a} 14 -24`} />
          ))}
          <circle cx="14" cy="-24" r="5" fill={p.accent} />
        </>
      )}
    </>
  );
}

// ─── Bloom sparkles ──────────────────────────────────────────────────────────
function BloomSparkles({ color }: { color: string }) {
  const sparks = [
    { cx: 30, cy: 30, r: 3 }, { cx: 90, cy: 20, r: 2.5 }, { cx: 15, cy: 55, r: 2 },
    { cx: 105, cy: 60, r: 3 }, { cx: 60, cy: 10, r: 2 }, { cx: 45, cy: 35, r: 1.5 },
    { cx: 75, cy: 40, r: 1.5 },
  ];
  return (
    <g>
      {sparks.map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill={i % 2 === 0 ? color : "#fff"} opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.2;0.9" dur={`${1.2 + i * 0.3}s`} repeatCount="indefinite" />
          <animate attributeName="r" values={`${s.r};${s.r * 1.8};${s.r}`} dur={`${1.5 + i * 0.2}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </g>
  );
}
