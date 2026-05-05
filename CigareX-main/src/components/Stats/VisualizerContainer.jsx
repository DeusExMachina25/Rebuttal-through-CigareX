import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CigaretteStack from './CigaretteStack';
import { formatCurrency, getDisplayCost } from '../../utils/formatters';

const MiniCounter = ({ count }) => (
    <div className="absolute left-4 top-4 z-20 hidden w-28 rounded-sm border border-gray-200 bg-white/90 p-3 text-left shadow-sm backdrop-blur md:block">
        <p className="font-mono text-[9px] uppercase tracking-widest text-gray-500">Input</p>
        <p className="text-2xl font-black text-[#D97706]">{count}</p>
        <p className="font-mono text-[9px] uppercase text-gray-400">cig/day</p>
    </div>
);

const VisualizerContainer = ({ count, activeKpi, stats, localFactors, cityMode }) => {
    // Generate an array of water drops for the water KPI depending on the impact
    const waterDrops = Math.min(Math.floor(stats.waterContamination / 500), 50);
    // Drainage clogs based on risk factor
    const clogs = Math.min(Math.floor(localFactors.drainageRiskFactor * 10), 50);
    // Coins based on local cost
    const coins = Math.min(Math.floor(getDisplayCost(stats.localCost, cityMode) / (cityMode === 'hyderabad' ? 35 : 1)), 50);

    const renderWaterGraphic = () => (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="w-full h-full flex flex-col items-center justify-center relative"
        >
            <div className="absolute inset-0 flex flex-wrap gap-2 items-center justify-center opacity-30 pointer-events-none">
                {Array.from({ length: waterDrops }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: i * 0.02, type: 'spring' }}
                        className="w-4 h-4 text-blue-500 rounded-full bg-blue-400 drop-shadow-sm"
                        style={{ borderRadius: '50% 50% 50% 5% / 50% 50% 50% 5%', transform: 'rotate(-45deg)' }}
                    />
                ))}
            </div>
            <div className="relative z-10 text-center">
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="w-24 h-24 bg-blue-600 rounded-full mx-auto drop-shadow-xl flex items-center justify-center text-white"
                    style={{ borderRadius: '50% 50% 50% 5% / 50% 50% 50% 5%', transform: 'rotate(-45deg)' }}
                >
                    <span className="transform rotate-45 text-2xl font-bold font-mono">
                        {(stats.waterContamination / 1000).toFixed(1)}k
                    </span>
                </motion.div>
                <h4 className="mt-4 font-bold text-lg text-blue-900 font-sans tracking-tight">Toxic Liters</h4>
                <p className="text-sm text-gray-500 font-serif">Lethal to aquatic micro-organisms.</p>
            </div>
        </motion.div>
    );

    const renderDrainageGraphic = () => (
        <motion.div
            initial={{ opacity: 0, rotate: -5 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 5 }}
            className="w-full h-full flex flex-col items-center justify-center"
        >
            <div className="relative w-32 h-32 flex items-center justify-center">
                {/* Drain pipe representation */}
                <div className="absolute inset-0 bg-gray-300 rounded-full border-8 border-gray-400 overflow-hidden flex items-center justify-center shadow-inner">
                    <div className="absolute flex flex-wrap gap-1 w-full justify-center">
                        {Array.from({ length: clogs }).map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: i * 0.03 }}
                                className="w-3 h-1 bg-brand-orange rounded-sm opacity-90"
                                style={{ transform: `rotate(${(i * 47) % 360}deg)` }}
                            />
                        ))}
                    </div>
                </div>
                <div className="w-full h-full bg-red-900/20 rounded-full z-10 flex items-center justify-center backdrop-blur-[1px]">
                    <span className="text-2xl font-bold font-mono text-red-900 bg-white/80 px-2 py-1 rounded shadow-sm">
                        {(localFactors.drainageRiskFactor * 10).toFixed(1)}x
                    </span>
                </div>
            </div>
            <h4 className="mt-4 font-bold text-lg text-red-900 font-sans tracking-tight">Clog Risk Factor</h4>
            <p className="text-sm text-gray-500 font-serif">Swelling cellulose blocks storm drains.</p>
        </motion.div>
    );

    const renderEconomicGraphic = () => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full h-full flex flex-col items-center justify-center"
        >
            <div className="relative w-40 flex items-end justify-center h-32 gap-1 px-4">
                {/* Bar chart made of stacked "coins" */}
                {Array.from({ length: 5 }).map((_, col) => {
                    const colCoins = Math.min(Math.max(coins - col * 10, 0), 10);
                    if (colCoins === 0) return null;
                    return (
                        <div key={col} className="flex flex-col-reverse items-center justify-start gap-px">
                            {Array.from({ length: colCoins }).map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ y: -10, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: (col * 10 + i) * 0.02 }}
                                    className="w-6 h-1.5 bg-yellow-600 rounded-sm border-t border-yellow-400 border-b border-yellow-800 shadow"
                                />
                            ))}
                        </div>
                    );
                })}
            </div>
            <div className="text-center mt-2 z-10">
                <span className="text-3xl font-black text-[#d95a2b] bg-white px-2 py-1 drop-shadow-sm rounded border border-gray-100">
                    {formatCurrency(stats.localCost, cityMode, { maximumFractionDigits: 2, minimumFractionDigits: 0 })}
                </span>
                <h4 className="mt-4 font-bold text-lg text-[#d95a2b] font-sans tracking-tight">Annual Remediation Cost</h4>
                <p className="text-sm text-gray-500 font-serif">
                    {cityMode === 'hyderabad' ? 'Converted from euro-equivalent unit cost at ₹90 / €1.' : 'Taxpayer cleanup burden.'}
                </p>
            </div>
        </motion.div>
    );

    return (
        <div className="relative w-full h-64 flex justify-center items-center mt-4 mb-4 perspective-1000 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
            {activeKpi && <MiniCounter count={count} />}
            <AnimatePresence mode="wait">
                {activeKpi === 'water' && <React.Fragment key="water">{renderWaterGraphic()}</React.Fragment>}
                {activeKpi === 'clog' && <React.Fragment key="clog">{renderDrainageGraphic()}</React.Fragment>}
                {activeKpi === 'burden' && <React.Fragment key="burden">{renderEconomicGraphic()}</React.Fragment>}
                {(!activeKpi || activeKpi === 'debris') && (
                    <motion.div
                        key="stack"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="w-full h-full pt-12"
                    >
                        <CigaretteStack count={count} />
                    </motion.div>
                )}
            </AnimatePresence>

            {activeKpi && (
                <div className="absolute top-2 right-2 text-xs font-mono text-gray-400 bg-white/80 px-2 py-1 rounded backdrop-blur border border-gray-200 shadow-sm animate-pulse">
                    Drag slider to return
                </div>
            )}
        </div>
    );
};

export default VisualizerContainer;
