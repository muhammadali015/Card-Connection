import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import type { Player } from "../types";
import { Button } from "../components/ui/Button";

interface EndScreenProps {
    players: [Player, Player];
    totalCards: number;
    onRestart: () => void;
}

export const EndScreen = ({
    players,
    totalCards,
    onRestart,
}: EndScreenProps) => {
    useEffect(() => {
        // Fire confetti bursts
        const count = 200;
        const defaults = {
            origin: { y: 0.7 },
            colors: ["#8b5cf6", "#ec4899", "#f59e0b", "#3b82f6"],
        };

        function fire(particleRatio: number, opts: confetti.Options) {
            confetti({
                ...defaults,
                ...opts,
                particleCount: Math.floor(count * particleRatio),
            });
        }

        fire(0.25, {
            spread: 26,
            startVelocity: 55,
        });
        fire(0.2, {
            spread: 60,
            startVelocity: 60,
        }); // adjusted start velocity
        fire(0.35, {
            spread: 100,
            decay: 0.91,
            scalar: 0.8,
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 25,
            decay: 0.92,
            scalar: 1.2,
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 45,
        });
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-8"
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.8 }}
                className="text-center mb-12"
            >
                <motion.div
                    animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                    className="text-8xl mb-6 inline-block"
                >
                    🏆
                </motion.div>
                <h1 className="text-6xl font-bold text-gradient mb-6">
                    Game Complete!
                </h1>
                <p className="text-2xl text-white/70 mb-4">
                    Great conversation,{" "}
                    <span className="text-purple-400 font-semibold">{players[0].name}</span>{" "}
                    and{" "}
                    <span className="text-pink-400 font-semibold">{players[1].name}</span>!
                </p>
            </motion.div>

            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="glass rounded-3xl p-10 border-2 border-white/20 card-shadow max-w-md w-full relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500" />

                <div className="space-y-8">
                    <div className="text-center">
                        <div className="text-6xl font-black text-gradient mb-2 drop-shadow-lg">
                            {totalCards}
                        </div>
                        <div className="text-white/70 font-medium">Cards Played</div>
                    </div>

                    <div className="border-t border-white/10 pt-6">
                        <p className="text-center text-white/80 leading-relaxed italic">
                            "The most meaningful conversations happen when we take the time to listen and share."
                        </p>
                    </div>

                    <Button onClick={onRestart} variant="primary" className="w-full">
                        Play Again
                    </Button>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-8 text-white/50 text-sm text-center"
            >
                Thanks for playing Card Connection!
            </motion.div>
        </motion.div>
    );
};
