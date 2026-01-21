import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useGameState } from "./hooks/useGameState";
import { WelcomeScreen } from "./screens/WelcomeScreen";
import { TurnScreen } from "./screens/TurnScreen";
import { RevealScreen } from "./screens/RevealScreen";
import { EndScreen } from "./screens/EndScreen";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { Header } from "./components/Header";
import { Modal } from "./components/Modal";

function App() {
  const { gameState, startGame, drawCard, nextTurn, restartGame } =
    useGameState();
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />

      <Header
        onRestart={restartGame}
        onHelp={() => setShowHelp(true)}
        showActions={gameState.phase !== "WELCOME"}
      />

      <main className="relative z-10 pt-20">
        <AnimatePresence mode="wait">
          {gameState.phase === "WELCOME" && (
            <WelcomeScreen key="welcome" onStart={startGame} />
          )}

          {gameState.phase === "TURN" && (
            <TurnScreen
              key="turn"
              players={gameState.players}
              currentPlayerIndex={gameState.currentPlayerIndex}
              remainingCards={gameState.deck.length}
              totalCards={30} // Assuming fixed deck size for now, could be dynamic
              onDrawCard={drawCard}
            />
          )}

          {gameState.phase === "REVEAL" && gameState.currentCard && (
            <RevealScreen
              key="reveal"
              card={gameState.currentCard}
              onNextTurn={nextTurn}
            />
          )}

          {gameState.phase === "END" && (
            <EndScreen
              key="end"
              players={gameState.players}
              totalCards={30}
              onRestart={restartGame}
            />
          )}
        </AnimatePresence>
      </main>

      <Modal
        isOpen={showHelp}
        onClose={() => setShowHelp(false)}
        title="How to Play"
      >
        <div className="space-y-4">
          <p>
            <strong>Card Connection</strong> is a game designed to spark meaningful
            conversations.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Take turns drawing cards from the deck.</li>
            <li>Read the prompt aloud.</li>
            <li>
              If the card says <strong>"Other Player Responds"</strong>, the
              listener answers the question.
            </li>
            <li>
              If the card says <strong>"Both Players Respond"</strong>, you both
              share your answers.
            </li>
            <li>There are no winners or losers—just connection!</li>
          </ul>
        </div>
      </Modal>
    </div>
  );
}

export default App;
