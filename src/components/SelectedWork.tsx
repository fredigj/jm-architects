import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Ruler, ArrowRight, FilePdf, Compass, SquaresFour, CaretLeft, CaretRight, HandGrabbing } from '@phosphor-icons/react';

interface Project {
    id: string;
    title: string;
    subtitle: string;
    status: string;
    typology: string;
    location: string;
    year: string;
    area: string;
    materials: string[];
    heroImage: string;
    concept: string;
    narrative: string;
    renders: { title: string; image: string; caption: string }[];
    plans: { title: string; image: string; caption: string }[];
}

const PROJECTS: Project[] = [
    {
        id: 'residence-alpha',
        title: 'Residence Alpha',
        subtitle: 'Residential Architecture & Interior Execution',
        status: 'Ongoing / Construction Phase',
        typology: 'Private Villa',
        location: 'València, Spain',
        year: '2025 – Present',
        area: '650 m²',
        materials: ['Exposed Fair-Face Concrete', 'Navona Travertine', 'Scorched Cedar', 'Triple-Glazed Low-E Glass'],
        heroImage: 'https://picsum.photos/seed/jm-residence-hero/1600/1000',
        concept: 'A monolithic concrete structure negotiating steep coastal topography with self-shading microclimates.',
        narrative: 'Residence Alpha balances raw structural expression with warm interior materiality. Positioned on a steep 35-degree incline, the building is carved directly into the limestone bedrock. The upper pavilion contains living and dining areas bounded by floor-to-ceiling glass, while the cantilevered lower level houses private suites and a recessed infinity water patio.',
        renders: [
            {
                title: 'Exterior South Facade Render',
                image: 'https://picsum.photos/seed/jm-residence-ext/1200/800',
                caption: 'Cantilevered concrete volumes with integrated thermal break engineering.'
            },
            {
                title: 'Interior Living Pavilion Render',
                image: 'https://picsum.photos/seed/jm-residence-int/1200/800',
                caption: 'Flush floor-to-ceiling glazing paired with polished terrazzo and travertine floors.'
            },
            {
                title: 'Courtyard & Pool Elevation',
                image: 'https://picsum.photos/seed/jm-residence-pool/1200/800',
                caption: 'Recessed subterranean pool patio framing sea horizon.'
            }
        ],
        plans: [
            {
                title: 'Level 01 — Site & Ground Floor Plan',
                image: 'https://picsum.photos/seed/jm-residence-plan1/1200/800',
                caption: 'Architectural floor plan showing spatial circulation and interior partition walls.'
            },
            {
                title: 'North-South Cross Section',
                image: 'https://picsum.photos/seed/jm-residence-section/1200/800',
                caption: 'Structural section detailing rock anchors and cantilevered foundation steel.'
            }
        ]
    },
    {
        id: 'commercial-beta',
        title: 'Commercial Beta',
        subtitle: 'Commercial Headquarters & Adaptive Reuse',
        status: 'Ongoing / Permitting & Foundation',
        typology: 'Corporate HQ',
        location: 'Zurich, Switzerland',
        year: '2025 – Present',
        area: '2,400 m²',
        materials: ['Recycled Structural Steel', 'Raw Jura Limestone', 'Perforated Acoustic Aluminum', 'Glulam Timber Trusses'],
        heroImage: 'https://picsum.photos/seed/jm-commercial-hero/1600/1000',
        concept: 'Transforming a 19th-century industrial masonry structure into a net-zero corporate headquarters.',
        narrative: 'Commercial Beta synthesizes heritage preservation with forward-looking sustainable office design. The project retains the original brick outer envelope while carving out a central four-story glazed atrium that draws natural light deep into subterranean work spaces. Passive ventilation chimneys reduce operational energy demand by over 60%.',
        renders: [
            {
                title: 'Street Facing Facade Render',
                image: 'https://picsum.photos/seed/jm-comm-ext/1200/800',
                caption: 'Restored brick facade combined with custom bronze curtain wall framing.'
            },
            {
                title: 'Central Atrium & Skylight',
                image: 'https://picsum.photos/seed/jm-comm-atrium/1200/800',
                caption: '4-story timber atrium acting as a natural ventilation chimney and social hub.'
            },
            {
                title: 'Executive Lounge & Terrace',
                image: 'https://picsum.photos/seed/jm-comm-lounge/1200/800',
                caption: 'Rooftop garden terrace with integrated rainwater harvesting system.'
            }
        ],
        plans: [
            {
                title: 'Atrium Level Structural Layout',
                image: 'https://picsum.photos/seed/jm-comm-plan/1200/800',
                caption: 'Structural floor plan showing steel column grid and central elevator core.'
            },
            {
                title: 'Facade & Solar Insulation Detail',
                image: 'https://picsum.photos/seed/jm-comm-detail/1200/800',
                caption: 'Permitting technical detail of triple-glazed acoustic barrier.'
            }
        ]
    }
];

