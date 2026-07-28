import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Ruler, ArrowRight, FilePdf, SquaresFour, CaretLeft, CaretRight, HandGrabbing, ArrowUpRight } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n/translations';

const baseAsset = (path: string) => {
    if (path.startsWith('http')) return path;
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${import.meta.env.BASE_URL}${cleanPath}`;
};

const BASE_PROJECT_DATA = [
    {
        id: 'luzaj-towers',
        coordinates: '40.437857, 19.498076',
        heroImage: baseAsset('/projects/luzaj-tower/renders/render2.webp'),
        renderImages: [
            baseAsset('/projects/luzaj-tower/renders/render2.webp'),
            baseAsset('/projects/luzaj-tower/renders/render1.webp'),
            baseAsset('/projects/luzaj-tower/renders/render3.webp'),
            baseAsset('/projects/luzaj-tower/renders/render4.webp'),
            baseAsset('/projects/luzaj-tower/renders/render5.webp'),
        ]
    },
    {
        id: 'the-egg',
        coordinates: '41.330225, 19.792150',
        heroImage: baseAsset('/projects/the-egg/renders/render1.webp'),
        renderImages: [
            baseAsset('/projects/the-egg/renders/render1.webp'),
            baseAsset('/projects/the-egg/renders/render2.webp'),
            baseAsset('/projects/the-egg/renders/render3.webp'),
            baseAsset('/projects/the-egg/renders/render4.webp'),
            baseAsset('/projects/the-egg/renders/render5.webp'),
        ]
    }
];

export default function SelectedWork() {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeftPos, setScrollLeftPos] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    const { language } = useLanguage();
    const t = translations[language].selectedWork;

    const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
    const scrollContainerRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

    const projects = BASE_PROJECT_DATA.map((base) => {
        const projTrans = t.projects[base.id as keyof typeof t.projects];
        return {
            ...base,
            ...projTrans,
            renders: projTrans.renders.map((r, i) => ({
                ...r,
                image: base.renderImages[i]
            }))
        };
    });

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (expandedId && !isMobile) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => { document.body.style.overflow = 'auto'; };
    }, [expandedId, isMobile]);

    useEffect(() => {
        if (!expandedId || isMobile) return;
        const el = scrollContainerRefs.current[expandedId];
        if (!el) return;
        const handleWheel = (e: WheelEvent) => { e.preventDefault(); el.scrollLeft += e.deltaY * 1.5; };
        el.addEventListener('wheel', handleWheel, { passive: false });
        return () => el.removeEventListener('wheel', handleWheel);
    }, [expandedId, isMobile]);

    const toggleExpand = (id: string) => {
        if (expandedId === id) {
            setExpandedId(null);
        } else {
            setExpandedId(id);
            setTimeout(() => {
                const targetCard = cardRefs.current[id];
                if (targetCard) {
                    if (window.innerWidth < 768) {
                        const topPos = targetCard.getBoundingClientRect().top + window.scrollY - 24;
                        window.scrollTo({ top: topPos, behavior: 'smooth' });
                    } else {
                        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }
            }, 200);
        }
    };

    const scrollRight = (id: string) => { const el = scrollContainerRefs.current[id]; if (el) el.scrollBy({ left: 450, behavior: 'smooth' }); };
    const scrollLeft = (id: string) => { const el = scrollContainerRefs.current[id]; if (el) el.scrollBy({ left: -450, behavior: 'smooth' }); };

    const handleMouseDown = (e: React.MouseEvent, id: string) => {
        const el = scrollContainerRefs.current[id];
        if (!el) return;
        setIsDragging(true);
        setStartX(e.pageX - el.offsetLeft);
        setScrollLeftPos(el.scrollLeft);
    };

    const handleMouseLeaveOrUp = () => setIsDragging(false);

    const handleMouseMove = (e: React.MouseEvent, id: string) => {
        if (!isDragging) return;
        e.preventDefault();
        const el = scrollContainerRefs.current[id];
        if (!el) return;
        const x = e.pageX - el.offsetLeft;
        const walk = (x - startX) * 1.8;
        el.scrollLeft = scrollLeftPos - walk;
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
    };

    return (
        <section id="work" className="w-full border-t border-border py-16 sm:py-24 scroll-mt-20">
            <div className="px-5 sm:px-8 lg:px-12 max-w-[1450px] mx-auto">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h2 className="text-2xl sm:text-3xl tracking-tight font-medium mb-3">{t.title}</h2>
                        <p className="text-subtle max-w-[55ch] font-light text-xs sm:text-sm leading-relaxed">{t.subtitle}</p>
                    </div>
                    <div className="text-[11px] sm:text-xs uppercase tracking-widest text-subtle font-mono border border-border px-3 py-1.5 self-start md:self-auto">
                        {t.activeCommissions}
                    </div>
                </motion.div>

                <div className="space-y-8 sm:space-y-12">
                    {projects.map((project) => {
                        const isExpanded = expandedId === project.id;
                        return (
                            <motion.div
                                key={project.id}
                                ref={(el) => { cardRefs.current[project.id] = el; }}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.1 }}
                                variants={fadeInUp}
                                animate={{
                                    boxShadow: isExpanded ? '0 25px 50px -12px rgba(0, 0, 0, 0.35)' : 'none'
                                }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className={`border border-border transition-colors duration-500 overflow-hidden ${isExpanded ? 'bg-background z-20 relative ring-1 ring-border' : 'bg-background z-0'}`}
                            >
                                <div onClick={() => toggleExpand(project.id)} className="p-5 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 cursor-pointer hover:bg-border/20 transition-colors group">
                                    <div className="flex items-center gap-4 sm:gap-6">
                                        <div className="w-20 h-16 sm:w-36 sm:h-26 bg-border overflow-hidden shrink-0 relative">
                                            <motion.img src={project.heroImage} alt={project.title} className="w-full h-full object-cover opacity-90 grayscale group-hover:grayscale-0" whileHover={{ scale: 1.1 }} transition={{ duration: 0.5 }} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2.5 mb-1">
                                                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider px-2 py-0.5 border border-border font-mono text-subtle">{project.status}</span>
                                                <span className="text-xs text-subtle font-light hidden sm:inline">{project.typology}</span>
                                            </div>
                                            <h3 className="text-xl sm:text-3xl font-medium tracking-tight group-hover:text-subtle transition-colors">{project.title}</h3>
                                            <p className="text-subtle text-xs font-light mt-0.5 max-w-[45ch] line-clamp-1">{project.subtitle}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between md:justify-end gap-4 sm:gap-6 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-border">
                                        <div className="text-left md:text-right text-[11px] sm:text-xs font-mono text-subtle space-y-0.5">
                                            <div className="flex items-center md:justify-end gap-1"><MapPin size={12} /> {project.location}</div>
                                            <div className="flex items-center md:justify-end gap-1"><Ruler size={12} /> {project.area}</div>
                                        </div>
                                        <button className={`px-4 sm:px-5 py-2 sm:py-2.5 text-xs font-medium border transition-colors flex items-center gap-2 cursor-pointer ${isExpanded ? 'bg-foreground text-background border-foreground' : 'bg-background text-foreground border-border hover:bg-border/40'}`}>
                                            {isExpanded ? t.closeDetails : t.viewDetails}
                                        </button>
                                    </div>
                                </div>
                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div initial={{ height: 0, opacity: 0, y: -15 }} animate={{ height: 'auto', opacity: 1, y: 0 }} exit={{ height: 0, opacity: 0, y: -15 }} transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }} className="border-t border-border bg-border/10">
                                            <div className="p-4 sm:p-8 lg:p-10">
                                                <div className="hidden md:flex items-center justify-between mb-6">
                                                    <div className="flex items-center gap-3 text-xs font-mono text-subtle uppercase tracking-wider">
                                                        <span className="flex items-center gap-1.5 text-foreground font-medium"><HandGrabbing size={15} /> {t.dragScrollHint}</span>
                                                        <span>•</span>
                                                        <span className="flex items-center gap-1">{t.panRight} <ArrowRight size={14} className="animate-pulse text-foreground" /></span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button onClick={() => scrollLeft(project.id)} className="p-2.5 border border-border bg-background hover:bg-border/30 text-foreground transition-colors cursor-pointer"><CaretLeft size={16} /></button>
                                                        <button onClick={() => scrollRight(project.id)} className="p-2.5 border border-border bg-background hover:bg-border/30 text-foreground transition-colors cursor-pointer"><CaretRight size={16} /></button>
                                                    </div>
                                                </div>
                                                <div ref={(el) => { scrollContainerRefs.current[project.id] = el; }} onMouseDown={(e) => handleMouseDown(e, project.id)} onMouseLeave={handleMouseLeaveOrUp} onMouseUp={handleMouseLeaveOrUp} onMouseMove={(e) => handleMouseMove(e, project.id)} className={`hidden md:flex gap-6 overflow-x-auto pb-4 select-none scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}>
                                                    <motion.div viewport={{ root: { current: scrollContainerRefs.current[project.id] }, amount: 0.15, margin: '0px -50px 0px -50px' }} className="w-[340px] sm:w-[420px] shrink-0 bg-background border border-border p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                                                        <div>
                                                            <div className="text-[10px] uppercase tracking-wider font-mono text-subtle mb-2">{t.projectBrief}</div>
                                                            <h4 className="text-xl font-medium tracking-tight mb-3">{t.spatialConcept}</h4>
                                                            <p className="text-subtle text-xs font-light leading-relaxed mb-5">"{project.concept}"</p>
                                                            <p className="text-subtle text-xs font-light leading-relaxed mb-6">{project.narrative}</p>
                                                        </div>
                                                        <div className="space-y-3 pt-4 border-t border-border">
                                                            <div className="text-[10px] uppercase tracking-wider font-mono text-subtle flex items-center gap-1.5"><SquaresFour size={14} /> {t.materialPalette}</div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {project.materials.map((mat, i) => (<span key={i} className="text-[11px] font-mono px-2 py-1 bg-border/40 text-foreground border border-border/50">{mat}</span>))}
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                    {project.renders.map((render, i) => (
                                                        <motion.div key={`render-${i}`} viewport={{ root: { current: scrollContainerRefs.current[project.id] }, amount: 0.15, margin: '0px -50px 0px -50px' }} className="w-[440px] sm:w-[540px] shrink-0 bg-background border border-border p-4 flex flex-col justify-between shadow-sm group/card">
                                                            <div className="aspect-[4/3] w-full bg-border overflow-hidden mb-4 relative"><motion.img src={render.image} alt={render.title} whileHover={{ scale: 1.05 }} transition={{ duration: 0.5 }} className="w-full h-full object-cover pointer-events-none" /></div>
                                                            <div>
                                                                <h5 className="text-sm font-medium tracking-tight">{render.title}</h5>
                                                                <p className="text-xs text-subtle font-light mt-1">{render.caption}</p>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                    <motion.div viewport={{ root: { current: scrollContainerRefs.current[project.id] }, amount: 0.15, margin: '0px -50px 0px -50px' }} className="w-[440px] sm:w-[540px] shrink-0 bg-background border border-border p-4 flex flex-col justify-between shadow-sm">
                                                        <div className="aspect-[4/3] w-full bg-border overflow-hidden mb-4 relative border border-border/60">
                                                            <iframe title={`${project.title} Map`} width="100%" height="100%" style={{ border: 0, filter: 'grayscale(0.7) contrast(1.1) invert(0.9) hue-rotate(180deg)' }} loading="lazy" allowFullScreen src={`https://maps.google.com/maps?q=${encodeURIComponent(project.coordinates)}&z=15&output=embed`} />
                                                            <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono tracking-wider border border-border flex items-center gap-1"><MapPin size={12} /> {project.coordinates}</div>
                                                        </div>
                                                        <div>
                                                            <h5 className="text-sm font-medium tracking-tight flex items-center justify-between">
                                                                <span>{project.location} {t.siteMap}</span>
                                                                <a href={`https://maps.google.com/?q=${encodeURIComponent(project.coordinates)}`} target="_blank" rel="noreferrer" className="text-xs font-mono text-subtle hover:text-foreground flex items-center gap-1">{t.openMap} <ArrowUpRight size={13} /></a>
                                                            </h5>
                                                        </div>
                                                    </motion.div>
                                                    <motion.div viewport={{ root: { current: scrollContainerRefs.current[project.id] }, amount: 0.15, margin: '0px -50px 0px -50px' }} className="w-[340px] shrink-0 bg-foreground text-background border border-foreground p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                                                        <div>
                                                            <div className="text-[10px] uppercase tracking-wider font-mono text-background/70 mb-2">{t.technicalDossier}</div>
                                                            <h4 className="text-xl font-medium tracking-tight mb-3">{t.downloadPresentation}</h4>
                                                            <p className="text-background/80 text-xs font-light leading-relaxed">{t.presentationDesc}</p>
                                                        </div>
                                                        <button onClick={() => alert(`Downloading...`)} className="w-full bg-background text-foreground py-3 text-xs font-medium tracking-wider uppercase hover:bg-background/90 transition-colors flex items-center justify-center gap-2 cursor-pointer mt-6"><FilePdf size={18} /> {t.downloadPdf}</button>
                                                    </motion.div>
                                                </div>
                                                <div className="flex md:hidden flex-col gap-6 pt-2">
                                                    <div className="w-full bg-background border border-border p-5">
                                                        <div className="text-[10px] uppercase tracking-wider font-mono text-subtle mb-1.5">{t.projectBrief}</div>
                                                        <h4 className="text-lg font-medium tracking-tight mb-2">{t.spatialConcept}</h4>
                                                        <p className="text-subtle text-xs font-light leading-relaxed mb-4">"{project.concept}"</p>
                                                        <p className="text-subtle text-xs font-light leading-relaxed mb-5">{project.narrative}</p>
                                                        <div className="space-y-2 pt-3 border-t border-border">
                                                            <div className="text-[10px] uppercase tracking-wider font-mono text-subtle flex items-center gap-1.5"><SquaresFour size={14} /> {t.materialPalette}</div>
                                                            <div className="flex flex-wrap gap-1.5">{project.materials.map((mat, i) => (<span key={i} className="text-[10px] font-mono px-2 py-0.5 bg-border/40 text-foreground border border-border/50">{mat}</span>))}</div>
                                                        </div>
                                                    </div>
                                                    {project.renders.map((render, i) => (
                                                        <div key={`m-render-${i}`} className="w-full bg-background border border-border p-3">
                                                            <div className="aspect-[4/3] w-full bg-border overflow-hidden mb-3 relative"><img src={render.image} alt={render.title} className="w-full h-full object-cover" /></div>
                                                            <h5 className="text-xs font-medium tracking-tight">{render.title}</h5>
                                                            <p className="text-[11px] text-subtle font-light mt-0.5">{render.caption}</p>
                                                        </div>
                                                    ))}
                                                    <div className="w-full bg-background border border-border p-3">
                                                        <div className="aspect-[4/3] w-full bg-border overflow-hidden mb-3 relative border border-border/60"><iframe title="Map" width="100%" height="100%" style={{ border: 0, filter: 'grayscale(0.7) contrast(1.1) invert(0.9) hue-rotate(180deg)' }} loading="lazy" allowFullScreen src={`https://maps.google.com/maps?q=${encodeURIComponent(project.coordinates)}&z=15&output=embed`} /></div>
                                                        <h5 className="text-xs font-medium tracking-tight flex items-center justify-between">
                                                            <span className="flex items-center gap-1"><MapPin size={14} /> {project.location}</span>
                                                            <a href={`https://maps.google.com/?q=${encodeURIComponent(project.coordinates)}`} target="_blank" rel="noreferrer" className="text-[11px] font-mono text-subtle hover:text-foreground flex items-center gap-1">{t.openMap} <ArrowUpRight size={12} /></a>
                                                        </h5>
                                                    </div>
                                                    <div className="w-full bg-foreground text-background border border-foreground p-5">
                                                        <div className="text-[9px] uppercase tracking-wider font-mono text-background/70 mb-1.5">{t.technicalDossier}</div>
                                                        <h4 className="text-base font-medium tracking-tight mb-2">{t.downloadPresentation}</h4>
                                                        <p className="text-background/80 text-xs font-light leading-relaxed">{t.presentationDesc}</p>
                                                        <button onClick={() => alert(`Downloading...`)} className="w-full bg-background text-foreground py-2.5 text-xs font-medium tracking-wider uppercase hover:bg-background/90 transition-colors flex items-center justify-center gap-2 cursor-pointer mt-4"><FilePdf size={16} /> {t.downloadPdf}</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
