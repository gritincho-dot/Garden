import { useReducer, useEffect } from "react";
import { gameReducer, initialGameState } from "@/lib/game-engine";
import { Tabletop } from "./components/Tabletop";

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden select-none" data-testid="app-root">
      <Tabletop state={state} dispatch={dispatch} />
    </div>
  );
}
