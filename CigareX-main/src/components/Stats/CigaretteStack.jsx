import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CigaretteStack = ({ count }) => {
    // Generate an array of cigarette objects based on the count
    const cigarettes = Array.from({ length: count }, (_, i) => ({
        id: i,
        // Add slight deterministic rotation and offset for a "stacked" 3D look
        rotation: ((i * 37) % 15) - 7,
        offsetX: ((i * 23) % 10) - 5,
    }));

    return (
        <div className="relative w-full h-48 flex justify-center items-end mt-8 mb-4 perspective-1000">
            <AnimatePresence>
                {cigarettes.map((cig, index) => (
                    <motion.div
                        key={cig.id}
                        initial={{ opacity: 0, y: -50, scale: 0.8, rotate: cig.rotation - 20 }}
                        animate={{
                            opacity: 1,
                            y: -(index * 4), // Stack upwards
                            x: cig.offsetX,
                            scale: 1,
                            rotate: cig.rotation
                        }}
                        exit={{ opacity: 0, scale: 0.5, y: 50 }}
                        transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 20,
                            delay: index * 0.02 // Stagger entrance
                        }}
                        className="absolute bottom-0 w-32 h-6 flex drop-shadow-md z-10"
                        style={{ zIndex: index }}
                    >
                        {/* 3D-styled Filter */}
                        <div className="w-1/3 h-full bg-gradient-to-b from-[#E68A00] via-[#D97706] to-[#B45F06] rounded-l-full border border-[#B45F06] shadow-inner relative overflow-hidden">
                            {/* Filter texture lines */}
                            <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,black_2px,black_4px)]"></div>
                        </div>
                        {/* 3D-styled Paper Body */}
                        <div className="w-2/3 h-full bg-gradient-to-b from-white via-[#F5F5F2] to-[#E5E5E0] rounded-r-sm border-y border-r border-[#D1D1D1] relative">
                            {/* Ash tip effect */}
                            <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-r from-transparent to-gray-500 opacity-50"></div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>

            {count === 0 && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-gray-400 italic font-serif text-sm absolute bottom-4"
                >
                    Zero impact.
                </motion.p>
            )}
        </div>
    );
};

export default CigaretteStack;
