import { motion } from "framer-motion";
import { RANDOM_FACTS } from "../data/constants";
import { useParallaxTilt } from "../hooks/useParallaxTilt";

const TiltSourceCard = ({ source, index }) => {
    const tiltRef = useParallaxTilt({ maxTilt: 10, scale: 1.03, glare: true });

    return (
        <motion.div
            ref={tiltRef}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="bg-white p-4 border-l-2 border-black mb-3 shadow-md rounded-sm"
        >
            <p className="text-sm font-serif text-gray-800 mb-2">{source.text}</p>
            <p className="text-xs font-mono text-gray-500">{source.citation}</p>
        </motion.div>
    );
};

export const DataSourcesSection = () => {
    const globalSources = RANDOM_FACTS.filter(f => f.cities.includes("global"));
    const leuvenSources = RANDOM_FACTS.filter(f => f.cities.includes("leuven"));
    const hyderabadSources = RANDOM_FACTS.filter(f => f.cities.includes("hyderabad"));

    return (
        <section id="sources" className="min-h-screen flex flex-col items-center justify-center px-6 py-24 relative z-40 bg-gradient-to-t from-[#F5F5F2] via-[#F5F5F2]/95 to-transparent">
            <div className="max-w-5xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">Data Sources</h2>

                    <div className="prose prose-lg font-serif mb-12">
                        <p className="text-xl leading-relaxed text-gray-700">
                            All claims and calculations in this visualization are derived from peer-reviewed scientific
                            literature, municipal reports, and international environmental agencies.
                        </p>
                    </div>

                    {/* Global Scientific Research */}
                    <div className="mb-12">
                        <h3 className="text-3xl font-bold mb-6 tracking-tight border-b-2 border-black pb-2">
                            Global Scientific Research
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {globalSources.map((source, idx) => (
                                <TiltSourceCard key={idx} source={source} index={idx} />
                            ))}
                        </div>
                    </div>

                    {/* Leuven-Specific Data */}
                    <div className="mb-12">
                        <h3 className="text-3xl font-bold mb-6 tracking-tight border-b-2 border-blue-600 pb-2">
                            Leuven / Belgian Context
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {leuvenSources.map((source, idx) => (
                                <TiltSourceCard key={idx} source={source} index={idx} />
                            ))}
                        </div>
                    </div>

                    {/* Hyderabad-Specific Data */}
                    <div className="mb-12">
                        <h3 className="text-3xl font-bold mb-6 tracking-tight border-b-2 border-orange-600 pb-2">
                            Hyderabad / Indian Context
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {hyderabadSources.map((source, idx) => (
                                <TiltSourceCard key={idx} source={source} index={idx} />
                            ))}
                        </div>
                    </div>

                    {/* Additional References */}
                    <div className="bg-gray-900 text-white p-8">
                        <h3 className="text-2xl font-bold mb-4">Additional Key References</h3>
                        <ul className="space-y-3 text-sm font-mono">
                            <li>• WHO Framework Convention on Tobacco Control (FCTC)</li>
                            <li>• Ocean Conservancy International Coastal Cleanup Database</li>
                            <li>• European Environment Agency (EEA) Waste Reports</li>
                            <li>• Central Pollution Control Board (CPCB) India</li>
                            <li>• Greater Hyderabad Municipal Corporation (GHMC) Annual Reports</li>
                            <li>• Flemish Waste Agency (OVAM) Policy Documents</li>
                            <li>• San Diego State University Tobacco Research Center</li>
                            <li>• Tobacco Control Journal (BMJ Publishing Group)</li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
