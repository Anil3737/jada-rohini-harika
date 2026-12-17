import { useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, Sparkles, FileText, BrainCircuit, Code2, Award } from 'lucide-react';
import ParticlesBackground from '../ui/ParticlesBackground';
import { profileData } from '../../utils/constants';

export default function Hero({ darkMode }) {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = profileData.roleTitles[roleIndex];
        const timeout = setTimeout(
            () => {
                if (!isDeleting) {
                    const nextText = currentRole.slice(0, displayedText.length + 1);
                    setDisplayedText(nextText);
                    if (nextText === currentRole) {
                        setTimeout(() => setIsDeleting(true), 1200);
                    }
                } else {
                    const nextText = currentRole.slice(0, displayedText.length - 1);
                    setDisplayedText(nextText);
                    if (nextText === '') {
                        setIsDeleting(false);
                        setRoleIndex((prev) => (prev + 1) % profileData.roleTitles.length);
                    }
                }
            },
            isDeleting ? 40 : 65
        );

        return () => clearTimeout(timeout);
    }, [displayedText, isDeleting, roleIndex]);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
        >
            <ParticlesBackground darkMode={darkMode} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Left Content */}
                    <Motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65 }}
                        className="lg:col-span-7 space-y-6 text-center lg:text-left"
                    >
                        <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-primary border border-primary/25">
                            <Sparkles size={15} />
                            <span>B.Tech AI & Data Science • Class of 2027</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12]">
                            Hi, I&apos;m{' '}
                            <span className="gradient-text block sm:inline">
                                {profileData.name}
                            </span>
                        </h1>

                        <div className="text-xl sm:text-2xl font-semibold text-foreground/85 min-h-[36px] font-mono">
                            <span>{displayedText}</span>
                            <span className="inline-block w-0.5 h-6 bg-primary ml-1 align-middle animate-pulse" />
                        </div>

                        <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            {profileData.summary}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                            <a
                                href="#projects"
                                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
                            >
                                <span>Explore Projects</span>
                                <ArrowRight size={18} />
                            </a>
                            <a
                                href="#contact"
                                className="px-7 py-3.5 rounded-xl glass hover:border-primary/40 font-semibold transition-all hover:-translate-y-0.5 flex items-center gap-2 w-full sm:w-auto justify-center"
                            >
                                <FileText size={18} className="text-primary" />
                                <span>Contact & Resume</span>
                            </a>
                        </div>

                        {/* Quick Metrics */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                            {profileData.highlights.map((item) => (
                                <div
                                    key={item.label}
                                    className="glass rounded-2xl p-3.5 text-center lg:text-left hover:border-primary/35 transition-colors"
                                >
                                    <div className="text-xl sm:text-2xl font-bold gradient-text">
                                        {item.value}
                                    </div>
                                    <div className="text-xs text-foreground/65 mt-0.5">
                                        {item.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Motion.div>

                    {/* Right Interactive Showcase Card */}
                    <Motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="lg:col-span-5"
                    >
                        <div className="relative max-w-md mx-auto">
                            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-primary/25 via-accent/20 to-secondary/25 blur-2xl opacity-75" />

                            <div className="relative glass rounded-3xl p-6 sm:p-7 space-y-6">
                                <div className="flex items-center justify-between border-b border-border pb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-md">
                                            JRH
                                        </div>
                                        <div>
                                            <h2 className="font-bold text-base text-foreground">
                                                {profileData.shortName}
                                            </h2>
                                            <p className="text-xs text-foreground/60">
                                                AI & Data Science Engineer
                                            </p>
                                        </div>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/25">
                                        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                        Open to Roles
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-primary/5 border border-primary/15">
                                        <BrainCircuit size={20} className="text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-sm font-semibold text-foreground">
                                                AI & Computer Vision Projects
                                            </div>
                                            <div className="text-xs text-foreground/65 mt-0.5">
                                                Phishing Website Detection (ML) & Smart Waste Sorting System (CV + IoT)
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-secondary/5 border border-secondary/15">
                                        <Code2 size={20} className="text-secondary shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-sm font-semibold text-foreground">
                                                Core Technical Stack
                                            </div>
                                            <div className="text-xs text-foreground/65 mt-0.5">
                                                Python • Java • C • HTML • DBMS • MySQL
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-accent/5 border border-accent/15">
                                        <Award size={20} className="text-accent shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-sm font-semibold text-foreground">
                                                NPTEL Programming in Java
                                            </div>
                                            <div className="text-xs text-foreground/65 mt-0.5">
                                                Elite Gold Certification — Score: 93% (Jan–Apr 2026)
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-border flex items-center justify-between text-xs text-foreground/65 font-mono">
                                    <span>MLWEC, Guntur</span>
                                    <span>CGPA: 8.6 / 10</span>
                                </div>
                            </div>
                        </div>
                    </Motion.div>
                </div>
            </div>
        </section>
    );
}
