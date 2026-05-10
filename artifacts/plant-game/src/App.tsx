import { useReducer } from "react";
import { gameReducer, initialGameState } from "@/lib/game-engine";
import { GameScreen } from "./components/GameScreen";
import { StartScreen } from "./components/StartScreen";

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);

  if (state.gameStatus === "start") {
    return <StartScreen onStart={(type) => dispatch({ type: "START_GAME", plantType: type })} />;
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-hidden font-sans">
      <GameScreen state={state} dispatch={dispatch} />
    </div>
  );
}
