import { motion } from "framer-motion";
import { RotateCcw, HelpCircle } from "lucide-react";
import type { ReactNode } from "react";

interface HeaderProps {
    onRestart?: () => void;
    onHelp?: () => void;
    showActions?: boolean;
    children?: ReactNode;
}

export const Header = ({ onRestart, onHelp, showActions = false, children }: HeaderProps) => {
    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <motion.h1
                        className="text-3xl font-bold text-gradient"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        whileHover={{ scale: 1.05 }}
                    >
                        ✨ Card Connection
                    </motion.h1>
                </div>

                <div className="flex items-center gap-3">
                    {children}
                    {showActions && (
                        <>
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onHelp}
                                className="glass px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-white/20 transition-all"
                                title="Help"
                            >
                                <HelpCircle size={20} />
                                <span className="hidden sm:inline">Help</span>
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onRestart}
                                className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-xl flex items-center gap-2 hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
                                title="Restart Game"
                            >
                                <RotateCcw size={20} />
                                <span className="hidden sm:inline">Restart</span>
                            </motion.button>
                        </>
                    )}
                </div>
            </div>
        </motion.header>
    );
};
