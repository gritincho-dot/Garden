import { motion, AnimatePresence } from "framer-motion";
import { Weather } from "@/lib/game-types";

interface Props { weather: Weather; weatherTicksLeft: number; }

export function WeatherOverlay({ weather, weatherTicksLeft }: Props) {
  return (
    <AnimatePresence>
      {weather !== "none" && (
        <motion.div
          key={weather}
          className="absolute inset-0 pointer-events-none overflow-hidden z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
        >
          {weather === "rain"      && <RainLayer />}
          {weather === "sunshine"  && <SunshineLayer />}
          {weather === "frost"     && <FrostLayer />}
          {weather === "storm"     && <StormLayer />}
          {weather === "moonlight" && <MoonlightLayer />}
          {/* Weather duration badge */}
          <WeatherBadge weather={weather} ticks={weatherTicksLeft} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Rain ── */
function RainLayer() {
  const drops = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: `${(i * 4.7 + 2) % 100}%`,
    height: `${40 + (i * 13) % 50}px`,
    delay: `${(i * 0.18) % 2.2}s`,
    duration: `${0.7 + (i * 0.07) % 0.5}s`,
    opacity: 0.3 + (i * 0.03) % 0.35,
  }));
  return (
    <>
      {/* Blue tint overlay */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(180deg, rgba(30,58,120,0.12) 0%, rgba(30,58,120,0.05) 100%)"
      }} />
      {drops.map(d => (
        <div
          key={d.id}
          className="rain-drop"
          style={{
            left: d.left, top: 0,
            height: d.height,
            opacity: d.opacity,
            animationDuration: d.duration,
            animationDelay: d.delay,
          }}
        />
      ))}
    </>
  );
}

/* ── Sunshine ── */
function SunshineLayer() {
  const rays = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    rotation: -55 + i * 7,
    delay: `${i * 0.4}s`,
    duration: `${2.5 + i * 0.3}s`,
    width: `${60 + i * 12}vw`,
    height: `${40 + i * 8}vh`,
  }));
  return (
    <>
      {/* Warm glow overlay */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse at 80% 0%, rgba(251,191,36,0.13) 0%, rgba(249,115,22,0.05) 40%, transparent 70%)"
      }} />
      {/* Sun orb */}
      <div className="absolute" style={{ top: -20, right: -20, width: 80, height: 80, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(251,191,36,0.5) 0%, rgba(251,191,36,0) 70%)"
      }} />
      {rays.map(r => (
        <div
          key={r.id}
          className="sun-ray"
          style={{
            top: 0, right: 0,
            width: r.width, height: r.height,
            transform: `rotate(${r.rotation}deg)`,
            transformOrigin: "top right",
            animationDuration: r.duration,
            animationDelay: r.delay,
          }}
        />
      ))}
      {/* Floating dust motes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`mote-${i}`}
          className="absolute rounded-full"
          style={{ width: 3, height: 3, background: "rgba(251,191,36,0.5)", left: `${15 + i * 15}%`, top: "30%" }}
          animate={{ y: [-8, 8, -8], x: [0, 4, -4, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3 + i * 0.5, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </>
  );
}

/* ── Frost ── */
function FrostLayer() {
  const flakes = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${(i * 8.7 + 3) % 100}%`,
    delay: `${(i * 0.35) % 3}s`,
    duration: `${2.5 + (i * 0.3) % 2}s`,
    char: ["❄", "✦", "✧", "❅"][i % 4],
    size: `${10 + (i * 2) % 8}px`,
  }));
  return (
    <>
      {/* Icy blue overlay */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(180deg, rgba(186,230,253,0.08) 0%, rgba(147,197,253,0.04) 100%)"
      }} />
      {/* Corner frost vignette */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse at 0% 0%, rgba(186,230,253,0.16) 0%, transparent 40%), radial-gradient(ellipse at 100% 100%, rgba(186,230,253,0.12) 0%, transparent 40%)"
      }} />
      {flakes.map(f => (
        <div
          key={f.id}
          className="snow-flake"
          style={{
            left: f.left, top: 0,
            fontSize: f.size,
            color: "rgba(186,230,253,0.75)",
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        >
          {f.char}
        </div>
      ))}
    </>
  );
}

/* ── Storm ── */
function StormLayer() {
  const drops = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    left: `${(i * 2.9 + 1) % 100}%`,
    height: `${50 + (i * 9) % 40}px`,
    delay: `${(i * 0.1) % 1.5}s`,
    duration: `${0.45 + (i * 0.04) % 0.3}s`,
  }));
  return (
    <>
      {/* Dark storm overlay */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.2) 100%)"
      }} />
      {drops.map(d => (
        <div
          key={d.id}
          className="rain-drop"
          style={{
            left: d.left, top: 0, height: d.height,
            opacity: 0.5 + (d.id * 0.01) % 0.3,
            background: "linear-gradient(to bottom, transparent, rgba(147,197,253,0.8))",
            animationDuration: d.duration,
            animationDelay: d.delay,
          }}
        />
      ))}
    </>
  );
}

/* ── Moonlight ── */
function MoonlightLayer() {
  return (
    <>
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse at 60% 0%, rgba(196,210,255,0.09) 0%, rgba(100,120,200,0.04) 50%, transparent 80%)"
      }} />
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 2, height: 2,
            background: "rgba(196,210,255,0.65)",
            left: `${10 + i * 12}%`, top: `${10 + (i * 7) % 50}%`
          }}
          animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.3, 0.8] }}
          transition={{ duration: 2.5 + i * 0.4, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </>
  );
}

/* ── Weather badge ── */
const WEATHER_DISPLAY: Record<Weather, { icon: string; label: string; color: string }> = {
  none:      { icon: "", label: "", color: "" },
  rain:      { icon: "🌧", label: "Rain", color: "#60a5fa" },
  sunshine:  { icon: "☀️", label: "Sunny", color: "#fbbf24" },
  frost:     { icon: "❄️", label: "Frost", color: "#bae6fd" },
  storm:     { icon: "⛈", label: "Storm", color: "#a78bfa" },
  moonlight: { icon: "🌙", label: "Moonlight", color: "#c4d2ff" },
};

function WeatherBadge({ weather, ticks }: { weather: Weather; ticks: number }) {
  const d = WEATHER_DISPLAY[weather];
  if (!d.label) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-semibold"
      style={{
        background: `${d.color}22`,
        border: `1px solid ${d.color}55`,
        color: d.color,
        backdropFilter: "blur(4px)",
      }}
    >
      <span>{d.icon}</span>
      <span>{d.label}</span>
      <span style={{ opacity: 0.6 }}>{ticks}s</span>
    </motion.div>
  );
}
