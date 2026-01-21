import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/Button";

interface WelcomeScreenProps {
    onStart: (player1: string, player2: string) => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
    const [player1, setPlayer1] = useState("");
    const [player2, setPlayer2] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (player1.trim() && player2.trim()) {
            onStart(player1.trim(), player2.trim());
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center p-8"
        >
            <div className="max-w-2xl w-full">
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-7xl font-bold mb-4 text-gradient">
                        Card Connection
                    </h1>
                    <p className="text-xl text-white/70">
                        A meaningful conversation game for two players
                    </p>
                </motion.div>

                <motion.form
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    onSubmit={handleSubmit}
                    className="glass rounded-3xl p-10 border-2 border-white/20 card-shadow"
                >
                    <div className="space-y-8">
                        <div>
                            <label
                                htmlFor="player1"
                                className="block text-sm font-semibold text-white/90 mb-3"
                            >
                                Player 1 Name
                            </label>
                            <input
                                id="player1"
                                type="text"
                                value={player1}
                                onChange={(e) => setPlayer1(e.target.value)}
                                className="w-full px-6 py-4 rounded-xl glass border-2 border-white/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white placeholder-white/50 text-lg transition-all"
                                placeholder="Enter name..."
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="player2"
                                className="block text-sm font-semibold text-white/90 mb-3"
                            >
                                Player 2 Name
                            </label>
                            <input
                                id="player2"
                                type="text"
                                value={player2}
                                onChange={(e) => setPlayer2(e.target.value)}
                                className="w-full px-6 py-4 rounded-xl glass border-2 border-white/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white placeholder-white/50 text-lg transition-all"
                                placeholder="Enter name..."
                                required
                            />
                        </div>

                        <div className="pt-4">
                            <Button
                                type="submit"
                                variant="primary"
                                className="w-full"
                                disabled={!player1.trim() || !player2.trim()}
                            >
                                Start Game
                            </Button>
                        </div>
                    </div>
                </motion.form>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 text-center text-white/50 text-sm"
                >
                    Take turns drawing cards and responding to thoughtful prompts
                </motion.div>
            </div>
        </motion.div>
    );
};
