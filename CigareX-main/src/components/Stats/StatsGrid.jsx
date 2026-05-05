import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { formatCurrency } from '../../utils/formatters';

const StatsGrid = ({ stats, localFactors, activeKpi, onSelectKpi, cityMode }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
    const y2 = useTransform(scrollYProgress, [0, 1], [120, -120]);
    const y3 = useTransform(scrollYProgress, [0, 1], [40, -40]);
    const y4 = useTransform(scrollYProgress, [0, 1], [100, -100]);

    const sheetVariant = {
        hidden: { scaleY: 0, opacity: 0, transformOrigin: 'top' },
        visible: {
            scaleY: 1,
            opacity: 1,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center py-10 z-20 relative">
            <motion.div style={{ y: y1 }} className="flex flex-col">
                <motion.div
                    variants={sheetVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    onClick={() => onSelectKpi('debris')}
                    className={`p-6 bg-white shadow-xl rounded-lg border-t-4 border-black cursor-pointer transition-transform hover:scale-105 ${activeKpi === 'debris' ? 'ring-2 ring-black bg-gray-50' : ''}`}
                >
                    <p className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-mono">Debris Load</p>
                    <p className="text-3xl font-black text-gray-900 mb-1">{stats.annualWaste.toLocaleString()}</p>
                    <p className="text-[10px] uppercase font-mono text-gray-400">Butts / Year</p>
                </motion.div>
            </motion.div>

            <motion.div style={{ y: y2 }} className="flex flex-col">
                <motion.div
                    variants={sheetVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    onClick={() => onSelectKpi('water')}
                    className={`p-6 bg-white shadow-xl rounded-lg border-t-4 border-blue-600 cursor-pointer transition-transform hover:scale-105 ${activeKpi === 'water' ? 'ring-2 ring-blue-600 bg-blue-50' : ''}`}
                >
                    <p className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-mono">Water Risk</p>
                    <p className="text-3xl font-black text-blue-900 mb-1">{(stats.waterContamination / 1000).toFixed(1)}k</p>
                    <p className="text-[10px] uppercase font-mono text-gray-400">Liters (Toxic)</p>
                </motion.div>
            </motion.div>

            <motion.div style={{ y: y3 }} className="flex flex-col">
                <motion.div
                    variants={sheetVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    onClick={() => onSelectKpi('clog')}
                    className={`p-6 bg-white shadow-xl rounded-lg border-t-4 border-red-600 cursor-pointer transition-transform hover:scale-105 ${activeKpi === 'clog' ? 'ring-2 ring-red-600 bg-red-50' : ''}`}
                >
                    <p className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-mono">Clog Potential</p>
                    <p className="text-3xl font-black text-red-800 mb-1">{(localFactors.drainageRiskFactor * 10).toFixed(1)}x</p>
                    <p className="text-[10px] uppercase font-mono text-gray-400">Drainage Risk</p>
                </motion.div>
            </motion.div>

            <motion.div style={{ y: y4 }} className="flex flex-col">
                <motion.div
                    variants={sheetVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    onClick={() => onSelectKpi('burden')}
                    className={`p-6 bg-white shadow-xl rounded-lg border-t-4 border-[#d95a2b] cursor-pointer transition-transform hover:scale-105 ${activeKpi === 'burden' ? 'ring-2 ring-[#d95a2b] bg-orange-50' : ''}`}
                >
                    <p className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-mono">Economic Burden</p>
                    <p className="text-3xl font-black text-[#d95a2b] mb-1">{formatCurrency(stats.localCost, cityMode)}</p>
                    <p className="text-[10px] uppercase font-mono text-gray-400">Annual Remediation</p>
                    {cityMode === 'hyderabad' && (
                        <p className="mt-2 text-[9px] uppercase font-mono text-gray-400">Converted at ₹90 / €1</p>
                    )}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default StatsGrid;
