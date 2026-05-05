import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Navigation = ({ onNavigate }) => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { label: "Home", target: "home" },
        { label: "About", target: "about" },
        { label: "Methodology", target: "methodology" },
        { label: "Data Sources", target: "sources" }
    ];

    const handleClick = (target) => {
        onNavigate(target);
        setIsOpen(false);
    };

    return (
        <>
            {/* Desktop Navigation */}
            <nav className="hidden md:block fixed top-6 left-6 z-50" role="navigation" aria-label="Main navigation">
                <div className="bg-white/90 backdrop-blur border border-gray-300 rounded-sm shadow-sm">
                    <ul className="flex gap-1 p-1">
                        {navItems.map(item => (
                            <li key={item.target}>
                                <button
                                    onClick={() => handleClick(item.target)}
                                    className="px-4 py-2 text-sm font-medium hover:bg-gray-100 transition-colors rounded-sm"
                                >
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* Mobile Navigation */}
            <div className="md:hidden fixed top-6 left-6 z-50">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="bg-white/90 backdrop-blur border border-gray-300 rounded-sm shadow-sm p-3"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isOpen}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute top-full left-0 mt-2 bg-white/95 backdrop-blur border border-gray-300 rounded-sm shadow-lg"
                        >
                            <ul className="py-2">
                                {navItems.map(item => (
                                    <li key={item.target}>
                                        <button
                                            onClick={() => handleClick(item.target)}
                                            className="w-full text-left px-6 py-3 text-sm font-medium hover:bg-gray-100 transition-colors"
                                        >
                                            {item.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
};
