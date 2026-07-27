import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Ruler, Calendar, ArrowUpRight, FilePdf, Compass, SquaresFour } from '@phosphor-icons/react';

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
        typology: 'Private Villa Architecture',
        location: 'València, Spain',
        year: '2025 – Present',
        area: '650 m²',
        materials: ['Exposed Fair-Face Concrete', 'Navona Travertine', 'Scorched Cedar', 'Triple-Glazed Low-E Glass'],
        heroImage: 'https://picsum.photos/seed/jm-residence-hero/1600/1000',
        concept: 'A monolithic concrete structure negotiating steep coastal topography. Cantilevered volumes frame panoramic Mediterranean views while creating self-shading microclimates.',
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
        typology: 'Corporate Headquarters',
        location: 'Zurich, Switzerland',
        year: '2025 – Present',
        area: '2,400 m²',
        materials: ['Recycled Structural Steel', 'Raw Jura Limestone', 'Perforated Acoustic Aluminum', 'Glulam Timber Trusses'],
        heroImage: 'https://picsum.photos/seed/jm-commercial-hero/1600/1000',
        concept: 'Transforming a 19th-century industrial masonry structure into a net-zero corporate headquarters through precise structural insertions and a multi-story biophilic atrium.',
        narrative: 'Commercial Beta synthesizes heritage preservation with forward-looking sustainable office design. The project retains the original brick outer envelope while carving out a central four-story glazed atrium that draws natural light deep into subterranean work spaces. Passive ventilation chimneys and solar-integrated glass facades reduce operational energy demand by over 60%.',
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
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [activeTab, setActiveTab] = useState<'renders' | 'plans'>('renders');

    // Close on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSelectedProject(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [selectedProject]);

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
    };

    return (
        <section id="work" className="px-6 lg:px-12 py-24 border-t border-border scroll-mt-20">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
            >
                <div>
                    <h2 className="text-3xl tracking-tight font-medium mb-4">Selected Commissions</h2>
                    <p className="text-subtle max-w-[50ch] font-light">
                        We approach each project as a unique response to its environment. Click any project card below to expand full architectural plans, renders, and site specs inline.
                    </p>
                </div>
                <div className="text-xs uppercase tracking-widest text-subtle font-medium border border-border px-3 py-1.5 self-start md:self-auto">
                    2 Active Commissions • 2025/2026
                </div>
            </motion.div>

            {/* Project Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
                {PROJECTS.map((project, idx) => (
                    <motion.div
                        key={project.id}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInUp}
                        onClick={() => {
                            setSelectedProject(project);
                            setActiveTab('renders');
                        }}
                        className={`group cursor-pointer ${idx === 1 ? 'md:mt-16' : ''}`}
                    >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-border mb-6">
                            <img
                                src={project.heroImage}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90 grayscale group-hover:grayscale-0"
                            />
                            {/* Ongoing Badge */}
                            <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-md px-3 py-1 text-[11px] uppercase tracking-wider text-foreground font-medium border border-border">
                                {project.status}
                            </div>
                            {/* Expand Hover Hint */}
                            <div className="absolute bottom-4 right-4 bg-foreground text-background px-3.5 py-1.5 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 shadow-lg">
                                Expand Case Study <ArrowUpRight size={14} weight="bold" />
                            </div>
                        </div>

                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="text-2xl font-medium tracking-tight group-hover:text-subtle transition-colors flex items-center gap-2">
                                {project.title}
                                <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-foreground" />
                            </h3>
                            <span className="text-xs text-subtle font-mono">{project.area}</span>
                        </div>
                        <p className="text-subtle text-sm font-light mb-2">{project.subtitle}</p>
                        <div className="flex items-center gap-4 text-xs text-subtle/80 font-mono">
                            <span className="flex items-center gap-1"><MapPin size={13} /> {project.location}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1"><Calendar size={13} /> {project.year}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* EXPANDED PROJECT MODAL / DRAWER */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto">
                        {/* Backdrop Blur */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="fixed inset-0 bg-background/80 backdrop-blur-md"
                        />

                        {/* Modal Container */}
                        <motion.div
                            initial={{ opacity: 0, y: 40, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 30, scale: 0.98 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full max-w-6xl max-h-[90vh] bg-background border border-border shadow-2xl flex flex-col overflow-hidden z-10 my-auto"
                        >
                            {/* Sticky Header Bar */}
                            <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-md px-6 py-5 border-b border-border flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 border border-border font-mono text-subtle">
                                            {selectedProject.status}
                                        </span>
                                        <span className="text-xs text-subtle font-light">{selectedProject.typology}</span>
                                    </div>
                                    <h3 className="text-2xl font-medium tracking-tight">{selectedProject.title}</h3>
                                </div>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="p-2.5 rounded-full hover:bg-border/50 text-foreground transition-colors cursor-pointer border border-border"
                                    aria-label="Close Project View"
                                >
                                    <X size={20} weight="bold" />
                                </button>
                            </div>

                            {/* Scrollable Content Body */}
                            <div className="overflow-y-auto p-6 lg:p-10 space-y-12">
                                {/* Hero Image Banner */}
                                <div className="relative aspect-[16/9] w-full bg-border overflow-hidden">
                                    <img
                                        src={selectedProject.heroImage}
                                        alt={selectedProject.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent flex items-end p-6 lg:p-8">
                                        <p className="text-foreground text-lg lg:text-xl font-light max-w-[65ch] leading-relaxed">
                                            "{selectedProject.concept}"
                                        </p>
                                    </div>
                                </div>

                                {/* Project Metrics Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-border/20 border border-border">
                                    <div>
                                        <span className="text-[10px] uppercase tracking-wider text-subtle block mb-1 font-mono">Location</span>
                                        <span className="text-sm font-medium flex items-center gap-1.5">
                                            <MapPin size={15} className="text-subtle" /> {selectedProject.location}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase tracking-wider text-subtle block mb-1 font-mono">Timeline</span>
                                        <span className="text-sm font-medium flex items-center gap-1.5">
                                            <Calendar size={15} className="text-subtle" /> {selectedProject.year}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase tracking-wider text-subtle block mb-1 font-mono">Gross Floor Area</span>
                                        <span className="text-sm font-medium flex items-center gap-1.5">
                                            <Ruler size={15} className="text-subtle" /> {selectedProject.area}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase tracking-wider text-subtle block mb-1 font-mono">Architectural Typology</span>
                                        <span className="text-sm font-medium flex items-center gap-1.5">
                                            <Compass size={15} className="text-subtle" /> {selectedProject.typology}
                                        </span>
                                    </div>
                                </div>

                                {/* Narrative & Materiality */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                    <div className="lg:col-span-7 space-y-4">
                                        <h4 className="text-lg font-medium tracking-tight">Architectural Concept & Execution</h4>
                                        <p className="text-subtle font-light leading-relaxed text-base">
                                            {selectedProject.narrative}
                                        </p>
                                    </div>
                                    <div className="lg:col-span-5 bg-border/30 p-6 border border-border space-y-4">
                                        <h4 className="text-sm font-medium tracking-tight uppercase tracking-wider text-subtle flex items-center gap-2">
                                            <SquaresFour size={16} /> Material Palette
                                        </h4>
                                        <ul className="space-y-2">
                                            {selectedProject.materials.map((mat, i) => (
                                                <li key={i} className="text-xs text-foreground font-mono flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 bg-foreground rounded-full" />
                                                    {mat}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Tabbed Gallery (Renders vs Plans) */}
                                <div className="space-y-6 pt-6 border-t border-border">
                                    <div className="flex items-center justify-between border-b border-border pb-4">
                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => setActiveTab('renders')}
                                                className={`text-sm font-medium tracking-tight transition-colors pb-1 border-b-2 cursor-pointer ${activeTab === 'renders'
                                                        ? 'border-foreground text-foreground'
                                                        : 'border-transparent text-subtle hover:text-foreground'
                                                    }`}
                                            >
                                                3D Renders & Visualizations ({selectedProject.renders.length})
                                            </button>
                                            <button
                                                onClick={() => setActiveTab('plans')}
                                                className={`text-sm font-medium tracking-tight transition-colors pb-1 border-b-2 cursor-pointer ${activeTab === 'plans'
                                                        ? 'border-foreground text-foreground'
                                                        : 'border-transparent text-subtle hover:text-foreground'
                                                    }`}
                                            >
                                                Floor Plans & Technical Drawings ({selectedProject.plans.length})
                                            </button>
                                        </div>
                                    </div>

                                    {/* Gallery Items */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {(activeTab === 'renders' ? selectedProject.renders : selectedProject.plans).map((item, index) => (
                                            <div key={index} className="group bg-border/20 border border-border p-3 space-y-3">
                                                <div className="aspect-[4/3] w-full bg-border overflow-hidden relative">
                                                    <img
                                                        src={item.image}
                                                        alt={item.title}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                </div>
                                                <div>
                                                    <h5 className="text-sm font-medium tracking-tight mb-1">{item.title}</h5>
                                                    <p className="text-xs text-subtle font-light">{item.caption}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Download PDF CTA */}
                                <div className="p-8 bg-foreground text-background flex flex-col sm:flex-row items-center justify-between gap-6">
                                    <div>
                                        <h4 className="text-lg font-medium tracking-tight mb-1">Download Full Commission Brief</h4>
                                        <p className="text-background/80 text-xs font-light max-w-[45ch]">
                                            Request high-resolution architectural documentation and technical drawings for {selectedProject.title}.
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => alert(`Downloading high-resolution presentation PDF for ${selectedProject.title}...`)}
                                        className="bg-background text-foreground px-5 py-2.5 text-xs font-medium tracking-wider uppercase hover:bg-background/90 transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
                                    >
                                        <FilePdf size={18} /> Download Portfolio PDF
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
