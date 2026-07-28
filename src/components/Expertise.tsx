import { motion } from 'motion/react';

export default function Expertise() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
    };

    const imageScale = {
        hidden: { scale: 1.05, opacity: 0 },
        visible: { scale: 1, opacity: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const } }
    };

    return (
        <section id="expertise" className="px-5 sm:px-8 lg:px-12 py-16 lg:py-32 bg-border/20 scroll-mt-20">
            <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="text-3xl tracking-tight font-medium mb-16"
            >
                Core Expertise
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Bento Cell 1 */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageScale} className="md:col-span-8 bg-border/30 p-8 lg:p-12 flex flex-col justify-end min-h-[40vh] relative overflow-hidden group">
                    <img src="https://picsum.photos/seed/jm-expertise-1/1000/600" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity group-hover:opacity-40 transition-opacity duration-700" alt="" />
                    <div className="relative z-10">
                        <h3 className="text-2xl font-medium tracking-tight mb-3">Architectural Design</h3>
                        <p className="text-subtle max-w-[48ch] font-light leading-relaxed">Developing tailored residential, commercial, and mixed-use buildings from initial concept drawings through complete technical construction documentation.</p>
                    </div>
                </motion.div>

                {/* Bento Cell 2 */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageScale} className="md:col-span-4 bg-border/50 p-8 lg:p-12 flex flex-col justify-between min-h-[40vh]">
                    <div className="text-accent/50 mb-8 self-end">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 22h20L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-medium tracking-tight mb-3">Permitting & Compliance</h3>
                        <p className="text-subtle font-light text-sm leading-relaxed">Managing technical dossiers, structural calculations, and municipal permits to ensure full compliance with regional building codes.</p>
                    </div>
                </motion.div>

                {/* Bento Cell 3 */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageScale} className="md:col-span-12 bg-border/30 p-8 lg:p-12 flex flex-col md:flex-row gap-8 items-center min-h-[30vh]">
                    <div className="flex-1">
                        <h3 className="text-2xl font-medium tracking-tight mb-3">Interior Execution</h3>
                        <p className="text-subtle max-w-[52ch] font-light leading-relaxed mb-6">Translating architectural concepts into detailed interior spaces—overseeing custom joinery, lighting layouts, and material installations directly on site.</p>
                    </div>
                    <div className="w-full md:w-1/3 aspect-[16/9] bg-border overflow-hidden relative">
                        <img src="https://picsum.photos/seed/jm-expertise-interior/600/400" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-80 cursor-pointer hover:scale-105 transition-transform duration-700" alt="Interior Execution Details" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
