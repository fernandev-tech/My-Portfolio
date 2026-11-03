
"use client";

import { motion } from "motion/react";
import { revealUp } from "@/lib/animations";

type RevealProps = {
    children: React.ReactNode;
    delay?: number;
    className?: string;
};

export function Reveal({
    children,
    delay = 0,
    className,
}: RevealProps) {
    return (
        <motion.div
            {...revealUp(delay)}
            className={className}
        >
            {children}
        </motion.div>
    );
}
