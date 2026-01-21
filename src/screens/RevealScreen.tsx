import { motion } from "framer-motion";
import type { Card as CardType } from "../types";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

interface RevealScreenProps {
    card: CardType;
    onNextTurn: () => void;
}

export const RevealScreen = ({ card, onNextTurn }: RevealScreenProps) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-8 gap-12"
        >
            <motion.div
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center"
            >
                <h2 className="text-4xl font-bold text-gradient mb-4">
                    Card Revealed
                </h2>
                <p className="text-white/70 text-lg">
                    Take your time to respond thoughtfully
                </p>
            </motion.div>

            <Card card={card} isRevealed={true} />

            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col items-center gap-6"
            >
                <div className="glass px-8 py-4 rounded-2xl text-center max-w-md">
                    <p className="text-white/90">
                        {card.responseType === "BOTH"
                            ? "Both players share their responses"
                            : "The other player responds"}
                    </p>
                </div>

                <Button onClick={onNextTurn} variant="primary">
                    Continue to Next Turn
                </Button>
            </motion.div>
        </motion.div>
    );
};
