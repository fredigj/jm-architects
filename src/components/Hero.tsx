import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n/translations';
import AnimatedText from './AnimatedText';

const baseAsset = (path: string) => {
    if (path.startsWith('http')) return path;
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${import.meta.env.BASE_URL}${cleanPath}`;
};

export default function Hero() {
    const { language } = useLanguage();
    const t = translations[language].hero;

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
    };

    const imageScale = {
        hidden: { scale: 1.05, opacity: 0 },
        visible: { scale: 1, opacity: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const } }
    };

    return (
        <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[75vh] lg:min-h-[85vh] mb-16 lg:mb-32">
            <div className="lg:col-span-5 pt-6 lg:pt-24 px-5 sm:px-8 lg:px-12 flex flex-col justify-center">
                <motion.h1
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-3xl sm:text-5xl lg:text-[4rem] tracking-tighter leading-[1.08] sm:leading-[1.05] mb-6 sm:mb-8 font-medium text-foreground"
                >
                    <AnimatedText>{t.title}</AnimatedText>
                </motion.h1>
                <motion.p
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-subtle text-base sm:text-lg max-w-[42ch] mb-8 sm:mb-12 leading-relaxed font-light"
                >
                    <AnimatedText>{t.subtitle}</AnimatedText>
                </motion.p>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-wrap gap-3 sm:gap-4"
                >
                    <motion.a
                        href="#work"
                        whileHover={{ scale: 0.98 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-foreground text-background px-5 sm:px-6 py-3 text-xs sm:text-sm font-medium transition-colors hover:bg-subtle inline-flex items-center gap-2 cursor-pointer"
                    >
                        <AnimatedText className="inline-flex items-center gap-2">
                            <span>{t.viewProjects}</span> <ArrowRight size={16} />
                        </AnimatedText>
                    </motion.a>
                    <motion.a
                        href="#methodology"
                        whileHover={{ scale: 0.98 }}
                        whileTap={{ scale: 0.95 }}
                        className="border border-border text-foreground px-5 sm:px-6 py-3 text-xs sm:text-sm font-medium transition-colors hover:bg-border/40 inline-flex items-center gap-2 cursor-pointer"
                    >
                        <AnimatedText className="inline-flex items-center gap-2">
                            <span>{t.studioProcess}</span> <ArrowDownRight size={16} />
                        </AnimatedText>
                    </motion.a>
                </motion.div>
            </div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={imageScale}
                className="lg:col-span-7 relative bg-border h-[40vh] sm:h-[50vh] lg:h-full mt-8 lg:mt-0 w-full overflow-hidden border border-border"
            >
                <img
                    src={baseAsset('/hero-architecture.png')}
                    alt="JM Architects Monolithic Concrete and Glass Structure"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-90 hover:scale-105 transition-transform duration-700"
                />
            </motion.div>
        </section>
    );
}


