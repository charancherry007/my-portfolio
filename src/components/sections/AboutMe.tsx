"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Globe, Cpu } from "lucide-react";

export default function AboutMe() {
    const points = [
        {
            icon: <Shield className="w-5 h-5 text-neon-blue" />,
            title: "Domain Expertise",
            text: "Extensive experience in E-Commerce (Retail) and Salesforce domains."
        },
        {
            icon: <Zap className="w-5 h-5 text-neon-purple" />,
            title: "Performance Focus",
            text: "Reduced regression cycles by 30-40% through scalable framework design."
        },
        {
            icon: <Globe className="w-5 h-5 text-neon-cyan" />,
            title: "Full Stack Quality",
            text: "Expertise spanning UI, Mobile, API, and Database validation."
        }
    ];

    return (
        <section className="spacing-section bg-white/[0.01]">
            <div className="spacing-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.h2
                            className="text-sm font-mono text-neon-purple uppercase tracking-[0.3em] mb-4"
                            whileHover={{ scale: 1.05 }}
                        >
                            Profile_Registry
                        </motion.h2>
                        <motion.h3
                            className="typography-heading text-white mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            Quality is Not Tested In <br />
                            <span className="text-neon-purple">It is Engineered.</span>
                        </motion.h3>

                        <motion.p
                            className="text-gray-400 text-lg mb-8 leading-relaxed typography-body"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            With over 4 years of experience as a Senior QA Automation Engineer, I specialize in building
                            high-performance test architectures that ensure software excellence at speed.
                            My journey from manual testing to AI-powered automation has been driven by a single goal:
                            making quality a seamless part of the developer workflow.
                        </motion.p>

                        <div className="grid grid-cols-1 gap-6">
                            {points.map((point, idx) => (
                                <motion.div
                                    key={idx}
                                    className="flex gap-4 items-start group"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                                    whileHover={{ x: 10 }}
                                >
                                    <motion.div
                                        className="mt-1 p-2 bg-white/5 rounded-lg border border-white/10 group-hover:border-neon-purple/50 transition-colors"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                    >
                                        {point.icon}
                                    </motion.div>
                                    <div>
                                        <motion.h4
                                            className="text-white font-semibold mb-1"
                                            whileHover={{ color: "var(--color-neon-purple)" }}
                                        >
                                            {point.title}
                                        </motion.h4>
                                        <p className="text-gray-400 text-sm">{point.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Futuristic Visual Accent */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        whileHover={{ scale: 1.02 }}
                        className="relative"
                    >
                        <div className="aspect-square glass-card rounded-3xl p-8 flex items-center justify-center overflow-hidden transition-all duration-300 hover:neon-glow-purple">
                            {/* Abstract AI/Quality graphic */}
                            <div className="absolute inset-0 opacity-20">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#a855f750,transparent)]" />
                                <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]" />
                            </div>

                            <div className="relative z-10 text-center">
                                <motion.div
                                    className="w-24 h-24 bg-neon-purple/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-neon-purple/30"
                                    animate={{
                                        scale: [1, 1.05, 1],
                                        boxShadow: [
                                            "0 0 0 0 rgba(168, 85, 247, 0.3)",
                                            "0 0 0 10px rgba(168, 85, 247, 0)",
                                            "0 0 0 0 rgba(168, 85, 247, 0)"
                                        ]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeOut"
                                    }}
                                >
                                    <Cpu className="w-12 h-12 text-neon-purple" />
                                </motion.div>
                                <div className="space-y-2">
                                    <div className="text-4xl font-bold text-white font-mono">4+ Yrs</div>
                                    <div className="text-xs text-gray-400 uppercase tracking-widest font-mono">Industry Experience</div>
                                </div>
                            </div>

                            {/* Orbital elements */}
                            <div className="absolute top-10 left-10 w-20 h-20 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
                            <div className="absolute bottom-10 right-10 w-32 h-32 border border-white/5 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
                        </div>

                        {/* Float badges */}
                        <motion.div
                            className="absolute -top-6 -right-6 px-4 py-2 glass rounded-lg border-neon-blue/30 text-xs font-mono text-neon-blue shadow-neon-glow-blue"
                            whileHover={{ scale: 1.1, y: -5 }}
                        >
                            SDET_MODE: ACTIVE
                        </motion.div>
                        <motion.div
                            className="absolute -bottom-4 -left-4 px-4 py-2 glass rounded-lg border-neon-cyan/30 text-xs font-mono text-neon-cyan"
                            whileHover={{ scale: 1.1, y: 5 }}
                        >
                            {`// CI_CD: OPTIMIZED`}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
