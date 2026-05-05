import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StaticMapBackground = ({ cityMode }) => {
    return (
        <div className="fixed inset-0 z-0 bg-paper-white overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.img
                    key={cityMode}
                    src={cityMode === "hyderabad" ? "/hyderabad-map.png" : "/leuven-map.png"}
                    alt={`${cityMode} map`}
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-35 grayscale brightness-125 contrast-75 mix-blend-multiply"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.35 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-b from-paper-white via-white/50 to-paper-white opacity-90" />
        </div>
    );
};

export default StaticMapBackground;
