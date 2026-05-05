import React from 'react';
import { motion } from 'framer-motion';

const UtilityPanel = ({ title, onClose, cityMode, stats, localFactors }) => {
    const handleDownload = () => window.print();
    const date = new Date().toLocaleDateString();

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 overflow-y-auto">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white max-w-2xl w-full shadow-2xl overflow-hidden my-8"
            >
                <div className="bg-gray-100 p-8 border-b border-gray-300 flex justify-between items-start">
                    <div>
                        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-1 tracking-tight">{title}</h2>
                        <p className="text-xs uppercase tracking-widest text-gray-500 font-mono">Scientific Analysis Module</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-lg">{cityMode.toUpperCase()}</p>
                        <p className="text-sm text-gray-500">{date}</p>
                    </div>
                </div>

                <div className="p-8 font-serif text-gray-800 space-y-6">
                    <div className="border-l-4 border-black pl-4 py-1">
                        <h3 className="font-bold font-sans text-sm uppercase tracking-wider mb-2 text-gray-400">Contextual Baseline</h3>
                        <p className="text-sm leading-relaxed italic">
                            The {cityMode} ecosystem exhibits a {localFactors.degradationTime}-year degradation cycle for cellulose acetate.
                            Localized metrics account for UV index, monsoon intensity, and municipal infrastructure resilience.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-x-8 gap-y-6 my-8">
                        <div>
                            <h4 className="font-sans text-xs font-bold uppercase text-gray-400 mb-1">Annual Debris</h4>
                            <p className="text-3xl font-bold">{stats.annualWaste.toLocaleString()}</p>
                            <p className="text-xs text-gray-500">Individual Units</p>
                        </div>
                        <div>
                            <h4 className="font-sans text-xs font-bold uppercase text-gray-400 mb-1">Water Risk</h4>
                            <p className="text-3xl font-bold text-blue-900">{(stats.waterContamination / 1000).toFixed(1)}k</p>
                            <p className="text-xs text-gray-500">Liters (Toxic Bound)</p>
                        </div>
                        <div>
                            <h4 className="font-sans text-xs font-bold uppercase text-gray-400 mb-1">Drainage Congestion Risk</h4>
                            <p className="text-3xl font-bold text-red-900">{(localFactors.drainageRiskFactor * 100).toFixed(0)}%</p>
                            <p className="text-xs text-gray-500">Clog Probability Index</p>
                        </div>
                        <div>
                            <h4 className="font-sans text-xs font-bold uppercase text-gray-400 mb-1">Remediation Cost</h4>
                            <p className="text-3xl font-bold text-gray-700">€{stats.localCost.toFixed(2)}</p>
                            <p className="text-xs text-gray-500">Annual Municipal Burden</p>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-6 text-xs text-gray-600 leading-relaxed border border-gray-200">
                        <h4 className="font-bold mb-2 text-black">LOCALIZED PHYSICS MODEL</h4>
                        <ul className="list-disc pl-4 space-y-1">
                            <li><strong>Degradation:</strong> Physical fragmentation into microplastics occurs {cityMode === 'hyderabad' ? '37% faster' : 'slower'} due to regional UV exposure.</li>
                            <li><strong>Infrastructural Load:</strong> Blockage risk is scaled by city-specific runoff velocity (Monsoon vs. Temperate Precipitation).</li>
                            <li><strong>Economics:</strong> Remediation cost accounts for local PPP and waste management efficiency.</li>
                        </ul>
                    </div>
                </div>

                <div className="bg-gray-900 text-white p-4 flex justify-between items-center">
                    <div className="text-[10px] text-gray-400 max-w-[200px]">
                        Calculations based on 2026 climate projection and reported municipal consumption.
                    </div>
                    <div className="flex gap-3">
                        <button onClick={onClose} className="px-4 py-2 hover:bg-gray-800 text-sm">Dismiss</button>
                        <button onClick={handleDownload} className="bg-white text-black px-6 py-2 font-bold text-sm hover:bg-gray-200">
                            PRINT DOSSIER
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default UtilityPanel;
