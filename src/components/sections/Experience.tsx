"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";

const experiences = [
    {
        role: "Senior QA Automation Engineer",
        company: "Capgemini",
        period: "2022 – Present",
        highlights: [
            "Developed Selenium-based UI test suites for E-Comm and Salesforce applications.",
            "Built scalable automation frameworks reducing regression time by 30–40%.",
            "Owned multi-module testing strategies for major e-commerce platforms.",
            "Integrated automated tests into CI/CD pipelines (GitHub Actions/Jenkins).",
            "Led API automation efforts using RestAssured and Java.",
            "Conducted thorough manual and exploratory testing sessions.",
            "Collaborated with developers to identify and resolve critical bugs early."
        ]
    }
];

export default function ExperienceTimeline() {
    return (
        <section className="spacing-section relative overflow-hidden bg-white/[0.01]">
            <div className="spacing-container max-w-4xl">
                <motion.div
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <motion.h2
                        className="text-sm font-mono text-neon-purple uppercase tracking-[0.3em] mb-4"
                        whileHover={{ scale: 1.05 }}
                    >
                        Career_Log.bin
                    </motion.h2>
                    <motion.h3
                        className="typography-heading text-white"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Professional Journey<span className="text-neon-purple">_</span>
                    </motion.h3>
                </motion.div>

                <div className="relative border-l-2 border-white/5 ml-4 md:ml-0">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.2 }}
                            whileHover={{ x: 10 }}
                            className="mb-16 last:mb-0 relative pl-10 group"
                        >
                            {/* Timeline Dot */}
                            <motion.div
                                className="absolute left-[-9px] top-0 w-4 h-4 bg-[#030712] border-2 border-neon-purple rounded-full z-10"
                                whileHover={{ scale: 1.5, backgroundColor: "var(--color-neon-purple)" }}
                            >
                                <div className="absolute inset-0 bg-neon-purple rounded-full animate-ping opacity-20" />
                            </motion.div>

                            <motion.div
                                className="flex flex-col md:flex-row md:items-center gap-2 mb-6"
                                whileHover={{ scale: 1.02 }}
                            >
                                <h4 className="text-2xl font-bold text-white">{exp.role}</h4>
                                <span className="hidden md:block text-gray-700">|</span>
                                <div className="flex items-center gap-2 text-neon-purple font-mono text-sm">
                                    <Briefcase className="w-3 h-3" /> {exp.company}
                                </div>
                                <div className="flex items-center gap-2 text-gray-500 font-mono text-xs md:ml-auto">
                                    <Calendar className="w-3 h-3" /> {exp.period}
                                </div>
                            </motion.div>

                            <ul className="space-y-4">
                                {exp.highlights.map((highlight, hIdx) => (
                                    <motion.li
                                        key={hIdx}
                                        className="flex gap-3 text-gray-400 leading-relaxed text-sm group"
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: 0.4 + hIdx * 0.1 }}
                                        whileHover={{ x: 5 }}
                                    >
                                        <motion.div
                                            whileHover={{ x: 3, color: "var(--color-neon-purple)" }}
                                        >
                                            <ChevronRight className="w-4 h-4 text-neon-purple/50 mt-1 flex-shrink-0 transition-transform" />
                                        </motion.div>
                                        {highlight}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Decorative elements */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-40 h-40 bg-neon-purple/5 rounded-full blur-3xl -z-10"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
                    transition={{ duration: 10, repeat: Infinity }}
                />
            </div>
        </section>
    );
}
