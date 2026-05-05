import { motion } from "framer-motion";
import { IMPACT_METRICS, CITY_ENVIRONMENTAL_FACTORS } from "../data/constants";
import { useParallaxTilt } from "../hooks/useParallaxTilt";

const DioramaCard = ({ children, className = "" }) => {
    const tiltRef = useParallaxTilt({ maxTilt: 6, scale: 1.01, glare: true, perspective: '800px' });
    return (
        <div ref={tiltRef} className={`${className}`}>
            {children}
        </div>
    );
};

const PhysicsCard = ({ children, className = "" }) => {
    const tiltRef = useParallaxTilt({ maxTilt: 12, scale: 1.04, glare: true });
    return (
        <div ref={tiltRef} className={`${className}`}>
            {children}
        </div>
    );
};

const microplasticParticles = Array.from({ length: 12 }, (_, i) => ({
    x: [((i * 17) % 10) - 5, ((i * 31) % 40) - 20],
    y: [((i * 19) % 10) - 5, ((i * 29) % 40) - 20],
    duration: 1.5 + (i % 5) * 0.16,
    rotate: (i * 41) % 360,
}));

export const MethodologySection = () => {
    return (
        <section id="methodology" className="min-h-screen flex flex-col items-center justify-center px-6 py-24 relative z-40 bg-[#F5F5F2]">
            <div className="max-w-4xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">Methodology</h2>

                    <div className="prose prose-lg font-serif mb-12">
                        <p className="text-xl leading-relaxed text-gray-700 mb-8">
                            Our calculations are based on peer-reviewed scientific literature and municipal data sources.
                            All impact metrics incorporate city-specific environmental physics to ensure accuracy.
                        </p>
                    </div>

                    {/* Core Calculations — Deep 3D Diorama */}
                    <DioramaCard className="bg-white p-8 border border-gray-200 shadow-lg mb-8 rounded-sm">
                        <h3 className="text-3xl font-bold mb-6 tracking-tight">Core Impact Calculations</h3>

                        <div className="grid gap-6 md:grid-cols-3">
                            <div className="rounded-sm border border-blue-100 border-l-4 border-l-blue-600 bg-white p-6 shadow-md">
                                <h4 className="font-bold text-lg mb-4">Water Contamination</h4>
                                <div className="flex min-h-80 flex-col items-center justify-center gap-6 bg-blue-50/50 p-6 rounded border border-blue-100 mb-4">
                                    <div className="w-12 h-4 bg-brand-orange rounded-sm flex-shrink-0 relative">
                                        <div className="absolute right-0 w-4 h-full bg-white opacity-50 rounded-r-sm"></div>
                                    </div>
                                    <span className="font-black text-2xl text-gray-400">×</span>
                                    <div className="flex gap-1 flex-wrap justify-center w-32">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <motion.div
                                                key={i}
                                                animate={{ y: [0, 5, 0] }}
                                                transition={{ repeat: Infinity, delay: i * 0.2, duration: 2 }}
                                                className="w-4 h-4 bg-blue-500"
                                                style={{ borderRadius: '50% 50% 50% 5% / 50% 50% 50% 5%', transform: 'rotate(-45deg)' }}
                                            />
                                        ))}
                                    </div>
                                    <span className="font-black text-2xl text-gray-400">=</span>
                                    <div className="text-center font-bold text-blue-900 border-l-2 border-blue-200 pl-6">
                                        <span className="text-3xl tracking-tighter block">{IMPACT_METRICS.water}L</span>
                                        <span className="text-xs uppercase tracking-widest text-blue-600 relative bottom-1">Toxic Water</span>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                    A single discarded filter leaches enough nicotine and heavy metals to contaminate {IMPACT_METRICS.water} liters of water to toxic levels.
                                    <sup className="ml-1"><a href="#sources" className="text-brand-orange font-bold hover:underline">[5]</a></sup>
                                </p>
                            </div>

                            <div className="rounded-sm border border-green-100 border-l-4 border-l-green-600 bg-white p-6 shadow-md">
                                <h4 className="font-bold text-lg mb-4">Microplastic Generation</h4>
                                <div className="flex min-h-80 flex-col items-center justify-center gap-6 bg-green-50/50 p-6 rounded border border-green-100 mb-4">
                                    <div className="w-12 h-4 bg-brand-orange rounded-sm flex-shrink-0 relative">
                                        <div className="absolute right-0 w-4 h-full bg-white opacity-50 rounded-r-sm"></div>
                                    </div>
                                    <span className="font-black text-2xl text-gray-400">×</span>
                                    <div className="relative w-36 h-36 flex items-center justify-center">
                                        {microplasticParticles.map((particle, i) => (
                                            <motion.div
                                                key={i}
                                                animate={{
                                                    x: particle.x,
                                                    y: particle.y,
                                                    opacity: [0.8, 0]
                                                }}
                                                transition={{ repeat: Infinity, duration: particle.duration }}
                                                className="absolute w-2 h-5 bg-green-600 rounded-full"
                                                style={{ rotate: `${particle.rotate}deg` }}
                                            />
                                        ))}
                                        <span className="text-7xl text-green-700 opacity-20">❄</span>
                                    </div>
                                    <span className="font-black text-2xl text-gray-400">=</span>
                                    <div className="text-center font-bold text-green-900 border-l-2 border-green-200 pl-6">
                                        <span className="text-3xl tracking-tighter block">{IMPACT_METRICS.fibers.toLocaleString()}</span>
                                        <span className="text-xs uppercase tracking-widest text-green-600 relative bottom-1">Synthetic Fibers</span>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                    Cellulose acetate filters are not paper, but synthetic plastic polymers. Through physical degradation, each unit shreds into thousands of persistent microplastics.
                                    <sup className="ml-1"><a href="#sources" className="text-brand-orange font-bold hover:underline">[6]</a></sup>
                                </p>
                            </div>

                            <div className="rounded-sm border border-gray-200 border-l-4 border-l-gray-600 bg-white p-6 shadow-md">
                                <h4 className="font-bold text-lg mb-4">Carbon Emissions</h4>
                                <div className="flex min-h-80 flex-col items-center justify-center gap-6 bg-gray-100/50 p-6 rounded border border-gray-200 mb-4">
                                    <div className="w-12 h-4 bg-brand-orange rounded-sm flex-shrink-0 relative">
                                        <div className="absolute right-0 w-4 h-full bg-white opacity-50 rounded-r-sm"></div>
                                    </div>
                                    <span className="font-black text-2xl text-gray-400">×</span>
                                    <div className="relative w-36 h-28 flex items-center justify-center">
                                        {Array.from({ length: 3 }).map((_, i) => (
                                            <motion.div
                                                key={i}
                                                animate={{ y: [0, -20], scale: [1, 2], opacity: [0.6, 0] }}
                                                transition={{ repeat: Infinity, delay: i * 0.4, duration: 2 }}
                                                className="absolute w-10 h-10 bg-gray-800 rounded-full blur-sm"
                                            />
                                        ))}
                                        <span className="text-5xl text-gray-700 font-bold z-10 pt-4">CO₂</span>
                                    </div>
                                    <span className="font-black text-2xl text-gray-400">=</span>
                                    <div className="text-center font-bold text-gray-900 border-l-2 border-gray-300 pl-6">
                                        <span className="text-3xl tracking-tighter block">{IMPACT_METRICS.carbon}g</span>
                                        <span className="text-xs uppercase tracking-widest text-gray-600 relative bottom-1">Carbon Profile</span>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                    Accounts for lifecycle manufacturing, transportation footprint, and chemical decomposition emissions per single unit.
                                    <sup className="ml-1"><a href="#sources" className="text-brand-orange font-bold hover:underline">[8]</a></sup>
                                </p>
                            </div>
                        </div>
                    </DioramaCard>

                    {/* Localized Physics — Parallax Tilt Cards */}
                    <div className="bg-white p-8 border border-gray-200 shadow-lg mb-8">
                        <h3 className="text-3xl font-bold mb-6 tracking-tight">Localized Environmental Physics</h3>

                        <div className="grid md:grid-cols-2 gap-6">
                            <PhysicsCard className="border border-gray-200 p-5 rounded-sm bg-white shadow-md">
                                <h4 className="font-bold text-xl mb-3 text-blue-900">LEUVEN</h4>
                                <ul className="space-y-2 text-sm">
                                    <li><strong>Degradation Time:</strong> {CITY_ENVIRONMENTAL_FACTORS.leuven.degradationTime} years (Temperate climate)</li>
                                    <li><strong>Drainage Risk:</strong> {CITY_ENVIRONMENTAL_FACTORS.leuven.drainageRiskFactor}× (High-efficiency infrastructure)</li>
                                    <li><strong>Remediation Cost:</strong> €{CITY_ENVIRONMENTAL_FACTORS.leuven.remediationCostPerUnit}/unit (EU labor rates)</li>
                                    <li><strong>Ecosystem:</strong> Dijle river basin (High sensitivity)</li>
                                </ul>
                            </PhysicsCard>

                            <PhysicsCard className="border border-gray-200 p-5 rounded-sm bg-white shadow-md">
                                <h4 className="font-bold text-xl mb-3 text-orange-900">HYDERABAD</h4>
                                <ul className="space-y-2 text-sm">
                                    <li><strong>Degradation Time:</strong> {CITY_ENVIRONMENTAL_FACTORS.hyderabad.degradationTime} years (High UV tropical)</li>
                                    <li><strong>Drainage Risk:</strong> {CITY_ENVIRONMENTAL_FACTORS.hyderabad.drainageRiskFactor}× (Monsoon runoff)</li>
                                    <li><strong>Remediation Cost:</strong> €{CITY_ENVIRONMENTAL_FACTORS.hyderabad.remediationCostPerUnit}/unit (PPP-adjusted)</li>
                                    <li><strong>Ecosystem:</strong> Musi river (Active remediation)</li>
                                </ul>
                            </PhysicsCard>
                        </div>

                        <div className="mt-6 bg-gray-50 p-4 text-sm">
                            <p className="text-gray-700">
                                <strong>Note:</strong> UV exposure in tropical regions accelerates physical breakdown
                                by approximately 37%, but chemical persistence remains comparable. Monsoon systems
                                dramatically increase drainage system risk through high-velocity runoff.
                            </p>
                        </div>
                    </div>

                    {/* Limitations */}
                    <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6">
                        <h3 className="font-bold text-xl mb-3">Model Limitations</h3>
                        <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
                            <li>Baseline waste models use simplified population smoking rates (actual variance exists)</li>
                            <li>Degradation times represent physical fragmentation, not complete molecular breakdown</li>
                            <li>Economic costs are estimates based on reported municipal remediation budgets</li>
                            <li>Toxin leaching rates vary based on water pH, temperature, and flow rates</li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