export default function SelectedWork() {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeftPos, setScrollLeftPos] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
    const scrollContainerRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

    // Detect screen width for responsive behavior
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Lock page scrolling ONLY on desktop when a project is expanded
    useEffect(() => {
        if (expandedId && !isMobile) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [expandedId, isMobile]);

    // Attach wheel listener to translate vertical scroll to horizontal track scroll (desktop only)
    useEffect(() => {
        if (!expandedId || isMobile) return;

        const el = scrollContainerRefs.current[expandedId];
        if (!el) return;

        const handleWheel = (e: WheelEvent) => {
            e.preventDefault();
            el.scrollLeft += e.deltaY * 1.5;
        };

        el.addEventListener('wheel', handleWheel, { passive: false });
        return () => {
            el.removeEventListener('wheel', handleWheel);
        };
    }, [expandedId, isMobile]);

    const toggleExpand = (id: string) => {
        if (expandedId === id) {
            setExpandedId(null);
        } else {
            setExpandedId(id);
            // Centering auto-scroll timed precisely with expansion
            setTimeout(() => {
                const cardEl = cardRefs.current[id];
                if (cardEl) {
                    cardEl.scrollIntoView({ behavior: 'smooth', block: isMobile ? 'start' : 'center' });
                }
            }, 350);
        }
    };

    const scrollRight = (id: string) => {
        const el = scrollContainerRefs.current[id];
        if (el) el.scrollBy({ left: 480, behavior: 'smooth' });
    };

    const scrollLeft = (id: string) => {
        const el = scrollContainerRefs.current[id];
        if (el) el.scrollBy({ left: -480, behavior: 'smooth' });
    };

    // Drag to scroll handlers (desktop only)
    const handleMouseDown = (e: React.MouseEvent, id: string) => {
        if (isMobile) return;
        const el = scrollContainerRefs.current[id];
        if (!el) return;
        setIsDragging(true);
        setStartX(e.pageX - el.offsetLeft);
        setScrollLeftPos(el.scrollLeft);
    };

    const handleMouseLeaveOrUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e: React.MouseEvent, id: string) => {
        if (!isDragging || isMobile) return;
        const el = scrollContainerRefs.current[id];
        if (!el) return;
        e.preventDefault();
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
            <div className="px-4 sm:px-12 md:px-20 lg:px-32 max-w-[1450px] mx-auto">
                {/* Section Header */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <h2 className="text-2xl sm:text-3xl tracking-tight font-medium mb-3">Selected Commissions</h2>
                        <p className="text-subtle max-w-[55ch] font-light text-xs sm:text-sm leading-relaxed">
                            Click any project below to zoom into details. On desktop, drag or scroll your wheel to explore horizontally. On mobile, scroll naturally down to view full drawings and renders.
                        </p>
                    </div>
                    <div className="text-[11px] sm:text-xs uppercase tracking-widest text-subtle font-mono border border-border px-3 py-1.5 self-start md:self-auto">
                        2 Active Commissions • 2025/2026
                    </div>
                </motion.div>

                {/* Compact Project Cards & Responsive Inline Details */}
                <div className="space-y-8 sm:space-y-12">
                    {PROJECTS.map((project) => {
                        const isExpanded = expandedId === project.id;

                        return (
                            <motion.div
                                key={project.id}
                                ref={(el) => {
                                    cardRefs.current[project.id] = el;
                                }}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.1 }}
                                variants={fadeInUp}
                                animate={{
                                    scale: isExpanded ? (isMobile ? 1.01 : 1.06) : 1,
                                    boxShadow: isExpanded ? '0 30px 60px -15px rgba(0,0,0,0.3)' : 'none'
                                }}
                                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                                className={`border border-border transition-colors duration-500 overflow-hidden ${isExpanded ? 'bg-background z-20 relative' : 'bg-background z-0'
                                    }`}
                            >
                                {/* COMPACT CARD ROW (CLICKABLE HEADER) */}
                                <div
                                    onClick={() => toggleExpand(project.id)}
                                    className="p-5 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 cursor-pointer hover:bg-border/20 transition-colors group"
                                >
                                    <div className="flex items-center gap-4 sm:gap-6">
                                        {/* Compact Thumbnail Image */}
                                        <div className="w-20 h-16 sm:w-36 sm:h-26 bg-border overflow-hidden shrink-0 relative">
                                            <motion.img
                                                src={project.heroImage}
                                                alt={project.title}
                                                className="w-full h-full object-cover opacity-90 grayscale group-hover:grayscale-0"
                                                whileHover={{ scale: 1.1 }}
                                                transition={{ duration: 0.5 }}
                                            />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2.5 mb-1">
                                                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider px-2 py-0.5 border border-border font-mono text-subtle">
                                                    {project.status}
                                                </span>
                                                <span className="text-xs text-subtle font-light hidden sm:inline">{project.typology}</span>
                                            </div>
                                            <h3 className="text-xl sm:text-3xl font-medium tracking-tight group-hover:text-subtle transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="text-subtle text-xs font-light mt-0.5 max-w-[45ch] line-clamp-1">{project.subtitle}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between md:justify-end gap-4 sm:gap-6 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-border">
                                        <div className="text-left md:text-right text-[11px] sm:text-xs font-mono text-subtle space-y-0.5">
                                            <div className="flex items-center md:justify-end gap-1"><MapPin size={12} /> {project.location}</div>
                                            <div className="flex items-center md:justify-end gap-1"><Ruler size={12} /> {project.area}</div>
                                        </div>
                                        <button
                                            className={`px-4 sm:px-5 py-2 sm:py-2.5 text-xs font-medium border transition-colors flex items-center gap-2 cursor-pointer ${isExpanded
                                                    ? 'bg-foreground text-background border-foreground'
                                                    : 'bg-background text-foreground border-border hover:bg-border/40'
                                                }`}
                                        >
                                            {isExpanded ? 'Close Details ✕' : 'View Details ➔'}
                                        </button>
                                    </div>
                                </div>

                                {/* INLINE EXPANDED DETAILS (DESKTOP HORIZONTAL TRACK vs MOBILE VERTICAL STACK) */}
                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0, y: -15 }}
                                            animate={{ height: 'auto', opacity: 1, y: 0 }}
                                            exit={{ height: 0, opacity: 0, y: -15 }}
                                            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                                            className="border-t border-border bg-border/10"
                                        >
                                            <div className="p-4 sm:p-8 lg:p-10">
                                                {/* Desktop Track Control Bar */}
                                                <div className="hidden md:flex items-center justify-between mb-6">
                                                    <div className="flex items-center gap-3 text-xs font-mono text-subtle uppercase tracking-wider">
                                                        <span className="flex items-center gap-1.5 text-foreground font-medium">
                                                            <HandGrabbing size={15} /> Drag or Scroll Mouse Wheel
                                                        </span>
                                                        <span>•</span>
                                                        <span className="flex items-center gap-1">
                                                            Pan Right <ArrowRight size={14} className="animate-pulse text-foreground" />
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => scrollLeft(project.id)}
                                                            className="p-2.5 border border-border bg-background hover:bg-border/30 text-foreground transition-colors cursor-pointer"
                                                            title="Scroll Left"
                                                        >
                                                            <CaretLeft size={16} />
                                                        </button>
                                                        <button
                                                            onClick={() => scrollRight(project.id)}
                                                            className="p-2.5 border border-border bg-background hover:bg-border/30 text-foreground transition-colors cursor-pointer"
                                                            title="Scroll Right"
                                                        >
                                                            <CaretRight size={16} />
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* DESKTOP SCROLL TRACK (HORIZONTAL) */}
                                                <div
                                                    ref={(el) => {
                                                        scrollContainerRefs.current[project.id] = el;
                                                    }}
                                                    onMouseDown={(e) => handleMouseDown(e, project.id)}
                                                    onMouseLeave={handleMouseLeaveOrUp}
                                                    onMouseUp={handleMouseLeaveOrUp}
                                                    onMouseMove={(e) => handleMouseMove(e, project.id)}
                                                    className={`hidden md:flex gap-6 overflow-x-auto pb-4 select-none scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${isDragging ? 'cursor-grabbing' : 'cursor-grab'
                                                        }`}
                                                >
                                                    {/* CARD 1: OVERVIEW & SPECS */}
                                                    <motion.div
                                                        initial={{ opacity: 0.2, scale: 0.93, x: 40 }}
                                                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                                        viewport={{ root: { current: scrollContainerRefs.current[project.id] }, amount: 0.15, margin: '0px -50px 0px -50px' }}
                                                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                                                        className="w-[340px] sm:w-[420px] shrink-0 bg-background border border-border p-6 sm:p-8 flex flex-col justify-between shadow-sm"
                                                    >
                                                        <div>
                                                            <div className="text-[10px] uppercase tracking-wider font-mono text-subtle mb-2">Project Brief</div>
                                                            <h4 className="text-xl font-medium tracking-tight mb-3">Spatial Concept</h4>
                                                            <p className="text-subtle text-xs font-light leading-relaxed mb-5">
                                                                "{project.concept}"
                                                            </p>
                                                            <p className="text-subtle text-xs font-light leading-relaxed mb-6">
                                                                {project.narrative}
                                                            </p>
                                                        </div>

                                                        <div className="space-y-3 pt-4 border-t border-border">
                                                            <div className="text-[10px] uppercase tracking-wider font-mono text-subtle flex items-center gap-1.5">
                                                                <SquaresFour size={14} /> Material Palette
                                                            </div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {project.materials.map((mat, i) => (
                                                                    <span key={i} className="text-[11px] font-mono px-2 py-1 bg-border/40 text-foreground border border-border/50">
                                                                        {mat}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </motion.div>

                                                    {/* CARD 2: MAIN HERO RENDER */}
                                                    <motion.div
                                                        initial={{ opacity: 0.2, scale: 0.93, x: 40 }}
                                                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                                        viewport={{ root: { current: scrollContainerRefs.current[project.id] }, amount: 0.15, margin: '0px -50px 0px -50px' }}
                                                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                                                        className="w-[480px] sm:w-[580px] shrink-0 bg-background border border-border p-4 flex flex-col justify-between shadow-sm group/card"
                                                    >
                                                        <div className="aspect-[16/10] w-full bg-border overflow-hidden mb-4 relative">
                                                            <motion.img
                                                                src={project.heroImage}
                                                                alt={project.title}
                                                                whileHover={{ scale: 1.05 }}
                                                                transition={{ duration: 0.5 }}
                                                                className="w-full h-full object-cover pointer-events-none"
                                                            />
                                                            <span className="absolute top-3 left-3 bg-background/90 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono tracking-wider border border-border">
                                                                Main Visual
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <h5 className="text-sm font-medium tracking-tight">Primary Site & Form Concept</h5>
                                                            <p className="text-xs text-subtle font-light mt-1">High-resolution exterior render framing primary spatial orientation.</p>
                                                        </div>
                                                    </motion.div>

                                                    {/* CARDS 3+: RENDERS GALLERY */}
                                                    {project.renders.map((render, i) => (
                                                        <motion.div
                                                            key={`render-${i}`}
                                                            initial={{ opacity: 0.2, scale: 0.93, x: 40 }}
                                                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                                            viewport={{ root: { current: scrollContainerRefs.current[project.id] }, amount: 0.15, margin: '0px -50px 0px -50px' }}
                                                            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                                                            className="w-[420px] sm:w-[500px] shrink-0 bg-background border border-border p-4 flex flex-col justify-between shadow-sm group/card"
                                                        >
                                                            <div className="aspect-[4/3] w-full bg-border overflow-hidden mb-4 relative">
                                                                <motion.img
                                                                    src={render.image}
                                                                    alt={render.title}
                                                                    whileHover={{ scale: 1.05 }}
                                                                    transition={{ duration: 0.5 }}
                                                                    className="w-full h-full object-cover pointer-events-none"
                                                                />
                                                                <span className="absolute top-3 left-3 bg-background/90 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono tracking-wider border border-border">
                                                                    Visualization 0{i + 1}
                                                                </span>
                                                            </div>
                                                            <div>
                                                                <h5 className="text-sm font-medium tracking-tight">{render.title}</h5>
                                                                <p className="text-xs text-subtle font-light mt-1">{render.caption}</p>
                                                            </div>
                                                        </motion.div>
                                                    ))}

                                                    {/* CARDS N+: FLOOR PLANS & TECHNICAL DRAWINGS */}
                                                    {project.plans.map((plan, i) => (
                                                        <motion.div
                                                            key={`plan-${i}`}
                                                            initial={{ opacity: 0.2, scale: 0.93, x: 40 }}
                                                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                                            viewport={{ root: { current: scrollContainerRefs.current[project.id] }, amount: 0.15, margin: '0px -50px 0px -50px' }}
                                                            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                                                            className="w-[420px] sm:w-[500px] shrink-0 bg-background border border-border p-4 flex flex-col justify-between shadow-sm group/card"
                                                        >
                                                            <div className="aspect-[4/3] w-full bg-border overflow-hidden mb-4 relative">
                                                                <motion.img
                                                                    src={plan.image}
                                                                    alt={plan.title}
                                                                    whileHover={{ scale: 1.05 }}
                                                                    transition={{ duration: 0.5 }}
                                                                    className="w-full h-full object-cover mix-blend-multiply opacity-90 pointer-events-none"
                                                                />
                                                                <span className="absolute top-3 left-3 bg-background/90 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono tracking-wider border border-border flex items-center gap-1">
                                                                    <Compass size={12} /> Technical Plan 0{i + 1}
                                                                </span>
                                                            </div>
                                                            <div>
                                                                <h5 className="text-sm font-medium tracking-tight">{plan.title}</h5>
                                                                <p className="text-xs text-subtle font-light mt-1">{plan.caption}</p>
                                                            </div>
                                                        </motion.div>
                                                    ))}

                                                    {/* FINAL CARD: DOWNLOAD PDF BRIEF */}
                                                    <motion.div
                                                        initial={{ opacity: 0.2, scale: 0.93, x: 40 }}
                                                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                                        viewport={{ root: { current: scrollContainerRefs.current[project.id] }, amount: 0.15, margin: '0px -50px 0px -50px' }}
                                                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                                                        className="w-[340px] shrink-0 bg-foreground text-background border border-foreground p-6 sm:p-8 flex flex-col justify-between shadow-sm"
                                                    >
                                                        <div>
                                                            <div className="text-[10px] uppercase tracking-wider font-mono text-background/70 mb-2">Technical Dossier</div>
                                                            <h4 className="text-xl font-medium tracking-tight mb-3">Download Complete Presentation</h4>
                                                            <p className="text-background/80 text-xs font-light leading-relaxed">
                                                                Includes high-resolution vector elevations, structural cross-sections, and complete material schedules for {project.title}.
                                                            </p>
                                                        </div>
                                                        <button
                                                            onClick={() => alert(`Downloading high-resolution presentation PDF for ${project.title}...`)}
                                                            className="w-full bg-background text-foreground py-3 text-xs font-medium tracking-wider uppercase hover:bg-background/90 transition-colors flex items-center justify-center gap-2 cursor-pointer mt-6"
                                                        >
                                                            <FilePdf size={18} /> Download Portfolio PDF
                                                        </button>
                                                    </motion.div>
                                                </div>

                                                {/* MOBILE VERTICAL STACKED STREAM (RESPONSIVE FOR PHONES & SMALL TABLETS) */}
                                                <div className="flex md:hidden flex-col gap-6 pt-2">
                                                    {/* MOBILE ITEM 1: BRIEF */}
                                                    <div className="w-full bg-background border border-border p-5">
                                                        <div className="text-[10px] uppercase tracking-wider font-mono text-subtle mb-1.5">Project Brief</div>
                                                        <h4 className="text-lg font-medium tracking-tight mb-2">Spatial Concept</h4>
                                                        <p className="text-subtle text-xs font-light leading-relaxed mb-4">
                                                            "{project.concept}"
                                                        </p>
                                                        <p className="text-subtle text-xs font-light leading-relaxed mb-5">
                                                            {project.narrative}
                                                        </p>
                                                        <div className="space-y-2 pt-3 border-t border-border">
                                                            <div className="text-[10px] uppercase tracking-wider font-mono text-subtle flex items-center gap-1.5">
                                                                <SquaresFour size={14} /> Material Palette
                                                            </div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {project.materials.map((mat, i) => (
                                                                    <span key={i} className="text-[10px] font-mono px-2 py-0.5 bg-border/40 text-foreground border border-border/50">
                                                                        {mat}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* MOBILE ITEM 2: HERO VISUAL */}
                                                    <div className="w-full bg-background border border-border p-3">
                                                        <div className="aspect-[16/10] w-full bg-border overflow-hidden mb-3 relative">
                                                            <img src={project.heroImage} alt={project.title} className="w-full h-full object-cover" />
                                                            <span className="absolute top-2.5 left-2.5 bg-background/90 backdrop-blur-md px-2 py-0.5 text-[9px] uppercase font-mono tracking-wider border border-border">
                                                                Main Visual
                                                            </span>
                                                        </div>
                                                        <h5 className="text-xs font-medium tracking-tight">Primary Site & Form Concept</h5>
                                                    </div>

                                                    {/* MOBILE RENDERS */}
                                                    {project.renders.map((render, i) => (
                                                        <div key={`m-render-${i}`} className="w-full bg-background border border-border p-3">
                                                            <div className="aspect-[4/3] w-full bg-border overflow-hidden mb-3 relative">
                                                                <img src={render.image} alt={render.title} className="w-full h-full object-cover" />
                                                                <span className="absolute top-2.5 left-2.5 bg-background/90 backdrop-blur-md px-2 py-0.5 text-[9px] uppercase font-mono tracking-wider border border-border">
                                                                    Visualization 0{i + 1}
                                                                </span>
                                                            </div>
                                                            <h5 className="text-xs font-medium tracking-tight">{render.title}</h5>
                                                            <p className="text-[11px] text-subtle font-light mt-0.5">{render.caption}</p>
                                                        </div>
                                                    ))}

                                                    {/* MOBILE TECHNICAL PLANS */}
                                                    {project.plans.map((plan, i) => (
                                                        <div key={`m-plan-${i}`} className="w-full bg-background border border-border p-3">
                                                            <div className="aspect-[4/3] w-full bg-border overflow-hidden mb-3 relative">
                                                                <img src={plan.image} alt={plan.title} className="w-full h-full object-cover mix-blend-multiply opacity-90" />
                                                                <span className="absolute top-2.5 left-2.5 bg-background/90 backdrop-blur-md px-2 py-0.5 text-[9px] uppercase font-mono tracking-wider border border-border flex items-center gap-1">
                                                                    <Compass size={11} /> Technical Plan 0{i + 1}
                                                                </span>
                                                            </div>
                                                            <h5 className="text-xs font-medium tracking-tight">{plan.title}</h5>
                                                            <p className="text-[11px] text-subtle font-light mt-0.5">{plan.caption}</p>
                                                        </div>
                                                    ))}

                                                    {/* MOBILE PDF CTA */}
                                                    <div className="w-full bg-foreground text-background border border-foreground p-5">
                                                        <div className="text-[9px] uppercase tracking-wider font-mono text-background/70 mb-1.5">Technical Dossier</div>
                                                        <h4 className="text-base font-medium tracking-tight mb-2">Download Presentation PDF</h4>
                                                        <p className="text-background/80 text-xs font-light leading-relaxed">
                                                            Includes vector elevations, structural sections, and complete material schedules for {project.title}.
                                                        </p>
                                                        <button
                                                            onClick={() => alert(`Downloading presentation PDF for ${project.title}...`)}
                                                            className="w-full bg-background text-foreground py-2.5 text-xs font-medium tracking-wider uppercase hover:bg-background/90 transition-colors flex items-center justify-center gap-2 cursor-pointer mt-4"
                                                        >
                                                            <FilePdf size={16} /> Download Portfolio PDF
                                                        </button>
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
