"use client";

import { motion } from "framer-motion";
import {
    Database,
    Cpu,
    Cloud,
    TestTube2
} from "lucide-react";

const skillCategories = [
    {
        title: "Automation Architecture",
        icon: <Cpu className="w-5 h-5 text-neon-blue" />,
        skills: [
            { name: "Playwright", level: 95, color: "bg-gradient-to-r from-neon-blue to-neon-cyan" },
            { name: "Selenium (Java)", level: 90, color: "bg-gradient-to-r from-blue-500 to-indigo-500" },
            { name: "TOSCA / TestComplete", level: 85, color: "bg-gradient-to-r from-neon-purple to-neon-pink" },
            { name: "Appium", level: 80, color: "bg-gradient-to-r from-neon-cyan to-teal-400" },
        ]
    },
    {
        title: "API & Backend Testing",
        icon: <Database className="w-5 h-5 text-neon-purple" />,
        skills: [
            { name: "RestAssured", level: 95, color: "bg-gradient-to-r from-neon-purple to-violet-500" },
            { name: "Postman", level: 90, color: "bg-gradient-to-r from-purple-500 to-fuchsia-500" },
            { name: "SQL Validation", level: 85, color: "bg-gradient-to-r from-neon-cyan to-sky-400" },
        ]
    },
    {
        title: "DevOps & CI/CD",
        icon: <Cloud className="w-5 h-5 text-neon-cyan" />,
        skills: [
            { name: "Jenkins / Azure DevOps", level: 85, color: "bg-gradient-to-r from-neon-cyan to-emerald-400" },
            { name: "GitHub Actions", level: 90, color: "bg-gradient-to-r from-cyan-500 to-teal-500" },
            { name: "Git / Version Control", level: 95, color: "bg-gradient-to-r from-blue-600 to-indigo-600" },
        ]
    },
    {
        title: "AI & Specialized Tools",
        icon: <TestTube2 className="w-5 h-5 text-neon-blue" />,
        skills: [
            { name: "LLM-assisted Testing", level: 90, color: "bg-gradient-to-r from-neon-blue to-neon-purple" },
            { name: "Burp Suite", level: 70, color: "bg-gradient-to-r from-neon-purple to-pink-500" },
            { name: "JMeter", level: 80, color: "bg-gradient-to-r from-neon-cyan to-cyan-400" },
            { name: "Allure Reporting", level: 95, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
        ]
    }
];

export default function SkillsMatrix() {
    return (
        <section className="spacing-section relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 h-full w-1/3 bg-[linear-gradient(to_bottom,transparent,#80808005,transparent)] -z-10" />

            <div className="spacing-container">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <motion.h2
                            className="text-sm font-mono text-neon-blue uppercase tracking-[0.3em] mb-4"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            Capability_Model.v1
                        </motion.h2>
                        <motion.h3
                            className="typography-heading text-white"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            Skills Matrix<span className="text-neon-blue">_</span>
                        </motion.h3>
                    </div>
                    <motion.p
                        className="text-gray-400 max-w-md font-mono text-sm border-l-2 border-neon-blue/30 pl-4"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        A comprehensive overview of technical competencies developed over 4+ years in QA engineering.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="glass-card p-6 rounded-2xl group transition-all duration-300 hover:neon-glow-blue"
                        >
                            <div className="flex items-center gap-3 mb-8">
                                <motion.div
                                    className="p-2 bg-white/5 rounded-lg border border-white/10 transition-colors group-hover:border-neon-blue/50"
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                >
                                    {category.icon}
                                </motion.div>
                                <h4 className="text-white font-semibold flex-1">{category.title}</h4>
                            </div>

                            <div className="space-y-6">
                                {category.skills.map((skill, sIdx) => (
                                    <div key={sIdx} className="space-y-2">
                                        <div className="flex justify-between items-end">
                                            <span className="text-sm text-gray-300 font-mono">{skill.name}</span>
                                            <span className="text-[10px] text-gray-500 font-mono">{skill.level}%</span>
                                        </div>
                                        <div className="h-2 bg-white/5 rounded-full overflow-hidden relative">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                                                className={`h-full ${skill.color} relative rounded-full`}
                                            >
                                                <div className="absolute inset-0 bg-white/20 animate-[scanline_2s_infinite]" />
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-30" />
                                            </motion.div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Decorative elements */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-blue/5 rounded-full blur-3xl -z-10"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 6, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-neon-purple/5 rounded-full blur-3xl -z-10"
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
            </div>
        </section>
    );
}
