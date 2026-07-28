import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, MoonStars, List, X } from '@phosphor-icons/react';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n/translations';
import AnimatedText from './AnimatedText';

const baseAsset = (path: string) => {
    if (path.startsWith('http')) return path;
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${import.meta.env.BASE_URL}${cleanPath}`;
};

export default function Header() {
    const [theme, setTheme] = useState<'dark' | 'light'>('dark');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { language } = useLanguage();
    const t = translations[language].header;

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
            className="px-5 sm:px-8 lg:px-12 py-6 sm:py-8 flex justify-between items-center z-30 relative"
        >
            <a href="#" className="absolute left-5 sm:left-8 lg:left-12 top-1/2 -translate-y-1/2 cursor-pointer z-10 flex items-center">
                <img
                    src={theme === 'dark' ? baseAsset('/logo/LogoW.png') : baseAsset('/logo/LogoB.png')}
                    alt="JM Architects Logo"
                    className="h-14 sm:h-16 md:h-18 lg:h-22 w-auto max-w-[55vw] sm:max-w-none object-contain transition-all duration-300 pointer-events-auto"
                />
            </a>

            <div className="flex items-center gap-3 sm:gap-6 ml-auto">
                {/* Desktop Navigation Links */}
                <nav className="hidden md:flex gap-8 text-sm text-subtle font-medium">
                    <a href="#work" className="hover:text-foreground transition-colors"><AnimatedText>{t.selectedWork}</AnimatedText></a>
                    <a href="#methodology" className="hover:text-foreground transition-colors"><AnimatedText>{t.methodology}</AnimatedText></a>
                    <a href="#expertise" className="hover:text-foreground transition-colors"><AnimatedText>{t.expertise}</AnimatedText></a>
                </nav>

                {/* Translation Language Switcher */}
                <LanguageToggle />

                {/* Dark / Light Theme Toggle Button */}
                <button
                    onClick={toggleTheme}
                    className="p-2.5 rounded-full border border-border bg-background hover:bg-border/40 text-foreground transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs font-mono"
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

                {/* Mobile Menu Toggle Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden p-2.5 border border-border bg-background hover:bg-border/40 text-foreground transition-colors cursor-pointer flex items-center justify-center"
                    aria-label="Toggle navigation menu"
                >
                    {mobileMenuOpen ? <X size={20} /> : <List size={20} />}
                </button>
            </div>

            {/* Mobile Dropdown Menu Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-full left-0 w-full bg-background border-b border-border shadow-xl p-6 flex flex-col gap-4 md:hidden z-40"
                    >
                        <a
                            href="#work"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-base font-medium py-2 border-b border-border/50 text-foreground hover:text-subtle transition-colors"
                        >
                            <AnimatedText>{t.selectedWork}</AnimatedText>
                        </a>
                        <a
                            href="#methodology"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-base font-medium py-2 border-b border-border/50 text-foreground hover:text-subtle transition-colors"
                        >
                            <AnimatedText>{t.methodology}</AnimatedText>
                        </a>
                        <a
                            href="#expertise"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-base font-medium py-2 text-foreground hover:text-subtle transition-colors"
                        >
                            <AnimatedText>{t.expertise}</AnimatedText>
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}


