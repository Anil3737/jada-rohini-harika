import { motion as Motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { skillsData } from '../../utils/constants';

export default function Skills() {
    return (
        <section id="skills" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading title="Technical Skills" subtitle="Capabilities" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                    {skillsData.map((category, catIndex) => (
                        <Motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, delay: catIndex * 0.08 }}
                            className="glass p-7 rounded-3xl hover:border-primary/35 transition-all"
                        >
                            <div className="flex items-center gap-3 pb-4 mb-5 border-b border-border">
                                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-md`}>
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold text-foreground">
                                    {category.title}
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {category.skills.map((skill) => (
                                    <div
                                        key={skill.name}
                                        className="flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-foreground/[0.03] dark:bg-white/[0.03] border border-border hover:border-primary/35 transition-colors"
                                    >
                                        <span className="font-medium text-sm text-foreground">
                                            {skill.name}
                                        </span>
                                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 shrink-0">
                                            {skill.level}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
