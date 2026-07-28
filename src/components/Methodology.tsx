import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Stack, CheckCircle } from '@phosphor-icons/react';

interface ProcessStep {
    number: string;
    title: string;
    subtitle: string;
    description: string;
    metrics: string;
}

const PROCESS_STEPS: ProcessStep[] = [
    {
        number: '01',
        title: 'Site & Climate Analysis',
        subtitle: 'Topography & Orientation',
        description: 'Before drawing, we analyze site topography, solar angles, and local wind patterns to optimize natural lighting, shadow comfort, and energy efficiency.',
        metrics: 'Passive Solar & Solar Shading'
    },
    {
        number: '02',
        title: '3D Spatial Modeling',
        subtitle: 'BIM & Structural Coordination',
        description: 'Using 3D parametric software, we develop detailed spatial models to evaluate layout flow, structural grid efficiency, and daylighting throughout the year.',
        metrics: 'Fully Coordinated BIM Model'
    },
    {
        number: '03',
        title: 'Engineering & Permitting',
        subtitle: 'Eurocode & Technical Clearances',
        description: 'We compile comprehensive construction dossier packages, structural seismic calculations, and secure municipal building permits with local authorities.',
        metrics: 'Full Municipal Approval'
    },
    {
        number: '04',
        title: 'Material Sourcing & Mock-ups',
        subtitle: 'Sampling & Quality Inspection',
        description: 'We work directly with stone quarries, timber mills, and metal fabricators. Physical mock-ups and material samples are reviewed to verify texture, tone, and joinery quality.',
        metrics: 'Verified Material Sourcing'
    },
    {
        number: '05',
        title: 'Construction Oversight',
        subtitle: 'Site Coordination & Management',
        description: 'Our team maintains active on-site supervision throughout construction—guiding concrete formwork, exterior curtain wall installation, and interior joinery fit-outs.',
        metrics: 'Direct Site Supervision'
    }
];

export default function Methodology() {
    const [activeStep, setActiveStep] = useState<number>(0);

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
                            <Compass size={16} /> Studio Philosophy
                        </div>
                        <h2 className="text-3xl lg:text-4xl tracking-tight font-medium mb-3">Architectural Methodology</h2>
                        <p className="text-subtle max-w-[55ch] font-light text-sm leading-relaxed">
                            A structured 5-phase process bridging initial architectural concept with technical precision and on-site delivery.
                        </p>
                    </div>

                    {/* Studio Metrics Bar */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-border/20 p-4 sm:p-5 border border-border">
                        <div className="border-r border-border/60 pr-3 sm:pr-4">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">Total Area</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">35,300 m²</span>
                        </div>
                        <div className="sm:border-r border-border/60 pr-3 sm:pr-4">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">Locations</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">Tirana & Vlorë</span>
                        </div>
                        <div className="border-r border-border/60 pr-3 sm:pr-4 border-t sm:border-t-0 pt-3 sm:pt-0">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">Compliance</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">Eurocode Standard</span>
                        </div>
                        <div className="border-t sm:border-t-0 pt-3 sm:pt-0">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">Service</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">Full Project Oversight</span>
                        </div>
                    </div>
                </motion.div>

                {/* 5-Phase Interactive Process Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    {/* Left: Step Selection List */}
                    <div className="lg:col-span-5 space-y-3">
                        {PROCESS_STEPS.map((step, idx) => {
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
                                        Phase {step.number}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Right: Active Phase Detailed Showcase Panel */}
                    <div className="lg:col-span-7 bg-border/10 border border-border p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 text-8xl font-mono opacity-5 font-bold select-none pointer-events-none">
                            {PROCESS_STEPS[activeStep].number}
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
                                        <Stack size={16} /> Phase {PROCESS_STEPS[activeStep].number} Specification
                                    </div>
                                    <h3 className="text-2xl lg:text-3xl font-medium tracking-tight mb-2">
                                        {PROCESS_STEPS[activeStep].title}
                                    </h3>
                                    <p className="text-sm font-mono text-subtle">{PROCESS_STEPS[activeStep].subtitle}</p>
                                </div>

                                <p className="text-subtle text-sm sm:text-base font-light leading-relaxed max-w-[55ch]">
                                    {PROCESS_STEPS[activeStep].description}
                                </p>

                                <div className="pt-6 border-t border-border flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                                        <CheckCircle size={18} className="text-foreground" />
                                        <span>{PROCESS_STEPS[activeStep].metrics}</span>
                                    </div>
                                    <span className="text-xs font-mono text-subtle uppercase tracking-widest">
                                        Phase {activeStep + 1} of 5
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
