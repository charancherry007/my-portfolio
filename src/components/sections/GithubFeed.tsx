"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, ExternalLink, Code2 } from "lucide-react";

interface Repo {
    id: number;
    name: string;
    description: string;
    stargazers_count: number;
    forks_count: number;
    html_url: string;
    language: string;
}

export default function GitHubFeed() {
    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://api.github.com/users/charancherry007/repos?sort=updated&per_page=6")
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setRepos(data);
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return null;

    return (
        <section className="py-24 px-4 relative overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 gap-4">
                    <div>
                        <h2 className="text-sm font-mono text-neon-blue uppercase tracking-[0.3em] mb-4">
                            Open_Source.log
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-bold text-white">
                            GitHub activity<span className="text-neon-blue">_</span>
                        </h3>
                    </div>
                    <a href="https://github.com/charancherry007" target="_blank" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors font-mono text-sm group">
                        <Github className="w-4 h-4" /> charancherry007 <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {repos.map((repo, idx) => (
                        <motion.a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                            className="glass-card p-6 rounded-2xl group flex flex-col hover:border-neon-blue/30"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <Code2 className="w-5 h-5 text-neon-blue" />
                                <div className="flex items-center gap-3 text-gray-500 font-mono text-[10px]">
                                    <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500/50" /> {repo.stargazers_count}</span>
                                    <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> {repo.forks_count}</span>
                                </div>
                            </div>

                            <h4 className="text-white font-bold mb-2 group-hover:text-neon-blue transition-colors">
                                {repo.name}
                            </h4>
                            <p className="text-gray-500 text-xs mb-6 line-clamp-2 leading-relaxed">
                                {repo.description || "No description provided."}
                            </p>

                            <div className="mt-auto flex items-center justify-between">
                                {repo.language && (
                                    <span className="text-[10px] font-mono text-neon-blue/80 bg-neon-blue/5 px-2 py-0.5 rounded">
                                        {repo.language}
                                    </span>
                                )}
                                <span className="text-[10px] font-mono text-gray-600">view_repo()</span>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
