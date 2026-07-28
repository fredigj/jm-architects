import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Stack, CheckCircle } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n/translations';

export default function Methodology() {
    const [activeStep, setActiveStep] = useState<number>(0);
    const { language } = useLanguage();
    const t = translations[language].methodology;
    const processSteps = t.steps;

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
    };

    return (
        <section id="methodology" className="w-full border-t border-border py-24 bg-background scroll-mt-20">
            <div className="px-6 lg:px-12 max-w-[1450px] mx-auto">
                {/* Header & Studio Metrics */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
                >
                    <div>
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-subtle mb-2">
                            <Compass size={16} /> {t.philosophy}
                        </div>
                        <h2 className="text-3xl lg:text-4xl tracking-tight font-medium mb-3">{t.title}</h2>
                        <p className="text-subtle max-w-[55ch] font-light text-sm leading-relaxed">
                            {t.subtitle}
                        </p>
                    </div>

                    {/* Studio Metrics Bar */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-border/20 p-4 sm:p-5 border border-border">
                        <div className="border-r border-border/60 pr-3 sm:pr-4">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">{t.totalArea}</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">35,300 m²</span>
                        </div>
                        <div className="sm:border-r border-border/60 pr-3 sm:pr-4">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">{t.locations}</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">Tirana & Vlorë</span>
                        </div>
                        <div className="border-r border-border/60 pr-3 sm:pr-4 border-t sm:border-t-0 pt-3 sm:pt-0">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">{t.compliance}</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">Eurocode Standard</span>
                        </div>
                        <div className="border-t sm:border-t-0 pt-3 sm:pt-0">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">{t.service}</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">Full Project Oversight</span>
                        </div>
                    </div>
                </motion.div>

                {/* 5-Phase Interactive Process Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    {/* Left: Step Selection List */}
                    <div className="lg:col-span-5 space-y-3">
                        {processSteps.map((step, idx) => {
                            const isActive = activeStep === idx;

                            return (
                                <motion.div
                                    key={step.number}
                                    onClick={() => setActiveStep(idx)}
                                    whileHover={{ x: 6 }}
                                    className={`p-5 border cursor-pointer transition-all duration-300 flex items-center justify-between group ${isActive
                                            ? 'bg-foreground text-background border-foreground shadow-md'
                                            : 'bg-background text-foreground border-border hover:bg-border/30'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <span className={`font-mono text-sm ${isActive ? 'text-background/80' : 'text-subtle'}`}>
                                            {step.number}
                                        </span>
                                        <div>
                                            <h4 className="text-sm font-medium tracking-tight">{step.title}</h4>
                                            <p className={`text-xs font-light ${isActive ? 'text-background/70' : 'text-subtle'}`}>
                                                {step.subtitle}
                                            </p>
                                        </div>
                                    </div>
                                    <div className={`text-xs font-mono px-2 py-0.5 border ${isActive ? 'border-background/40 text-background' : 'border-border text-subtle'
                                        }`}>
                                        {t.phase} {step.number}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Right: Active Phase Detailed Showcase Panel */}
                    <div className="lg:col-span-7 bg-border/10 border border-border p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 text-8xl font-mono opacity-5 font-bold select-none pointer-events-none">
                            {processSteps[activeStep].number}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeStep}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                className="space-y-8 z-10"
                            >
                                <div>
                                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-subtle mb-3">
                                        <Stack size={16} /> {t.phase} {processSteps[activeStep].number} {t.specification}
                                    </div>
                                    <h3 className="text-2xl lg:text-3xl font-medium tracking-tight mb-2">
                                        {processSteps[activeStep].title}
                                    </h3>
                                    <p className="text-sm font-mono text-subtle">{processSteps[activeStep].subtitle}</p>
                                </div>

                                <p className="text-subtle text-sm sm:text-base font-light leading-relaxed max-w-[55ch]">
                                    {processSteps[activeStep].description}
                                </p>

                                <div className="pt-6 border-t border-border flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                                        <CheckCircle size={18} className="text-foreground" />
                                        <span>{processSteps[activeStep].metrics}</span>
                                    </div>
                                    <span className="text-xs font-mono text-subtle uppercase tracking-widest">
                                        {t.phase} {activeStep + 1} {t.phaseOf} 5
                                    </span>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

