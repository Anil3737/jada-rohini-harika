import { motion as Motion } from 'framer-motion';
import { Award, Trophy } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { certificationsData, achievementsData } from '../../utils/constants';

export default function Certifications() {
    return (
        <section id="certifications" className="py-20 relative z-10 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading title="Certifications & Achievements" subtitle="Credentials" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Certifications */}
                    <div className="space-y-5">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="p-2.5 glass rounded-xl text-primary">
                                <Award size={22} />
                            </span>
                            <h3 className="text-2xl font-bold text-foreground">Certifications</h3>
                        </div>

                        <div className="space-y-4">
                            {certificationsData.map((cert, index) => (
                                <Motion.div
                                    key={cert.title}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.08 }}
                                    className="glass p-6 rounded-3xl hover:border-primary/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                                >
                                    <div className="space-y-1">
                                        <h4 className="font-bold text-base sm:text-lg text-foreground">
                                            {cert.title}
                                        </h4>
                                        <p className="text-sm text-foreground/70">{cert.issuer}</p>
                                    </div>
                                    <span className="self-start sm:self-center shrink-0 px-3.5 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
                                        {cert.date}
                                    </span>
                                </Motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Achievements */}
                    <div className="space-y-5">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="p-2.5 glass rounded-xl text-secondary">
                                <Trophy size={22} />
                            </span>
                            <h3 className="text-2xl font-bold text-foreground">Achievements</h3>
                        </div>

                        <div className="space-y-4">
                            {achievementsData.map((achievement, index) => (
                                <Motion.div
                                    key={achievement.title}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.08 }}
                                    className="glass p-6 rounded-3xl hover:border-secondary/40 transition-all space-y-2"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <h4 className="font-bold text-base sm:text-lg text-foreground">
                                            {achievement.title}
                                        </h4>
                                        <span className="shrink-0 px-3 py-1 text-xs font-semibold rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                                            {achievement.badge}
                                        </span>
                                    </div>
                                    <p className="text-sm text-foreground/70 leading-relaxed">
                                        {achievement.description}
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
