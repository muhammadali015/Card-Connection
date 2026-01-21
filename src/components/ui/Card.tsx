import { motion } from "framer-motion";
import type { Card as CardType } from "../../types";

interface CardProps {
    card: CardType;
    isRevealed: boolean;
}

export const Card = ({ card, isRevealed }: CardProps) => {
    return (
        <motion.div
            className="perspective-1000 w-full max-w-md mx-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            <motion.div
                className="relative w-full h-96"
                initial={{ rotateY: 0 }}
                animate={{ rotateY: isRevealed ? 180 : 0 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 60, damping: 12 }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Card Back */}
                <div
                    className="absolute inset-0 rounded-3xl card-shadow-hover holographic"
                    style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(0deg)",
                    }}
                >
                    <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 rounded-3xl p-8 flex items-center justify-center border border-white/10">
                        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="text-8xl drop-shadow-2xl filter brightness-125"
                        >
                            🎴
                        </motion.div>
                    </div>
                </div>

                {/* Card Front */}
                <div
                    className="absolute inset-0 rounded-3xl card-shadow-hover overflow-hidden"
                    style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                    }}
                >
                    <div className="w-full h-full bg-slate-900/90 backdrop-blur-xl rounded-3xl p-8 flex flex-col justify-between border-2 border-white/20 relative">
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl -ml-16 -mb-16 pointer-events-none" />

                        <div className="flex-1 flex items-center justify-center relative z-10">
                            <p className="text-2xl font-medium text-center leading-relaxed text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70">
                                {card.text}
                            </p>
                        </div>

                        <div className="flex justify-center relative z-10 pt-4">
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className={`px-6 py-2 rounded-full text-sm font-bold tracking-wide shadow-lg border border-white/10 ${card.responseType === "BOTH"
                                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                                        : "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                                    }`}
                            >
                                {card.responseType === "BOTH"
                                    ? "👥 Both Players Respond"
                                    : "👤 Other Player Responds"}
                            </motion.span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};
