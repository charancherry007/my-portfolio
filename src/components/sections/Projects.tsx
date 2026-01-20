"use client";

import { motion } from "framer-motion";
import { Github, Globe, Cpu, Lock, Zap, Smartphone, Database } from "lucide-react";

const projects = [
    {
        title: "Selenium Java TestNG Automation Framework",
        status: "Core Tool",
        description: "Enterprise-grade Selenium Java + TestNG framework with Allure reporting and CI/CD integration. Optimized for high-volume regression testing in retail.",
        tech: ["Java", "Selenium", "TestNG", "Maven", "Allure"],
        icon: <Globe className="w-6 h-6 text-neon-cyan" />,
        github: "https://github.com/charancherry007",
        features: ["CI/CD Ready", "Auto Reporting", "Multi-Browser"],
        color: "from-neon-cyan to-teal-400"
    },
    {
        title: "Playwright Automation Suite",
        status: "Scalable",
        description: "Modern web automation suite using Playwright with JavaScript. Features include POM, auto-waiting, and cross-browser testing for high-performance apps.",
        tech: ["Playwright", "JavaScript", "Node.js", "GitHub Actions"],
        icon: <Zap className="w-6 h-6 text-neon-blue" />,
        github: "https://github.com/charancherry007",
        features: ["POM Design", "Auto-Waiting", "Cross-Browser"],
        color: "from-blue-600 to-cyan-500"
    },
    {
        title: "RestAssured API Testing",
        status: "Robust",
        description: "Comprehensive API automation framework using RestAssured and Java. Implements JSON schema validation and data-driven testing for RESTful services.",
        tech: ["Java", "RestAssured", "Maven", "JSON Schema"],
        icon: <Cpu className="w-6 h-6 text-neon-purple" />,
        github: "https://github.com/charancherry007",
        features: ["JSON Validation", "Data-Driven", "RESTful API"],
        color: "from-purple-600 to-pink-500"
    },
    {
        title: "Appium Mobile Automation",
        status: "Cross-Platform",
        description: "Advanced mobile automation framework using Appium and Java. Supporting both Android and iOS platforms with a unified codebase and POM design.",
        tech: ["Appium", "Java", "Android", "iOS", "Maven"],
        icon: <Smartphone className="w-6 h-6 text-emerald-400" />,
        github: "https://github.com/charancherry007",
        features: ["Android & iOS", "Unified Code", "Device Cloud"],
        color: "from-green-600 to-emerald-500"
    },
    {
        title: "TestPilot",
        status: "Ongoing",
        description: "An AI-powered SDET assistant that generates intelligent XPath locators, detects broken links/images, and performs automated performance probing.",
        tech: ["Next.js", "Mistral AI", "Browser Extension", "Xpath Generater", "Broken Link Auditor", "Performance Probe"],
        icon: <Cpu className="w-6 h-6 text-neon-blue" />,
        github: "https://github.com/charancherry007",
        features: ["AI XPath Gen", "Broken Link Detec", "Perf Probe"],
        color: "from-neon-blue to-neon-cyan"
    },
    {
        title: "Vault Application",
        status: "Production Ready",
        description: "A secure, local-first encrypted information vault designed for privacy-conscious developers. Features AES-256 encryption and biometric-ready architecture.",
        tech: ["Electron", "React", "Node.js", "Crypto"],
        icon: <Lock className="w-6 h-6 text-neon-purple" />,
        github: "https://github.com/charancherry007",
        features: ["AES-256", "Local First", "Zero Knowledge"],
        color: "from-neon-purple to-neon-pink"
    },
    {
        title: "Tosca Enterprise Automation",
        status: "No-Code",
        description: "Enterprise-grade model-based test automation using Tricentis Tosca. Covering end-to-end testing across Web, API, and Database layers.",
        tech: ["TOSCA", "Web", "API", "Database", "AS1/AS2"],
        icon: <Database className="w-6 h-6 text-orange-400" />,
        github: "https://github.com/charancherry007",
        features: ["Model-Based", "API & DB", "E2E Testing"],
        color: "from-orange-500 to-red-500"
    },
    {
        title: "TestComplete Web Suite",
        status: "Scripted",
        description: "Robust web automation framework using TestComplete with VBScript. Optimized for dynamic web applications with powerful object recognition.",
        tech: ["TestComplete", "VBScript", "Web", "Reporting"],
        icon: <Globe className="w-6 h-6 text-indigo-400" />,
        github: "https://github.com/charancherry007",
        features: ["VBScript", "Object Spy", "Record & Play"],
        color: "from-indigo-500 to-blue-700"
    },
    {
        title: "Postman API Workspace",
        status: "Testing",
        description: "Comprehensive API testing workspace using Postman. Includes automated collection runs with Newman and environment-specific configurations.",
        tech: ["Postman", "Newman", "JavaScript", "JSON"],
        icon: <Zap className="w-6 h-6 text-orange-300" />,
        github: "https://github.com/charancherry007",
        features: ["Collections", "Env Sync", "Newman CLI"],
        color: "from-orange-600 to-yellow-500"
    }
];

