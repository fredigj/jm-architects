import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from '@phosphor-icons/react';

export default function LanguageToggle() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="relative flex items-center border border-border bg-background/80 backdrop-blur-md rounded-full p-1 text-xs font-mono select-none shadow-xs">
            <button
                onClick={() => setLanguage('en')}
                className={`relative z-10 px-3 py-1 rounded-full transition-colors cursor-pointer flex items-center gap-1.5 ${
                    language === 'en' ? 'text-background font-medium' : 'text-subtle hover:text-foreground'
                }`}
                aria-label="Switch to English"
                title="English"
            >
                {language === 'en' && (
                    <motion.div
                        layoutId="activeLangBg"
                        className="absolute inset-0 bg-foreground rounded-full z-[-1]"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    />
                )}
                <Globe size={13} className={language === 'en' ? 'opacity-100' : 'opacity-60'} />
                <span>EN</span>
            </button>

            <button
                onClick={() => setLanguage('sq')}
                className={`relative z-10 px-3 py-1 rounded-full transition-colors cursor-pointer flex items-center gap-1.5 ${
                    language === 'sq' ? 'text-background font-medium' : 'text-subtle hover:text-foreground'
                }`}
                aria-label="Kalo në Shqip"
                title="Shqip"
            >
                {language === 'sq' && (
                    <motion.div
                        layoutId="activeLangBg"
                        className="absolute inset-0 bg-foreground rounded-full z-[-1]"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    />
                )}
                <span>SQ</span>
            </button>
        </div>
    );
}
