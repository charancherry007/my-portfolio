"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, FileText, ChevronRight, ArrowDown } from "lucide-react";
import Typewriter from "typewriter-effect";

interface Particle {
    top: string;
    left: string;
    size: string;
    xRange: number;
    duration: number;
}

export default function Hero() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        // Move particle initialization to a separate macrotask to avoid
        // strict 'set-state-in-effect' lint warnings during first render
        const timer = setTimeout(() => {
            const items = [...Array(15)].map(() => ({
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                size: `${Math.random() * 10 + 2}px`,
                xRange: Math.random() * 20 - 10,
                duration: Math.random() * 3 + 2,
            }));
            setParticles(items);
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden pt-20">
            {/* Enhanced Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] -z-10 animate-pulse delay-1000" />

            {/* Additional floating particles */}
            {particles.map((p, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-neon-cyan/20"
                    style={{
                        top: p.top,
                        left: p.left,
                        width: p.size,
                        height: p.size,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        x: [0, p.xRange, 0],
                        opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl w-full text-center"
            >
                <div className="flex justify-center items-center gap-2 mb-6">
                    <div className="px-3 py-1 bg-neon-blue/10 border border-neon-blue/30 rounded-full flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue"></span>
                        </span>
                        <span className="text-xs font-mono text-neon-blue uppercase tracking-widest">{`Available for projects`}</span>
                    </div>
                </div>

                <motion.h1
                    className="text-5xl md:text-7xl font-bold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <span className="gradient-text">{`Charan Kumar`}</span><span className="text-neon-blue">.</span>
                </motion.h1>

                <motion.div
                    className="text-xl md:text-2xl text-gray-400 font-mono mb-8 flex items-center justify-center h-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <span className="mr-2 text-neon-cyan">&gt;</span>
                    <Typewriter
                        options={{
                            strings: [
                                "Senior QA Automation Engineer",
                                "SDET | UI & API Expert",
                                "AI-Powered Testing Enthusiast",
                                "Ex-Capgemini @ 4+ Years",
                            ],
                            autoStart: true,
                            loop: true,
                            deleteSpeed: 30,
                            delay: 50,
                        }}
                    />
                </motion.div>

                <motion.p
                    className="text-lg text-gray-400 max-w-2xl mb-10 leading-relaxed mx-auto typography-body"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    &quot;Breaking software so users don&apos;t have to.&quot; Specializing in building scalable automation frameworks
                    and AI-driven quality tools to engineer excellence at scale.
                </motion.p>

                <motion.div
                    className="flex flex-wrap justify-center gap-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                        className="group relative px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold rounded-lg overflow-hidden transition-all hover:neon-glow-blue shadow-lg"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            View My Work <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                    </motion.button>

                    <motion.a
                        href="/Charan_Kumar_Resume.pdf"
                        download="Charan_Kumar_Resume.pdf"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 bg-white/5 border border-white/10 text-white font-semibold rounded-lg flex items-center gap-2 transition-all hover:bg-white/10 hover:border-white/20 shadow-lg"
                    >
                        <FileText className="w-4 h-4" /> Download Resume
                    </motion.a>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    className="mt-16 flex flex-col items-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1 }}
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="text-gray-500"
                    >
                        <ArrowDown className="w-6 h-6 mx-auto" />
                    </motion.div>
                    <span className="text-xs text-gray-600 mt-2 font-mono">{`SCROLL TO EXPLORE`}</span>
                </motion.div>
            </motion.div>

            {/* Terminal Preview */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                whileHover={{ y: -5 }}
                className="mt-20 w-full max-w-3xl glass-card rounded-xl overflow-hidden shadow-2xl border-t border-white/5"
            >
                <div className="bg-white/5 px-4 py-2 border-b border-white/10 flex items-center justify-between">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest flex items-center gap-2">
                        <Terminal className="w-3 h-3" /> {`charan --profile`}
                    </div>
                </div>
                <div className="p-6 font-mono text-sm">
                    <p className="text-green-400">{`$ npx charan-bio --full`}</p>
                    <p className="text-gray-300 mt-2">
                        <span className="text-neon-blue">expertise:</span> {`["Playwright", "Selenium", "TOSCA", "RestAssured PI Testing"]`}
                    </p>
                    <p className="text-gray-300">
                        <span className="text-neon-purple">projects:</span> {`["Salesforce TWD","E-Commerce Application Automation","Salescore API Automation","Mobile Automation"]`}
                    </p>
                    <p className="text-gray-300">
                        <span className="text-neon-cyan">philosophy:</span> {`"Quality is not tested in - it is engineered."`}
                    </p>
                    <p className="mt-2 flex items-center">
                        <span className="text-gray-500 mr-2">$</span>
                        <span className="animate-pulse w-2 h-4 bg-neon-blue block"></span>
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
