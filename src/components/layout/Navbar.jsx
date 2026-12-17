import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../../utils/constants';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Credentials', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar({ darkMode, toggleTheme }) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        setIsOpen(false);
    };

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                scrolled ? 'glass py-3.5 shadow-lg' : 'bg-transparent py-5'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <a
                        href="#home"
                        onClick={(e) => scrollToSection(e, '#home')}
                        className="flex items-center gap-2.5 group"
                    >
                        <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center text-white font-bold text-sm shadow-md shadow-primary/25 group-hover:scale-105 transition-transform">
                            JR
                        </span>
                        <span className="text-xl font-bold tracking-tight gradient-text">
                            {profileData.brand}
                        </span>
                    </a>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-7">
                        <div className="flex items-center gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => scrollToSection(e, link.href)}
                                    className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>

                        <div className="flex items-center gap-2.5 pl-5 border-l border-border">
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-xl glass hover:border-primary/40 transition-colors text-foreground cursor-pointer"
                                aria-label="Toggle Theme"
                            >
                                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                            <a
                                href={profileData.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="p-2 rounded-xl glass hover:text-primary hover:border-primary/40 transition-colors text-foreground"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href={`mailto:${profileData.email}`}
                                aria-label="Email"
                                className="p-2 rounded-xl glass hover:text-secondary hover:border-secondary/40 transition-colors text-foreground"
                            >
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Mobile Actions */}
                    <div className="lg:hidden flex items-center gap-2">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-xl glass text-foreground cursor-pointer"
                            aria-label="Toggle Theme"
                        >
                            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button
                            onClick={() => setIsOpen((prev) => !prev)}
                            className="p-2 rounded-xl glass text-foreground cursor-pointer"
                            aria-label="Toggle Menu"
                        >
                            {isOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="lg:hidden glass mx-4 mt-3 rounded-2xl p-4 flex flex-col gap-2 shadow-2xl">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => scrollToSection(e, link.href)}
                            className="px-3 py-2.5 rounded-xl text-foreground/90 hover:bg-primary/10 hover:text-primary font-medium text-sm transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <div className="flex items-center gap-3 pt-3 mt-1 border-t border-border px-2">
                        <a
                            href={profileData.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg glass hover:text-primary"
                        >
                            <Linkedin size={15} />
                            <span>LinkedIn</span>
                        </a>
                        <a
                            href={`mailto:${profileData.email}`}
                            className="inline-flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg glass hover:text-secondary"
                        >
                            <Mail size={15} />
                            <span>Email</span>
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
