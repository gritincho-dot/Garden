import { CardDef, HandResult, PokerHandType, Suit, Weather } from "./game-types";

export function detectHand(selected: CardDef[]): HandResult | null {
  const n = selected.length;
  if (n === 0) return null;

  const idCounts: Record<string, number> = {};
  for (const c of selected) idCounts[c.id] = (idCounts[c.id] ?? 0) + 1;
  const freqs = Object.values(idCounts).sort((a, b) => b - a);

  const suitCounts: Record<string, number> = {};
  for (const c of selected) suitCounts[c.suit] = (suitCounts[c.suit] ?? 0) + 1;
  const allSameSuit = Object.keys(suitCounts).length === 1;
  const dominantSuit = Object.entries(suitCounts).sort((a, b) => b[1] - a[1])[0][0] as Suit;

  const vals = selected.map(c => c.value).sort((a, b) => a - b);
  const uniqueVals = [...new Set(vals)];
  const isStraight = n === 5 && uniqueVals.length === 5 && vals[4] - vals[0] === 4;

  let type: PokerHandType;

  if (n === 5 && allSameSuit && isStraight)      type = "straight-flush";
  else if (n >= 4 && freqs[0] === 4)              type = "four-of-a-kind";
  else if (n === 5 && freqs[0] === 3 && freqs[1] === 2) type = "full-house";
  else if (n === 5 && allSameSuit)                type = "flush";
  else if (n === 5 && isStraight)                 type = "straight";
  else if (freqs[0] === 3)                         type = "three-of-a-kind";
  else if (freqs[0] === 2 && freqs[1] === 2)       type = "two-pair";
  else if (freqs[0] === 2)                         type = "pair";
  else                                             type = "high-card";

  return buildHandResult(type, dominantSuit, selected);
}

const SUIT_LABEL: Record<Suit, string> = { water: "Water", light: "Light", care: "Care", earth: "Earth" };

const FLUSH_WEATHER: Record<Suit, Weather> = {
  water: "rain",
  light: "sunshine",
  care:  "moonlight",
  earth: "frost",
};

function buildHandResult(type: PokerHandType, suit: Suit, cards: CardDef[]): HandResult {
  const cardName = cards[0]?.name ?? "Card";
  const suitLabel = SUIT_LABEL[suit];

  const weatherTrigger: Weather | undefined =
    type === "flush"          ? FLUSH_WEATHER[suit] :
    type === "straight-flush" ? "storm" :
    undefined;

  switch (type) {
    case "high-card":
      return { type, label: "High Card",          tagline: `${cardName} plays its base effect`,          targetAll: false, color: "#9ca3af" };
    case "pair":
      return { type, label: "Pair",               tagline: `Double ${cardName} power`,                   targetAll: false, color: "#34d399" };
    case "two-pair":
      return { type, label: "Two Pair",           tagline: `Two effects amplified`,                      targetAll: false, color: "#60a5fa" };
    case "three-of-a-kind":
      return { type, label: "Three of a Kind",    tagline: `${cardName} surge hits all plants!`,         targetAll: true,  color: "#a78bfa" };
    case "straight":
      return { type, label: "Straight",           tagline: `Natural cycle — all plants surge!`,          targetAll: true,  color: "#f59e0b" };
    case "flush":
      return { type, label: `${suitLabel} Flush`, tagline: `${suitLabel} storm — weather changes!`,      targetAll: true,  color: "#06b6d4", weatherTrigger };
    case "full-house":
      return { type, label: "Full House",         tagline: `Massive harvest for the whole garden!`,      targetAll: true,  color: "#f97316" };
    case "four-of-a-kind":
      return { type, label: "Four of a Kind",     tagline: `Mega ${cardName} — plant surges a stage!`,   targetAll: false, color: "#ec4899" };
    case "straight-flush":
      return { type, label: "Straight Flush",     tagline: `Ecosystem pulse — all plants advance!`,      targetAll: true,  color: "#fbbf24", weatherTrigger };
  }
}