export default function FeaturedProjects() {
    return (
        <section id="projects" className="spacing-section relative">
            <div className="spacing-container">
                <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 gap-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-sm font-mono text-neon-cyan uppercase tracking-[0.3em] mb-4">
                            Project_Artifacts
                        </h2>
                        <h3 className="typography-heading text-white">
                            Featured Work<span className="text-neon-cyan">_</span>
                        </h3>
                    </motion.div>
                    <motion.a
                        href="https://github.com/charancherry007"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-neon-cyan transition-colors font-mono text-sm underline decoration-gray-500/30 underline-offset-8"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        view_all_repositories()
                    </motion.a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative"
                        >
                            <div className="glass-card h-full p-8 rounded-3xl flex flex-col items-start transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                                <div className="flex justify-between items-start w-full mb-8">
                                    <motion.div
                                        className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-neon-cyan/50 transition-colors"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                    >
                                        {project.icon}
                                    </motion.div>
                                    <span className={`px-3 py-1 bg-gradient-to-r ${project.color} text-white text-[10px] font-mono rounded-full`}>
                                        {project.status}
                                    </span>
                                </div>

                                <motion.h4
                                    className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-neon-blue group-hover:to-neon-cyan transition-all duration-300"
                                    whileHover={{ scale: 1.02 }}
                                >
                                    {project.title}
                                </motion.h4>

                                <p className="text-gray-400 text-[13px] mb-8 leading-relaxed typography-body">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tech.map((t, i) => (
                                        <motion.span
                                            key={i}
                                            className="text-[10px] font-mono text-gray-500 bg-white/5 px-2 py-0.5 rounded border border-white/5"
                                            whileHover={{ scale: 1.1, backgroundColor: "rgba(59, 130, 246, 0.1)" }}
                                        >
                                            {t}
                                        </motion.span>
                                    ))}
                                </div>

                                <div className="mt-auto pt-6 border-t border-white/5 w-full flex justify-between items-center">
                                    <div className="flex gap-4">
                                        <motion.a
                                            href={project.github}
                                            className="text-gray-500 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
                                            whileHover={{ scale: 1.2, color: "#3b82f6" }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <Github className="w-5 h-5" />
                                        </motion.a>
                                    </div>
                                    <ul className="flex flex-col items-end gap-1">
                                        {project.features.map((f, i) => (
                                            <motion.li
                                                key={i}
                                                className="text-[9px] font-mono text-neon-cyan/70 flex items-center gap-1"
                                                initial={{ opacity: 0, x: 20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.2 + i * 0.1 }}
                                            >
                                                <span className="w-1 h-1 bg-neon-cyan rounded-full" /> {f}
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Enhanced Hover Glow Effect */}
                            <motion.div
                                className="absolute inset-0 -z-10 bg-gradient-to-br rounded-3xl blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                                style={{ background: `linear-gradient(135deg, var(--color-neon-blue), var(--color-neon-cyan))` }}
                            />

                            {/* Floating particles */}
                            <div className="absolute top-4 right-4 w-2 h-2 bg-neon-blue rounded-full opacity-70 animate-pulse" />
                            <div className="absolute bottom-6 left-6 w-1.5 h-1.5 bg-neon-cyan rounded-full animate-ping" />
                        </motion.div>
                    ))}
                </div>

                {/* Decorative elements */}
                <motion.div
                    className="absolute top-1/3 right-1/4 w-48 h-48 bg-neon-blue/5 rounded-full blur-3xl -z-10"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
            </div>
        </section>
    );
}
