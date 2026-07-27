import React from 'react';
import { motion } from 'motion/react';

export default function Header() {
    return (
        <motion.header
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="px-6 lg:px-12 py-8 flex justify-between items-center z-10 relative"
        >
            <div className="text-xl font-medium tracking-tight text-foreground">JM Architects</div>
            <nav className="hidden md:flex gap-8 text-sm text-subtle font-medium">
                <a href="#work" className="hover:text-foreground transition-colors">Selected Work</a>
                <a href="#expertise" className="hover:text-foreground transition-colors">Expertise</a>
                <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
            </nav>
        </motion.header>
    );
}
