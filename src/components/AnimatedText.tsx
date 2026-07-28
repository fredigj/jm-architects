import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface AnimatedTextProps {
    children: React.ReactNode;
    className?: string;
    as?: 'span' | 'div';
}

export default function AnimatedText({ children, className = '', as = 'span' }: AnimatedTextProps) {
    const { language } = useLanguage();
    const MotionTag = as === 'div' ? motion.div : motion.span;

    return (
        <AnimatePresence mode="wait">
            <MotionTag
                key={language}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className={as === 'span' ? `inline-block ${className}` : className}
            >
                {children}
            </MotionTag>
        </AnimatePresence>
    );
}
