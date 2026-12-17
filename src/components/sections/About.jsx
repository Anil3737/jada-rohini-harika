import { motion as Motion } from 'framer-motion';
import { CheckCircle2, Heart, Sparkles } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { focusAreas, profileData } from '../../utils/constants';

export default function About() {
    return (
        <section id="about" className="py-20 relative z-10 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading title="About Me" subtitle="Profile & Strengths" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Summary + Strengths & Interests */}
                    <Motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-6 space-y-6"
                    >
                        <div className="glass rounded-3xl p-7 space-y-5">
                            <h3 className="text-2xl font-bold text-foreground">
                                Turning <span className="text-primary">AI & Data Science</span> into{' '}
                                <span className="text-secondary">Practical Solutions</span>.
                            </h3>
                            <p className="text-foreground/75 leading-relaxed">
                                {profileData.summary}
                            </p>
                            <p className="text-foreground/75 leading-relaxed">
                                Currently pursuing my B.Tech in Artificial Intelligence & Data Science at Malineni Lakshmaiah Women&apos;s Engineering College, Guntur, I combine strong programming fundamentals in Python, Java, and C with hands-on virtual internships in Cloud Computing and Robotic Process Automation.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="glass rounded-2xl p-6 space-y-3">
                                <div className="flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider">
                                    <Sparkles size={16} />
                                    <span>Key Strengths</span>
                                </div>
                                <ul className="space-y-2">
                                    {profileData.strengths.map((item) => (
                                        <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                                            <CheckCircle2 size={15} className="text-secondary shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="glass rounded-2xl p-6 space-y-3">
                                <div className="flex items-center gap-2 text-secondary font-semibold text-sm uppercase tracking-wider">
                                    <Heart size={16} />
                                    <span>Interests</span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {profileData.interests.map((interest) => (
                                        <span
                                            key={interest}
                                            className="px-3 py-1.5 rounded-xl text-xs font-medium bg-primary/10 text-foreground/85 border border-primary/15"
                                        >
                                            {interest}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Motion.div>

                    {/* Focus Areas */}
                    <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {focusAreas.map((area, index) => (
                            <Motion.div
                                key={area.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: index * 0.08 }}
                                whileHover={{ y: -4 }}
                                className="glass p-6 rounded-3xl hover:border-primary/40 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/15 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    {area.icon}
                                </div>
                                <h4 className="text-lg font-bold mb-2 text-foreground">
                                    {area.title}
                                </h4>
                                <p className="text-sm text-foreground/70 leading-relaxed">
                                    {area.description}
                                </p>
                            </Motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
