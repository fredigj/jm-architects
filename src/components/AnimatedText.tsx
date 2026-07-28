import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface AnimatedTextProps {
    children: React.ReactNode;
    className?: string;
}

export default function AnimatedText({ children, className = '' }: AnimatedTextProps) {
    const { language } = useLanguage();

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={language}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className={className}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
}
