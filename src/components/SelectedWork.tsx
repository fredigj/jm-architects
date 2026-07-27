import React from 'react';
import { motion } from 'motion/react';

export default function SelectedWork() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <section id="work" className="px-6 lg:px-12 py-24 border-t border-border scroll-mt-20">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="mb-20"
            >
                <h2 className="text-3xl tracking-tight font-medium mb-4">Selected Commissions</h2>
                <p className="text-subtle max-w-[50ch] font-light">
                    We approach each project as a unique response to its environment, pairing raw materials with precision engineering.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-24">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="group cursor-pointer">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-border mb-6">
                        <img src="https://picsum.photos/seed/jm-residence-alpha/800/600" alt="Residence Alpha" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out opacity-90 grayscale hover:grayscale-0" />
                    </div>
                    <h3 className="text-xl font-medium tracking-tight mb-2">Residence Alpha</h3>
                    <p className="text-subtle text-sm">Residential. Conceptual Planning.</p>
                </motion.div>

                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="group md:mt-24 cursor-pointer">
                    <div className="aspect-[3/4] w-full max-w-[85%] overflow-hidden bg-border mb-6 ml-auto">
                        <img src="https://picsum.photos/seed/jm-commercial-beta/600/800" alt="Commercial Beta" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out opacity-90 grayscale hover:grayscale-0" />
                    </div>
                    <h3 className="text-xl font-medium tracking-tight mb-2 text-right">Commercial Beta</h3>
                    <p className="text-subtle text-sm text-right">Commercial. Interior Execution.</p>
                </motion.div>
            </div>
        </section>
    );
}
