"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, FileText } from "lucide-react";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-4 glass border-b border-white/10" : "py-6 bg-transparent"
            }`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 cursor-pointer group"
                >
                    <motion.div
                        className="w-10 h-10 bg-neon-blue/20 rounded-xl flex items-center justify-center border border-neon-blue/30 group-hover:neon-glow-blue transition-all"
                        whileHover={{ rotate: 15, scale: 1.1 }}
                    >
                        <span className="text-neon-blue font-bold text-lg font-mono">CK</span>
                    </motion.div>
                    <span className="text-white font-bold tracking-tighter text-xl hidden sm:block">CHARAN KUMAR</span>
                </motion.div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-mono text-gray-400 hover:text-neon-blue transition-colors uppercase tracking-widest relative"
                            whileHover={{ y: -2 }}
                        >
                            {link.name}
                            <motion.span
                                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-blue"
                                whileHover={{ width: "100%" }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.a>
                    ))}
                    <div className="w-[1px] h-4 bg-white/10" />
                    <div className="flex items-center gap-4">
                        <motion.a
                            href="https://github.com/charancherry007"
                            target="_blank"
                            className="text-gray-400 hover:text-white transition-colors"
                            whileHover={{ scale: 1.2, color: "#3b82f6" }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <Github className="w-5 h-5" />
                        </motion.a>
                        <motion.a
                            href="/Charan_Kumar_Resume.pdf"
                            download="Charan_Kumar_Resume.pdf"
                            className="flex items-center gap-2 px-4 py-2 bg-neon-blue/10 border border-neon-blue/30 rounded-lg text-neon-blue text-xs font-mono hover:bg-neon-blue hover:text-white transition-all"
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.2)" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FileText className="w-4 h-4" /> RESUME
                        </motion.a>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <motion.button
                    className="md:hidden text-gray-400"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </motion.button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-b border-white/10 overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-6">
                            {navLinks.map((link) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-lg font-mono text-gray-400 hover:text-neon-blue relative"
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 }}
                                    whileHover={{ x: 10 }}
                                >
                                    {link.name}
                                    <motion.span
                                        className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-blue"
                                        whileHover={{ width: "100%" }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </motion.a>
                            ))}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="flex gap-4 pt-4 border-t border-white/5"
                            >
                                <motion.a
                                    href="/Charan_Kumar_Resume.pdf"
                                    download="Charan_Kumar_Resume.pdf"
                                    className="flex-1 py-3 bg-neon-blue text-white text-center rounded-lg font-mono text-sm"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    DOWNLOAD RESUME
                                </motion.a>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
