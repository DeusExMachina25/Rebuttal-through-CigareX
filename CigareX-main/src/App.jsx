import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Data
import { HISTORICAL_WASTE_MODEL } from './data/constants';

// Hooks
import { useImpactCalculations } from './hooks/useImpactCalculations';

// Components
import StaticMapBackground from './components/Background/StaticMapBackground';
import ParticleCanvas from './components/Particles/ParticleCanvas';
import RandomFactsOverlay from './components/Facts/RandomFactsOverlay';
import UtilityPanel from './components/Modal/UtilityPanel';
import StatsGrid from './components/Stats/StatsGrid';
import VisualizerContainer from './components/Stats/VisualizerContainer';
import { Navigation } from './components/Navigation/Navigation';

// Sections (Lazy Loaded to break down large tasks & save memory)
const AboutSection = React.lazy(() => import('./sections/AboutSection').then(m => ({ default: m.AboutSection })));
const MethodologySection = React.lazy(() => import('./sections/MethodologySection').then(m => ({ default: m.MethodologySection })));
const DataSourcesSection = React.lazy(() => import('./sections/DataSourcesSection').then(m => ({ default: m.DataSourcesSection })));

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const footerOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);
  const readabilityOpacity = useTransform(scrollYProgress, [0.02, 0.18, 0.32], [0, 0.38, 0.68]);

  const [value, setValue] = useState(5);
  const [cityMode, setCityMode] = useState("hyderabad");
  const [showModal, setShowModal] = useState(false);
  const [activeKpi, setActiveKpi] = useState(null);

  const handleNavigate = (target) => {
    const element = document.getElementById(target);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  // Expanded and Localized Calculations
  const { stats, localFactors } = useImpactCalculations(value, cityMode);

  return (
    <div ref={containerRef} className="bg-[#F5F5F2] text-[#111111] font-sans relative min-h-[300vh] selection:bg-black selection:text-white">

      <motion.div style={{ width: progressWidth }} className="fixed top-0 left-0 h-1.5 bg-[#D97706] z-50" />

      <Navigation onNavigate={handleNavigate} />

      <StaticMapBackground cityMode={cityMode} />
      <ParticleCanvas sliderValue={value} cityMode={cityMode} />
      <RandomFactsOverlay scrollProgress={scrollYProgress} cityMode={cityMode} />
      <motion.div
        style={{ opacity: readabilityOpacity }}
        className="fixed inset-0 z-25 pointer-events-none bg-[#F5F5F2]"
      />

      {/* UI Controls */}
      <div className="fixed top-6 right-6 z-50 flex flex-col items-end gap-2">
        <div className="flex bg-white/90 backdrop-blur border border-gray-300 rounded-sm overflow-hidden shadow-sm">
          <button
            onClick={() => setCityMode("hyderabad")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${cityMode === 'hyderabad' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
          >
            HYDERABAD
          </button>
          <div className="w-[1px] bg-gray-300"></div>
          <button
            onClick={() => setCityMode("leuven")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${cityMode === 'leuven' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
          >
            LEUVEN
          </button>
        </div>
        <p className="text-[10px] bg-white/50 px-2 py-1 backdrop-blur rounded text-gray-600 font-mono">
          BASE LOAD: {HISTORICAL_WASTE_MODEL[cityMode].toLocaleString()} UNITS
        </p>
      </div>

      {/* Hero */}
      <section id="home" className="h-screen flex items-center justify-center relative z-30 sticky top-0 pointer-events-none">
        <motion.div style={{ opacity, scale }} className="w-full max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 border border-black/20 bg-white/75 px-3 py-2 mb-6 backdrop-blur-sm">
              <span className="h-2 w-2 bg-[#D97706]" />
              <span className="font-mono text-xs tracking-widest uppercase">CigareX HYDERABAD / A Rebuttal Initiative</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.95] text-gray-900 mb-6 max-w-5xl">
              .End Your Smoke Here.
            </h1>
            <p className="mb-5 max-w-2xl text-3xl md:text-3xl font-black tracking-tight text-gray-900 mb-6 max-w-2xl">
              A diminutive waste stream with city-scale consequences.
            </p>
            <p className="text-lg md:text-xl font-serif text-gray-800 max-w-2xl leading-relaxed">
              CigareX is a focused module inside a broader waste management, logistics, and upcycling system:
              model the leakage, route collection, and surface recovery opportunities before cigarette filters enter groundwater and surface-water systems.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
              <div className="border-l-2 border-[#D97706] bg-white/75 backdrop-blur-sm px-4 py-3">
                <span className="block font-mono text-[10px] tracking-widest text-gray-500 uppercase">Primary city</span>
                <span className="text-lg font-bold">Hyderabad</span>
              </div>
              <div className="border-l-2 border-black bg-white/75 backdrop-blur-sm px-4 py-3">
                <span className="block font-mono text-[10px] tracking-widest text-gray-500 uppercase">System layer</span>
                <span className="text-lg font-bold">Logistics</span>
              </div>
              <div className="border-l-2 border-black bg-white/75 backdrop-blur-sm px-4 py-3">
                <span className="block font-mono text-[10px] tracking-widest text-gray-500 uppercase">End state</span>
                <span className="text-lg font-bold">Upcycling</span>
              </div>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm font-mono uppercase tracking-widest text-gray-600">
              <span className="h-px w-12 bg-gray-500" />
              Scroll to model impact
            </div>
          </div>
        </motion.div>
      </section>

      <div className="relative z-30 flex flex-col items-center pt-[50vh] pb-[50vh] pointer-events-none"></div>

      {/* Input Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative z-40 bg-gradient-to-t from-[#F5F5F2] via-[#F5F5F2]/95 to-transparent">

        <div className="max-w-xl text-center mb-10 opacity-80 mt-12">
          <p className="text-xl md:text-2xl font-serif italic leading-relaxed text-gray-800">
            "Individual habits aggregate into municipal logistics problems.<br />
            <span className="text-[#D97706] font-semibold">Trace the recoverable waste</span> before it becomes runoff."
          </p>
        </div>

        <div className="max-w-2xl w-full bg-white p-8 md:p-12 shadow-xl border border-gray-100 rounded-sm">
          <h3 className="text-3xl md:text-4xl font-bold mb-2 text-center">Your Contribution</h3>
          <p className="text-gray-500 text-center mb-6">Daily consumption determines annual impact.</p>

          <VisualizerContainer count={value} activeKpi={activeKpi} stats={stats} localFactors={localFactors} cityMode={cityMode} />

          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-2xl w-12 text-right text-gray-400">0</span>
            <input
              type="range"
              min="0"
              max="40"
              step="1"
              value={value}
              onChange={(e) => {
                setValue(parseInt(e.target.value));
              }}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#D97706] hover:accent-black transition-all"
            />
            <span className="font-mono text-2xl w-24 text-[#D97706] font-bold">{value}<span className="ml-1 text-xs text-gray-500 uppercase">cig/day</span></span>
          </div>

          {/* KPI Grid - City Differentials Visible Here */}
          <StatsGrid stats={stats} localFactors={localFactors} activeKpi={activeKpi} onSelectKpi={setActiveKpi} cityMode={cityMode} />

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-600 mb-4 font-serif">
              {cityMode === 'hyderabad'
                ? "High UV and monsoon runoff increase environmental friction across Hyderabad's drainage, groundwater, and surface-water systems."
                : "Lower UV exposure extends filter persistence across Flemish drainage, groundwater, and surface-water systems."}
            </p>
            <div className="grid gap-2 text-left text-[11px] text-gray-500 font-mono leading-relaxed md:grid-cols-3">
              <span>Sources: SDSU tobacco toxicity research</span>
              <span>CPCB / GHMC municipal waste context</span>
              <span>Ocean Conservancy coastal debris records</span>
            </div>
            {cityMode === 'hyderabad' && (
              <p className="mt-4 text-left text-[11px] text-gray-500 font-mono leading-relaxed">
                INR values are converted from the model's euro-equivalent remediation estimate using the configured project rate of ₹90 per €1 until local INR unit-cost data is available.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <React.Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading Impact Data...</div>}>
        <AboutSection cityMode={cityMode} />
        <MethodologySection cityMode={cityMode} />
        <DataSourcesSection cityMode={cityMode} />
      </React.Suspense>

      {/* Footer */}
      <motion.footer
        style={{ opacity: footerOpacity }}
        className="py-24 px-6 relative z-40 bg-black text-white"
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10 border-b border-gray-800 pb-12 mb-12">
          <div>
            <h4 className="text-4xl font-bold mb-4 tracking-tighter">END RESPONSIBLY.</h4>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
              The cycle stops with you. Discard conscious of the downstream impact.
              Use portable ashtrays or designated municipal bins.
              Protect groundwater, storm drains, and downstream water bodies.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <button
              onClick={() => setShowModal(true)}
              className="bg-white text-black px-8 py-4 font-bold hover:bg-gray-200 transition-colors rounded-sm text-sm tracking-wide"
            >
              WOULD YOU LIKE TO MAKE AN IMPACT?
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between text-xs text-gray-600 font-mono">
          <div className="space-y-1">
            <p>A CigareX Study</p>
            <p>CigareX is a Rebuttal Initiative</p>
          </div>
          <div className="text-right space-y-1">
            <p>REFERENCE BASE:</p>
            <p>WHO FCTC / CPCB / GHMC / OVAM / SDSU / Ocean Conservancy</p>
          </div>
        </div>
      </motion.footer>

      {showModal && (
        <UtilityPanel
          title="Smoke Ends Here"
          cityMode={cityMode}
          onClose={() => setShowModal(false)}
          stats={stats}
          localFactors={localFactors}
        />
      )}
    </div>
  );
}
