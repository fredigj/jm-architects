import { motion } from 'motion/react';
import { Flame, ArrowUpRight, ShieldCheck, CheckCircle } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n/translations';
import AnimatedText from './AnimatedText';

export default function FireSafetyPartner() {
    const { language } = useLanguage();
    const t = translations[language].fireGuard;

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
    };

    return (
        <section id="fire-safety" className="px-5 sm:px-8 lg:px-12 py-16 lg:py-24 bg-background border-t border-border">
            <div className="max-w-[1450px] mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="relative overflow-hidden border border-border bg-gradient-to-br from-background via-border/20 to-background p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10 group"
                >
                    {/* Subtle Background Accent Glow */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 blur-3xl rounded-full pointer-events-none group-hover:bg-orange-500/10 transition-colors duration-700" />

                    <div className="flex-1 space-y-6 relative z-10">
                        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-3 py-1 bg-border/40 border border-border/60 text-subtle rounded-full">
                            <Flame size={15} className="text-orange-500 animate-pulse" />
                            <AnimatedText>{t.badge}</AnimatedText>
                        </div>

                        <h2 className="text-2xl sm:text-4xl font-medium tracking-tight text-foreground max-w-[32ch] leading-tight">
                            <AnimatedText>{t.title}</AnimatedText>
                        </h2>

                        <p className="text-subtle text-sm sm:text-base font-light max-w-[58ch] leading-relaxed">
                            <AnimatedText>{t.subtitle}</AnimatedText>
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                            {t.services.map((service, idx) => (
                                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-foreground">
                                    <CheckCircle size={16} className="text-orange-500/90 shrink-0" />
                                    <AnimatedText>{service}</AnimatedText>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4 shrink-0 relative z-10">
                        <div className="flex items-center gap-2 text-xs font-mono text-subtle border-l-2 border-orange-500/80 pl-3 py-1">
                            <ShieldCheck size={18} className="text-foreground" />
                            <span>Albanian Rescue & Fire Standards</span>
                        </div>

                        <motion.a
                            href="https://fredigj.github.io/fireguard-pro/"
                            target="_blank"
                            rel="noreferrer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full sm:w-auto bg-foreground text-background px-6 py-3.5 text-xs sm:text-sm font-medium transition-all hover:bg-subtle inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-md group/btn"
                        >
                            <AnimatedText className="inline-flex items-center gap-2">
                                <span>{t.visitButton}</span>
                            </AnimatedText>
                            <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
