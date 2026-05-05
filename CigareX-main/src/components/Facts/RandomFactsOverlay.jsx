import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RANDOM_FACTS } from '../../data/constants';

const RandomFactsOverlay = ({ scrollProgress, cityMode }) => {
    const [facts, setFacts] = useState([]);
    const lastBucket = useRef(0);

    useEffect(() => {
        const unsubscribe = scrollProgress.on("change", (v) => {
            if (v < 0.18) { setFacts([]); return; }
            const bucket = Math.floor(v * 6);
            if (bucket !== lastBucket.current) {
                lastBucket.current = bucket;
                const filtered = RANDOM_FACTS.filter(f => f.cities.includes("global") || f.cities.includes(cityMode));
                const shuffled = [...filtered].sort(() => 0.5 - Math.random()).slice(0, 2);
                const layoutSlots = [
                    { top: "22%", left: "8%" }, { top: "66%", left: "68%" },
                    { top: "62%", left: "12%" }, { top: "26%", left: "66%" },
                ].sort(() => 0.5 - Math.random());

                setFacts(shuffled.map((fact, i) => ({
                    id: `${bucket}-${i}`, text: fact.text, citation: fact.citation, ...layoutSlots[i],
                })));
            }
        });
        return () => unsubscribe();
    }, [scrollProgress, cityMode]);

    return (
        <div className="fixed inset-0 pointer-events-none z-20">
            <AnimatePresence>
                {facts.map((f) => (
                    <motion.div
                        key={f.id}
                        initial={{ opacity: 0, scaleY: 0, originY: 0 }}
                        animate={{ opacity: 1, scaleY: 1 }}
                        exit={{ opacity: 0, scaleY: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute max-w-[200px] pointer-events-auto"
                        style={{ top: f.top, left: f.left }}
                    >
                        <div className="bg-white/80 backdrop-blur-sm p-3 border-l-2 border-black shadow-sm group cursor-help transition-all hover:bg-white hover:scale-105 hover:z-50">
                            <p className="text-xs font-serif text-gray-900 leading-tight">{f.text}</p>
                            <div className="hidden group-hover:block absolute top-full left-0 mt-1 bg-black text-white text-[10px] p-2 w-max max-w-xs z-50 rounded">SOURCE: {f.citation}</div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}

export default RandomFactsOverlay;
