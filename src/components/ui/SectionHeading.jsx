import { motion as Motion } from 'framer-motion';

export default function SectionHeading({ title, subtitle }) {
    return (
        <div className="text-center mb-14">
            <Motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-primary/10 text-primary border border-primary/20 mb-3"
            >
                {subtitle}
            </Motion.span>
            <Motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground"
            >
                {title}
            </Motion.h2>
            <Motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="w-20 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto mt-5 rounded-full"
            />
        </div>
    );
}
