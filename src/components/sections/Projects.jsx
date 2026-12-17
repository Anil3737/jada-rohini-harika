import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Recycle, CheckCircle2, Layers } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { projectsData } from '../../utils/constants';

const categories = ["All", "Machine Learning", "Computer Vision & IoT"];

export default function Projects() {
    const [filter, setFilter] = useState("All");

    const filteredProjects =
        filter === "All"
            ? projectsData
            : projectsData.filter((project) => project.category === filter);

    return (
        <section id="projects" className="py-20 relative z-10 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading title="Featured Projects" subtitle="Applied AI & ML" />

                {/* Filter Bar */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground/60 mr-2">
                        <Layers size={15} />
                        Filter:
                    </span>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                                filter === cat
                                    ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25'
                                    : 'glass text-foreground/80 hover:border-primary/40 hover:text-primary'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <Motion.article
                                key={project.id}
                                layout
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.35 }}
                                className="glass rounded-3xl overflow-hidden hover:border-primary/40 transition-all flex flex-col"
                            >
                                {/* Visual Header Banner */}
                                <div className={`relative p-6 sm:p-7 bg-gradient-to-br ${project.accent} border-b border-border`}>
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="p-3 rounded-2xl glass text-primary">
                                            {project.id === 1 ? (
                                                <ShieldCheck size={28} />
                                            ) : (
                                                <Recycle size={28} className="text-secondary" />
                                            )}
                                        </div>
                                        <div className="flex flex-wrap gap-2 justify-end">
                                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/15 text-primary border border-primary/25">
                                                {project.category}
                                            </span>
                                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-secondary/15 text-secondary border border-secondary/25">
                                                {project.role}
                                            </span>
                                        </div>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-5 leading-snug">
                                        {project.title}
                                    </h3>
                                </div>

                                {/* Project Content */}
                                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                                    <div className="space-y-4">
                                        <p className="text-foreground/75 text-sm sm:text-base leading-relaxed">
                                            {project.description}
                                        </p>

                                        <ul className="space-y-2.5">
                                            {project.highlights.map((point, idx) => (
                                                <li
                                                    key={idx}
                                                    className="flex items-start gap-2.5 text-sm text-foreground/80"
                                                >
                                                    <CheckCircle2
                                                        size={16}
                                                        className="text-secondary shrink-0 mt-0.5"
                                                    />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-4 border-t border-border flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-xs font-mono font-medium px-3 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Motion.article>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
