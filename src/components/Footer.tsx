
import { ArrowUpRight } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n/translations';
import AnimatedText from './AnimatedText';

export default function Footer() {
    const { language } = useLanguage();
    const t = translations[language].footer;

    return (
        <footer id="contact" className="px-6 lg:px-12 py-20 flex flex-col md:flex-row justify-between items-start gap-12 bg-background border-t border-border">
            <div>
                <div className="text-2xl font-medium tracking-tight text-foreground mb-4">{t.title}</div>
                <p className="text-subtle font-light max-w-[34ch] text-sm leading-relaxed">
                    <AnimatedText>{t.description}</AnimatedText>
                </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-12 text-sm">
                <div className="flex flex-col gap-2">
                    <span className="text-subtle uppercase tracking-widest text-[10px] mb-2 font-medium">
                        <AnimatedText>{t.contactLabel}</AnimatedText>
                    </span>
                    <a href="mailto:contact@jmarchitects.com" className="hover:text-accent transition-colors">contact@jmarchitects.com</a>
                    <a href="tel:+1234567890" className="hover:text-accent transition-colors">+1 (234) 567 890</a>
                    <a href="https://instagram.com/jm__architects" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors mt-1">Instagram</a>
                </div>

                <div className="flex flex-col gap-2">
                    <span className="text-subtle uppercase tracking-widest text-[10px] mb-2 font-medium">
                        <AnimatedText>{t.sisterPracticeLabel}</AnimatedText>
                    </span>
                    <a
                        href="https://fredigj.github.io/fireguard-pro/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-foreground text-subtle transition-colors flex items-center gap-1 font-medium"
                    >
                        <span>FireGuard Pro</span> <ArrowUpRight size={13} />
                    </a>
                    <span className="text-xs text-subtle/70 font-light max-w-[22ch]">Certified Fire Safety & Evacuation Plans</span>
                </div>
            </div>
        </footer>
    );
}



