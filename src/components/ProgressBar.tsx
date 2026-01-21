import { motion } from "framer-motion";

interface ProgressBarProps {
    current: number;
    total: number;
}

export const ProgressBar = ({ current, total }: ProgressBarProps) => {
    const percentage = (current / total) * 100;

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-white/70">Progress</span>
                <span className="text-sm font-semibold text-gradient">
                    {current} / {total} cards
                </span>
            </div>
            <div className="w-full h-3 glass rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-full relative overflow-hidden"
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                </motion.div>
            </div>
        </div>
    );
};
