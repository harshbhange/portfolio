
"use client";

import { motion } from "motion/react";

const itemAnimation = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export default function BlogHeader() {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={itemAnimation}
            transition={{ duration: 0.6 }}
            className="mb-16"
        >
            <p className="mb-3 text-sm font-medium tracking-widest text-primary uppercase">
                My Thoughts
            </p>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Blog & Articles.
            </h1>

            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                Thoughts, tutorials, experiences and things I'm learning
                throughout my journey as a developer.
            </p>
        </motion.div>
    );
}
