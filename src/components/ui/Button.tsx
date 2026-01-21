import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
    variant?: "primary" | "secondary";
    children: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
    className?: string;
}

export const Button = ({
    variant = "primary",
    children,
    onClick,
    disabled,
    type = "button",
    className = "",
}: ButtonProps) => {
    const baseStyles =
        "px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed";

    const variantStyles = {
        primary:
            "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white hover:shadow-2xl hover:scale-105 active:scale-95",
        secondary:
            "glass text-white hover:bg-white/20 border-2 border-white/30 hover:border-white/50",
    };

    return (
        <motion.button
            whileHover={{ scale: disabled ? 1 : 1.05 }}
            whileTap={{ scale: disabled ? 1 : 0.95 }}
            className={`${baseStyles} ${variantStyles[variant]} ${className}`}
            onClick={onClick}
            disabled={disabled}
            type={type}
        >
            {children}
        </motion.button>
    );
};
