import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function CustomCursor() {
    const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Disable on touch devices
        if (window.matchMedia('(pointer: coarse)').matches) {
            return;
        }

        const updateMousePos = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isClickable =
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.tagName === 'INPUT' ||
                target.closest('button') !== null ||
                target.closest('a') !== null ||
                target.classList.contains('cursor-pointer') ||
                target.classList.contains('cursor-grab') ||
                target.classList.contains('cursor-grabbing') ||
                window.getComputedStyle(target).cursor === 'pointer' ||
                window.getComputedStyle(target).cursor === 'grab' ||
                window.getComputedStyle(target).cursor === 'grabbing';

            setIsHovered(isClickable);
        };

        const handleMouseLeaveWindow = () => {
            setIsVisible(false);
        };

        window.addEventListener('mousemove', updateMousePos);
        window.addEventListener('mouseover', handleMouseOver);
        document.body.addEventListener('mouseleave', handleMouseLeaveWindow);

        return () => {
            window.removeEventListener('mousemove', updateMousePos);
            window.removeEventListener('mouseover', handleMouseOver);
            document.body.removeEventListener('mouseleave', handleMouseLeaveWindow);
        };
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden hidden md:block">
            {/* Sleek Outlined Arrow Pointer Cursor */}
            <motion.div
                animate={{
                    x: mousePos.x,
                    y: mousePos.y,
                    scale: isHovered ? 0.84 : 1,
                    rotate: isHovered ? 12 : 8,
                    opacity: isHovered ? 0.95 : 1
                }}
                transition={{
                    type: 'spring',
                    stiffness: 1100,
                    damping: 42,
                    mass: 0.15
                }}
                className="absolute origin-top-left"
            >
                <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-foreground -translate-x-[1px] -translate-y-[1px] filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                >
                    <path
                        d="M3 3l7 18 3-7 7-3L3 3z"
                        fill="none"
                    />
                </svg>
            </motion.div>
        </div>
    );
}
