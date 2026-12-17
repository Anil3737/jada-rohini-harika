import { motion as Motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { experienceData, educationData } from '../../utils/constants';

export default function Experience() {
    return (
        <section id="experience" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    title="Internships & Education"
                    subtitle="Academic & Industry Journey"
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Virtual Internships */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="p-2.5 rounded-xl glass text-primary">
                                <Briefcase size={22} />
                            </span>
                            <h3 className="text-2xl font-bold text-foreground">
                                Virtual Internships
                            </h3>
                        </div>

                        <div className="space-y-6">
                            {experienceData.map((exp, index) => (
                                <Motion.div
                                    key={exp.role}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.45, delay: index * 0.1 }}
                                    className="glass p-6 sm:p-7 rounded-3xl hover:border-primary/40 transition-all space-y-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                                            <Calendar size={13} />
                                            {exp.duration}
                                        </span>
                                        <span className="text-xs font-medium text-foreground/60">
                                            {exp.company}
                                        </span>
                                    </div>

                                    <h4 className="text-xl font-bold text-foreground">
                                        {exp.role}
                                    </h4>

                                    <ul className="space-y-2">
                                        {exp.points.map((point, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2.5 text-sm text-foreground/75"
                                            >
                                                <CheckCircle2
                                                    size={16}
                                                    className="text-secondary shrink-0 mt-0.5"
                                                />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {exp.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-foreground/[0.04] dark:bg-white/[0.05] text-foreground/80 border border-border"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </Motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="p-2.5 rounded-xl glass text-secondary">
                                <GraduationCap size={22} />
                            </span>
                            <h3 className="text-2xl font-bold text-foreground">
                                Education
                            </h3>
                        </div>

                        <div className="space-y-5">
                            {educationData.map((edu, index) => (
                                <Motion.div
                                    key={edu.degree}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.45, delay: index * 0.1 }}
                                    className="glass p-6 rounded-3xl hover:border-secondary/40 transition-all"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                                            {edu.duration}
                                        </span>
                                        <span className="text-sm font-bold font-mono text-primary">
                                            {edu.score}
                                        </span>
                                    </div>

                                    <h4 className="text-lg font-bold text-foreground">
                                        {edu.degree}
                                    </h4>
                                    <p className="text-sm text-foreground/70 mt-1">
                                        {edu.institution}
                                    </p>
                                </Motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
