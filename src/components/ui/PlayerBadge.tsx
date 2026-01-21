import { motion } from "framer-motion";
import type { Player } from "../../types";

interface PlayerBadgeProps {
    player: Player;
    isActive: boolean;
}

export const PlayerBadge = ({ player, isActive }: PlayerBadgeProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`px-6 py-3 rounded-2xl transition-all duration-300 ${isActive
                ? "bg-gradient-to-r from-purple-600 to-pink-600 glow scale-110"
                : "glass"
                }`}
        >
            <div className="flex items-center gap-3">
                <div
                    className={`w-3 h-3 rounded-full ${isActive ? "bg-white animate-pulse" : "bg-white/50"
                        }`}
                />
                <span
                    className={`font-semibold ${isActive ? "text-white text-lg" : "text-white/70"
                        }`}
                >
                    {player.name}
                </span>
            </div>
            {isActive && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-white/90 mt-1 ml-6"
                >
                    Your Turn
                </motion.div>
            )}
        </motion.div>
    );
};
