import { motion } from "framer-motion";
import { Button } from "./Button";

interface DeckProps {
    remainingCards: number;
    onDraw: () => void;
    canDraw: boolean;
}

export const Deck = ({ remainingCards, onDraw, canDraw }: DeckProps) => {
    return (
        <div className="flex flex-col items-center gap-6">
            <motion.div
                className="relative"
                whileHover={canDraw ? { scale: 1.05 } : {}}
                transition={{ duration: 0.2 }}
            >
                {/* Stacked Card Effect */}
                <div className="relative">
                    {[...Array(Math.min(3, remainingCards))].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-48 h-64 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-600 to-purple-800 card-shadow"
                            style={{
                                top: `-${i * 4}px`,
                                left: `-${i * 4}px`,
                                zIndex: 3 - i,
                            }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                        />
                    ))}
                    <div className="w-48 h-64 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-600 to-purple-800 card-shadow flex items-center justify-center relative z-10">
                        <motion.div
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="text-7xl"
                        >
                            🎴
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* Card Count */}
            <div className="glass px-6 py-3 rounded-full">
                <span className="text-lg font-semibold">
                    {remainingCards} card{remainingCards !== 1 ? "s" : ""} remaining
                </span>
            </div>

            {/* Draw Button */}
            <Button onClick={onDraw} disabled={!canDraw}>
                Draw Card
            </Button>
        </div>
    );
};
