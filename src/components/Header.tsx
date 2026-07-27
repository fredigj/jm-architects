import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sun, MoonStars } from '@phosphor-icons/react';

export default function Header() {
    const [theme, setTheme] = useState<'dark' | 'light'>('dark');

    // Initialize theme on mount (default to dark)
    useEffect(() => {
        const savedTheme = localStorage.getItem('jm_theme') as 'dark' | 'light' | null;
        const initialTheme = savedTheme || 'dark';
        setTheme(initialTheme);

        if (initialTheme === 'dark') {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light');
        } else {
            document.documentElement.classList.add('light');
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const toggleTheme = () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
        localStorage.setItem('jm_theme', nextTheme);

        if (nextTheme === 'dark') {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light');
        } else {
            document.documentElement.classList.add('light');
            document.documentElement.classList.remove('dark');
        }
    };

    return (
        <motion.header
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            className="px-6 lg:px-12 py-8 flex justify-between items-center z-30 relative"
        >
            <div className="text-xl font-medium tracking-tight text-foreground flex items-center gap-3">
                <span>JM Architects</span>
            </div>

            <div className="flex items-center gap-8">
                <nav className="hidden md:flex gap-8 text-sm text-subtle font-medium">
                    <a href="#work" className="hover:text-foreground transition-colors">Selected Work</a>
                    <a href="#expertise" className="hover:text-foreground transition-colors">Expertise</a>
                    <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
                </nav>

                {/* Dark / Light Theme Toggle Button */}
                <button
                    onClick={toggleTheme}
                    className="p-2.5 rounded-full border border-border bg-background hover:bg-border/30 text-foreground transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs font-mono"
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    title={`Current: ${theme.toUpperCase()} mode. Click to toggle.`}
                >
                    {theme === 'dark' ? (
                        <>
                            <Sun size={16} className="text-foreground" />
                            <span className="hidden sm:inline text-[11px] font-mono text-subtle uppercase">Light</span>
                        </>
                    ) : (
                        <>
                            <MoonStars size={16} className="text-foreground" />
                            <span className="hidden sm:inline text-[11px] font-mono text-subtle uppercase">Dark</span>
                        </>
                    )}
                </button>
            </div>
        </motion.header>
    );
}
