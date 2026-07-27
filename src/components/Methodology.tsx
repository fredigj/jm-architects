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
        title: 'Topographic & Solar Analysis',
        subtitle: 'Site Carving & Microclimate Mapping',
        description: 'Before drawing a single line, we map thermal solar orientation, wind corridors, and limestone bedrock geology to carve self-shading structures directly into the landscape.',
        metrics: '100% Passive Solar Optimized'
    },
    {
        number: '02',
        title: 'Parametric Spatial Modeling',
        subtitle: 'Digital Twin & Acoustic Simulation',
        description: 'Utilizing 3D parametric algorithms to sculpt structural geometry. Double-curved shells and kinetic facades are engineered to maximize natural daylight while eliminating artificial acoustic reverberation.',
        metrics: 'Sub-Millimeter Structural Tolerance'
    },
    {
        number: '03',
        title: 'Permitting & Structural Engineering',
        subtitle: 'Eurocode Compliance & Seismic Safety',
        description: 'Comprehensive technical dossiers, seismic rock anchor calculations, and municipal permitting approvals managed seamlessly with local municipal authorities.',
        metrics: 'Full Municipal Permitting Approval'
    },
    {
        number: '04',
        title: 'Tactile Material Selection',
        subtitle: 'Quarry Inspection & Custom Mock-ups',
        description: 'We source raw materials directly from Italian limestone quarries, German timber glulam mills, and Japanese Shou Sugi Ban artisans. Full-scale physical mock-ups ensure tactile perfection.',
        metrics: 'Direct Quarry Sourcing'
    },
    {
        number: '05',
        title: 'On-Site Construction Supervision',
        subtitle: 'Turnkey Execution & Millimeter Alignment',
        description: 'Our architects remain on-site throughout construction, overseeing concrete formwork pours, bronze curtain wall installation, and custom interior joinery fitting.',
        metrics: '100% On-Site Architectural Care'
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
                {/* Header & Live Studio Metrics */}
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
                            A rigorous 5-phase framework bridging visionary concept design with flawless on-site technical execution.
                        </p>
                    </div>

                    {/* Live Metrics Ticker Bar */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-border/20 p-4 sm:p-5 border border-border">
                        <div className="border-r border-border/60 pr-3 sm:pr-4">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">Built Volume</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">35,300 m³</span>
                        </div>
                        <div className="sm:border-r border-border/60 pr-3 sm:pr-4">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">Active Latitudes</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">40.4°N / 41.3°N</span>
                        </div>
                        <div className="border-r border-border/60 pr-3 sm:pr-4 border-t sm:border-t-0 pt-3 sm:pt-0">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">Laser Alignment</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">±0.5 mm</span>
                        </div>
                        <div className="border-t sm:border-t-0 pt-3 sm:pt-0">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-subtle tracking-wider block">Turnkey Delivery</span>
                            <span className="text-base sm:text-lg font-medium tracking-tight">100%</span>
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
