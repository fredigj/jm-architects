import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    const imageScale = {
        hidden: { scale: 1.05, opacity: 0 },
        visible: { scale: 1, opacity: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[85vh] mb-32">
            <div className="lg:col-span-5 pt-12 lg:pt-24 px-6 lg:px-12 flex flex-col justify-center">
                <motion.h1
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-4xl md:text-5xl lg:text-[4rem] tracking-tighter leading-[1.05] mb-8 font-medium text-foreground"
                >
                    Architectural design<br />& interior execution.
                </motion.h1>
                <motion.p
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="text-subtle text-lg max-w-[40ch] mb-12 leading-relaxed font-light"
                >
                    From conceptual planning and local permitting to high-end interior execution. We structure the environment.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex gap-4"
                >
                    <motion.a
                        href="#work"
                        whileHover={{ scale: 0.98 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-foreground text-background px-6 py-3 font-medium transition-colors hover:bg-subtle inline-block"
                    >
                        View Gallery
                    </motion.a>
                </motion.div>
            </div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={imageScale}
                className="lg:col-span-7 relative bg-border h-[50vh] lg:h-full mt-12 lg:mt-0 w-full overflow-hidden"
            >
                <img
                    src="https://picsum.photos/seed/jm-architects-hero-1/1600/1200"
                    alt="Concrete and glass architectural hero"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
                />
            </motion.div>
        </section>
    );
}
