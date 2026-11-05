'use client'
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "motion/react";


export function WhatsAppBubble() {
    return (
        <motion.a
            className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg max-sm:bottom-10 max-sm:right-10 max-sm:size-12"
            href="https://wa.me/244940150803"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversar comigo pelo WhatsApp"
            animate={{
                y: [0, -6, 0],
                scale: [1, 1.04, 1],
            }}
            transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            whileHover={{ scale: 1.1 }}
        >
            <FaWhatsapp className="text-2xl" />
        </motion.a>
    );
}
/*
y: [0, -6, 0]
Significa:
1. Começa na posição normal.
2. Sobe 6 píxeis.
3. Volta à posição inicial.

*/