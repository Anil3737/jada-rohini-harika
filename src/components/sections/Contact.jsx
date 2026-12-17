import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Send, Copy, Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { profileData } from '../../utils/constants';

export default function Contact() {
    const [copiedField, setCopiedField] = useState(null);
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [openedMail, setOpenedMail] = useState(false);

    const copyValue = async (label, value) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedField(label);
            setTimeout(() => setCopiedField(null), 2000);
        } catch {
            // Clipboard may be blocked in restricted contexts
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
        const body = encodeURIComponent(
            `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
        );
        window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
        setOpenedMail(true);
        setTimeout(() => setOpenedMail(false), 4000);
    };

    return (
        <section id="contact" className="py-20 relative z-10 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading title="Get In Touch" subtitle="Contact" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Contact Cards */}
                    <Motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55 }}
                        className="lg:col-span-5 space-y-5"
                    >
                        <div className="space-y-2">
                            <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                                Let&apos;s connect
                            </h3>
                            <p className="text-foreground/70 leading-relaxed">
                                Open to AI & Data Science internships, entry-level opportunities, and collaborative engineering projects.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {/* Email */}
                            <div className="flex items-center justify-between gap-3 p-4 glass rounded-2xl hover:border-primary/40 transition-colors">
                                <a
                                    href={`mailto:${profileData.email}`}
                                    className="flex items-center gap-3.5 min-w-0"
                                >
                                    <div className="p-3 bg-primary/15 text-primary rounded-xl shrink-0">
                                        <Mail size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs text-foreground/55 font-medium">Email</p>
                                        <p className="text-sm sm:text-base font-semibold text-foreground truncate">
                                            {profileData.email}
                                        </p>
                                    </div>
                                </a>
                                <button
                                    type="button"
                                    onClick={() => copyValue('email', profileData.email)}
                                    aria-label="Copy email"
                                    className="p-2 rounded-xl hover:bg-primary/10 text-foreground/70 hover:text-primary transition-colors cursor-pointer shrink-0"
                                >
                                    {copiedField === 'email' ? <Check size={17} className="text-secondary" /> : <Copy size={17} />}
                                </button>
                            </div>

                            {/* Phone */}
                            <div className="flex items-center justify-between gap-3 p-4 glass rounded-2xl hover:border-secondary/40 transition-colors">
                                <a
                                    href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                                    className="flex items-center gap-3.5 min-w-0"
                                >
                                    <div className="p-3 bg-secondary/15 text-secondary rounded-xl shrink-0">
                                        <Phone size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs text-foreground/55 font-medium">Phone</p>
                                        <p className="text-sm sm:text-base font-semibold text-foreground">
                                            {profileData.phone}
                                        </p>
                                    </div>
                                </a>
                                <button
                                    type="button"
                                    onClick={() => copyValue('phone', profileData.phone)}
                                    aria-label="Copy phone"
                                    className="p-2 rounded-xl hover:bg-secondary/10 text-foreground/70 hover:text-secondary transition-colors cursor-pointer shrink-0"
                                >
                                    {copiedField === 'phone' ? <Check size={17} className="text-secondary" /> : <Copy size={17} />}
                                </button>
                            </div>

                            {/* LinkedIn */}
                            <a
                                href={profileData.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3.5 p-4 glass rounded-2xl hover:border-accent/40 transition-colors"
                            >
                                <div className="p-3 bg-accent/15 text-accent rounded-xl shrink-0">
                                    <Linkedin size={20} />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs text-foreground/55 font-medium">LinkedIn</p>
                                    <p className="text-sm sm:text-base font-semibold text-foreground truncate">
                                        linkedin.com/in/rohini-harika-077888368
                                    </p>
                                </div>
                            </a>

                            {/* Location */}
                            <div className="flex items-center gap-3.5 p-4 glass rounded-2xl">
                                <div className="p-3 bg-primary/15 text-primary rounded-xl shrink-0">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-foreground/55 font-medium">Location</p>
                                    <p className="text-sm sm:text-base font-semibold text-foreground">
                                        {profileData.location}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Motion.div>

                    {/* Email Composer Form */}
                    <Motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55 }}
                        className="lg:col-span-7"
                    >
                        <form
                            onSubmit={handleSubmit}
                            className="glass p-7 sm:p-8 rounded-3xl space-y-5"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label
                                        htmlFor="user_name"
                                        className="block text-sm font-medium text-foreground/80 mb-2"
                                    >
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="user_name"
                                        required
                                        value={formState.name}
                                        onChange={(e) =>
                                            setFormState({ ...formState, name: e.target.value })
                                        }
                                        placeholder="Enter your name"
                                        className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="user_email"
                                        className="block text-sm font-medium text-foreground/80 mb-2"
                                    >
                                        Your Email
                                    </label>
                                    <input
                                        type="email"
                                        id="user_email"
                                        required
                                        value={formState.email}
                                        onChange={(e) =>
                                            setFormState({ ...formState, email: e.target.value })
                                        }
                                        placeholder="you@example.com"
                                        className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-sm font-medium text-foreground/80 mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    rows="5"
                                    required
                                    value={formState.message}
                                    onChange={(e) =>
                                        setFormState({ ...formState, message: e.target.value })
                                    }
                                    placeholder="Write your message for Jada Rohini Harika..."
                                    className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary via-accent to-secondary text-white font-semibold text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <Send size={18} />
                                <span>Compose Email</span>
                            </button>

                            {openedMail && (
                                <p className="text-secondary text-sm text-center font-medium">
                                    Opening your email app addressed to {profileData.email}.
                                </p>
                            )}
                        </form>
                    </Motion.div>
                </div>
            </div>
        </section>
    );
}
