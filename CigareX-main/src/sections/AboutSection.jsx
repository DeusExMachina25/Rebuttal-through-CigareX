import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CITY_CONFIG } from "../data/constants";
import { useParallaxTilt } from "../hooks/useParallaxTilt";

const TimelineItem = ({ stage, idx }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-stretch gap-6 group"
        >
            <div className="flex-shrink-0 w-16 text-right pt-4 relative">
                {/* Timeline Line extending down */}
                <div className="absolute right-[-25px] top-8 bottom-[-100%] w-0.5 bg-gray-200 group-last:hidden" />
                {/* Timeline Dot */}
                <div className={`absolute right-[-29px] top-6 w-3 h-3 rounded-full border-2 transition-colors ${isOpen ? 'border-brand-orange bg-brand-orange shadow-[0_0_10px_rgba(217,90,43,0.5)]' : 'border-gray-300 bg-white group-hover:border-brand-orange'}`} />

                <span className={`text-3xl font-bold transition-colors ${isOpen ? 'text-[#D97706]' : 'text-gray-400 group-hover:text-[#D97706]'}`}>
                    {stage.year}<span className="text-sm">yr</span>
                </span>
            </div>

            <div className="flex-grow pl-6 pb-6">
                <div
                    className={`cursor-pointer transition-all duration-300 p-5 rounded-md border ${isOpen ? 'border-brand-orange bg-[var(--color-paper-white)] shadow-md' : 'border-gray-100 bg-white hover:border-gray-300 hover:shadow-sm'}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-lg text-gray-900">{stage.event}</h4>
                        <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            className={`text-sm ${isOpen ? 'text-brand-orange' : 'text-gray-400'}`}
                        >
                            ▼
                        </motion.div>
                    </div>

                    <p className={`font-serif text-sm transition-colors ${isOpen ? 'text-gray-900 font-bold' : 'text-gray-500'}`}>
                        {stage.toxins}
                    </p>

                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden mt-4 pt-4 border-t border-gray-200/60"
                            >
                                <div className="text-sm text-gray-700 leading-relaxed space-y-4">
                                    <p>{stage.description}</p>

                                    {stage.metric && (
                                        <div className="bg-orange-50/50 p-4 border-l-2 border-brand-orange flex flex-col gap-1 rounded-r-sm">
                                            <span className="font-mono text-xs uppercase tracking-widest text-[#D97706] font-bold">Scientific Evidence / Impact Metric</span>
                                            <span className="font-serif text-gray-900 text-base">{stage.metric}</span>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};

const MissionCard = ({ children }) => {
    const tiltRef = useParallaxTilt({ maxTilt: 5, scale: 1.02, glare: true, perspective: '1200px' });
    return (
        <div ref={tiltRef} className="bg-white/80 backdrop-blur border border-white shadow-xl rounded-lg p-8 my-10 relative overflow-hidden group">
            {/* Subtle decorative accent */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-brand-orange to-black opacity-80" />
            <div className="relative z-10">
                {children}
            </div>
            {/* Background floating element for premium glassmorphism feel */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-orange/10 transition-colors duration-700" />
        </div>
    );
};

export const AboutSection = () => {
    const degradationStages = [
        {
            year: 0,
            event: "Cigarette discarded",
            toxins: "Full toxic load present",
            description: "The moment a cigarette filter is improperly disposed of, it begins its environmental journey. Immediate exposure to moisture begins the leaching process almost instantly.",
            metric: "Filters retain ~12,000 synthetic plastic fibers and trap heavy metals from combustion."
        },
        {
            year: 2,
            event: "Surface breakdown begins",
            toxins: "Nicotine & heavy metals leach",
            description: "UV exposure and physical weathering weaken the structural integrity of the cellulose acetate. Soluble toxins like nicotine, arsenic, and lead are rapidly released into surrounding soil or water.",
            metric: "A single stub can contaminate up to 500 liters of water to toxic levels for aquatic micro-organisms."
        },
        {
            year: 5,
            event: "Fiber fragmentation",
            toxins: "Macro-plastics enter ecosystem",
            description: "The paper wrapper degrades completely, leaving the synthetic filter exposed. Under environmental stress (especially in high-UV tropical scenarios like Hyderabad), the filter structural bonds break down into macroscopic fibers.",
            metric: "Approximately 30% mass degradation occurs, leaving the core synthetic polymer intact."
        },
        {
            year: 10,
            event: "Microplastic formation",
            toxins: "Persistent contamination",
            description: "The macroscopic fibers fragment further into microplastics (<5mm). These particles are highly mobile, easily entering municipal drainage systems, water treatment facilities, and ultimately the food chain.",
            metric: "Millions of microparticles are disbursed, becoming impossible to filter out via municipal water treatment."
        },
        {
            year: 15,
            event: "Partial degradation complete",
            toxins: "Residual synthetic fibers remain",
            description: "Even after a decade and a half, cellulose acetate is not fully biodegradable. In closed or temperate systems (like Leuven), residual fibers persist indefinitely in sediment layers or landfill sites.",
            metric: "Irreversible accumulation in the environment; zero molecular breakdown."
        }
    ];

    return (
        <section id="about" className="min-h-screen flex flex-col items-center justify-center px-6 py-24 relative z-40 bg-gradient-to-b from-transparent via-[#F5F5F2]/95 to-[#F5F5F2]">
            <div className="max-w-4xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">About This Project</h2>

                    <div className="prose prose-lg font-serif mb-12">
                        <p className="text-xl leading-relaxed text-gray-700 mb-6">
                            <strong>.END YOUR SMOKE HERE.</strong> is an interactive visualization tool that reveals the
                            environmental consequences of cigarette waste in urban ecosystems. Through scientifically
                            accurate models, we trace the 15-year journey of cellulose acetate filters as they fragment,
                            leach toxins, and persist in our environment.<sup className="ml-1"><a href="#sources" className="text-brand-orange font-bold hover:underline">[3]</a></sup>
                        </p>

                        <p className="text-lg leading-relaxed text-gray-600 mb-6">
                            By comparing {CITY_CONFIG.leuven.displayName} and {CITY_CONFIG.hyderabad.displayName},
                            this project demonstrates how local environmental physics—UV exposure, precipitation patterns,
                            and infrastructure—shape the impact of individual habits on municipal ecosystems.
                        </p>

                        <MissionCard>
                            <h3 className="font-bold text-3xl mb-4 tracking-tight text-gray-900">Our Mission</h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                To make the invisible visible. Every cigarette butt represents a point source of plastic
                                pollution that will persist for over a decade.<sup className="ml-1"><a href="#sources" className="text-brand-orange font-bold hover:underline">[1]</a></sup> This tool empowers individuals to understand
                                their contribution and municipalities to quantify remediation needs.
                            </p>
                        </MissionCard>
                    </div>

                    {/* Degradation Timeline */}
                    <div className="bg-white p-8 border border-gray-200 shadow-xl rounded-lg mt-16 mb-12">
                        <div className="mb-10 text-center">
                            <h3 className="text-3xl font-black tracking-tight mb-2">15-Year Degradation Timeline</h3>
                            <p className="text-sm text-gray-500 font-serif">Interactive analysis of cellulose acetate deterioration</p>
                        </div>

                        <div className="space-y-2 mt-8">
                            {degradationStages.map((stage, idx) => (
                                <TimelineItem key={idx} stage={stage} idx={idx} />
                            ))}
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="mt-12 bg-black text-white p-10 text-center rounded-lg shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 skew-x-[-18deg] transition-all duration-700 group-hover:left-full group-hover:opacity-100" />
                        <div className="relative z-10">
                            <h3 className="relative inline-block overflow-hidden text-3xl font-black tracking-tight mb-4 text-brand-orange">
                                <span className="relative z-10">Take Action</span>
                                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/55 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100" />
                            </h3>
                            <p className="text-gray-300 mb-6 text-lg font-serif">
                                Use portable ashtrays. Dispose in designated bins. Protect groundwater sinks.
                            </p>
                            <p className="text-sm text-gray-400 font-mono uppercase tracking-widest">
                                Small habits create systemic change.
                            </p>
                            <p className="relative mt-2 overflow-hidden text-sm text-gray-300 font-mono">
                                <span className="relative z-10">Either Butt it Out or Don't Butt In.</span>
                                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#D97706]/70 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100" />
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
