
"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const itemAnimation = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
    },
};

export default function Contact() {
    return (
        <section id="contact" className="px-6 py-24">
            <div className="mx-auto max-w-4xl">
                <motion.p
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    variants={itemAnimation}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="mb-3 text-sm font-medium tracking-widest text-primary uppercase"
                >
                    Get in touch
                </motion.p>

                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    variants={itemAnimation}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl"
                >
                    Let's work together.
                </motion.h2>

                <motion.p
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    variants={itemAnimation}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="mb-8 max-w-2xl text-muted-foreground"
                >
                    Have a project in mind, want to collaborate, or just want to say
                    hello? Feel free to reach out.
                </motion.p>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    variants={itemAnimation}
                    transition={{ duration: 0.7, delay: 0.4 }}
                >
                    <a
                        href="mailto:YOUR_EMAIL@example.com"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-105 hover:opacity-90 active:scale-95"
                    >
                        Send me an email
                        <ArrowUpRight size={16} />
                    </a>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    variants={itemAnimation}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className="mt-8 flex items-center gap-5"
                >
                    <a
                        href="https://github.com/harshbhange"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <FaGithub size={22} />
                    </a>

                    <a
                        href="YOUR_LINKEDIN_URL"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <FaLinkedin size={22} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
