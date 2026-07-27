import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CaretUp } from '@phosphor-icons/react';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            const isScrollLocked = document.body.style.overflow === 'hidden';
            if (window.scrollY > 500 && !isScrollLocked) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        // Listen for scroll events
        window.addEventListener('scroll', toggleVisibility);

        // MutationObserver to hide button immediately when body scroll is locked by project expansion
        const observer = new MutationObserver(() => {
            toggleVisibility();
        });
        observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });

        return () => {
            window.removeEventListener('scroll', toggleVisibility);
            observer.disconnect();
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-foreground text-background shadow-lg hover:bg-subtle transition-colors cursor-pointer"
                    aria-label="Scroll to top"
                >
                    <CaretUp size={24} weight="bold" />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
