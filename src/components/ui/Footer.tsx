"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    return (
        <footer className="py-12 border-t border-white/5 bg-[#030712] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
                <motion.div
                    className="flex items-center gap-8 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <motion.a
                        href="https://github.com/charancherry007"
                        className="text-gray-500 hover:text-neon-blue transition-colors p-2 bg-white/5 rounded-full border border-white/10 hover:border-neon-blue/50"
                        whileHover={{ scale: 1.2, color: "#3b82f6", backgroundColor: "rgba(59, 130, 246, 0.1)", rotate: 10 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Github className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        href="https://www.linkedin.com/in/charan-kumar-p-73781b213/"
                        className="text-gray-500 hover:text-neon-blue transition-colors p-2 bg-white/5 rounded-full border border-white/10 hover:border-neon-blue/50"
                        whileHover={{ scale: 1.2, color: "#3b82f6", backgroundColor: "rgba(59, 130, 246, 0.1)", rotate: -10 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Linkedin className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        href="mailto:chandu.charan007@gmail.com"
                        className="text-gray-500 hover:text-neon-blue transition-colors p-2 bg-white/5 rounded-full border border-white/10 hover:border-neon-blue/50"
                        whileHover={{ scale: 1.2, color: "#3b82f6", backgroundColor: "rgba(59, 130, 246, 0.1)", rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Mail className="w-5 h-5" />
                    </motion.a>
                </motion.div>

                <motion.div
                    className="text-center space-y-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <motion.div
                        className="flex items-center justify-center gap-2 group cursor-pointer"
                        onClick={scrollToTop}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <span className="text-neon-blue font-bold text-xl font-mono group-hover:animate-bounce">CK</span>
                    </motion.div>
                    <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.2em]">
                        &copy; {new Date().getFullYear()} Charan Kumar • Engineered for Excellence
                    </p>
                    <motion.div
                        className="flex items-center justify-center gap-4 pt-4"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <motion.div
                            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-500 font-mono flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                        >
                            <motion.div
                                className="w-1.5 h-1.5 bg-green-500 rounded-full"
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                            />
                            Charan Kumar
                        </motion.div>
                    </motion.div>
                </motion.div>

                <motion.button
                    onClick={scrollToTop}
                    className="mt-12 group flex flex-col items-center gap-2 text-gray-600 hover:text-neon-blue transition-colors"
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <motion.div
                        className="p-2 border border-white/10 rounded-lg group-hover:border-neon-blue/50 group-hover:neon-glow-blue transition-all"
                        whileHover={{ scale: 1.1, rotate: 180 }}
                    >
                        <ChevronUp className="w-4 h-4" />
                    </motion.div>
                    <span className="text-[10px] font-mono tracking-widest uppercase">back_to_top</span>
                </motion.button>
            </div>

            {/* Decorative Gradient Overlay */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent" />
        </footer>
    );
}
