import { motion } from "framer-motion";
import type { Player } from "../types";
import { PlayerBadge } from "../components/ui/PlayerBadge";
import { Deck } from "../components/ui/Deck";
import { ProgressBar } from "../components/ProgressBar";

interface TurnScreenProps {
    players: [Player, Player];
    currentPlayerIndex: number;
    remainingCards: number;
    totalCards: number;
    onDrawCard: () => void;
}

export const TurnScreen = ({
    players,
    currentPlayerIndex,
    remainingCards,
    totalCards,
    onDrawCard,
}: TurnScreenProps) => {
    const cardsPlayed = totalCards - remainingCards;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-8 pb-24"
        >
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mb-8 w-full max-w-2xl"
            >
                <ProgressBar current={cardsPlayed} total={totalCards} />
            </motion.div>

            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="mb-12 flex gap-6"
            >
                {players.map((player) => (
                    <PlayerBadge
                        key={player.index}
                        player={player}
                        isActive={player.index === currentPlayerIndex}
                    />
                ))}
            </motion.div>

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <Deck
                    remainingCards={remainingCards}
                    onDraw={onDrawCard}
                    canDraw={true}
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-12 text-center"
            >
                <p className="text-xl text-white/70">
                    <span className="font-semibold text-gradient">
                        {players[currentPlayerIndex].name}
                    </span>
                    , draw a card to continue
                </p>
            </motion.div>
        </motion.div>
    );
};
