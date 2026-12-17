import { Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';
import { profileData } from '../../utils/constants';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="border-t border-border glass mt-16 relative z-10 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div className="space-y-3">
                        <h3 className="text-2xl font-bold gradient-text">{profileData.name}</h3>
                        <p className="text-foreground/70 text-sm leading-relaxed max-w-sm">
                            B.Tech Artificial Intelligence & Data Science student passionate about Python, Java, Machine Learning, and practical AI solutions.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/80">
                            Quick Navigation
                        </h4>
                        <ul className="grid grid-cols-2 gap-2 text-sm">
                            <li><a href="#about" className="text-foreground/70 hover:text-primary transition-colors">About</a></li>
                            <li><a href="#skills" className="text-foreground/70 hover:text-primary transition-colors">Skills</a></li>
                            <li><a href="#projects" className="text-foreground/70 hover:text-primary transition-colors">Projects</a></li>
                            <li><a href="#experience" className="text-foreground/70 hover:text-primary transition-colors">Experience & Edu</a></li>
                            <li><a href="#certifications" className="text-foreground/70 hover:text-primary transition-colors">Certifications</a></li>
                            <li><a href="#contact" className="text-foreground/70 hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div className="space-y-3">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/80">
                            Connect
                        </h4>
                        <div className="flex flex-wrap gap-3">
                            <a
                                href={profileData.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="p-2.5 glass rounded-xl hover:text-primary hover:border-primary/40 transition-all"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href={`mailto:${profileData.email}`}
                                aria-label="Email"
                                className="p-2.5 glass rounded-xl hover:text-secondary hover:border-secondary/40 transition-all"
                            >
                                <Mail size={18} />
                            </a>
                            <a
                                href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                                aria-label="Phone"
                                className="p-2.5 glass rounded-xl hover:text-accent hover:border-accent/40 transition-all"
                            >
                                <Phone size={18} />
                            </a>
                            <button
                                onClick={scrollToTop}
                                aria-label="Back to top"
                                className="p-2.5 glass rounded-xl hover:text-primary hover:border-primary/40 transition-all cursor-pointer ml-auto"
                            >
                                <ArrowUp size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-foreground/60">
                    <p>© {currentYear} {profileData.name}. All rights reserved.</p>
                    <p>Artificial Intelligence & Data Science Portfolio</p>
                </div>
            </div>
        </footer>
    );
}
