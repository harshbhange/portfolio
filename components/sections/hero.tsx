
"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";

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

export default function Hero() {

    return (
        <section
            id="home"
            className="relative flex min-h-[calc(100vh-4.5rem)] items-center justify-center px-6"
            style={{ minHeight: "calc(100svh - 4.5rem)" }}
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute left-1/2 top-1/4 size-80 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />
            </div>

            <div className="mx-auto w-full max-w-4xl space-y-5">
                {/* Availability Badge */}
                <motion.div
                    variants={itemAnimation}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm text-muted-foreground shadow-sm"
                >
                    <span className="relative flex size-2">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" />
                        <span className="relative inline-flex size-2 rounded-full bg-green-500" />
                    </span>
                    Open to opportunities
                </motion.div>

                {/* Greeting */}
                <motion.p
                    variants={itemAnimation}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="text-sm font-medium tracking-wide text-muted-foreground"
                >
                    👋 Hello, I'm
                </motion.p>

                {/* Name */}
                <motion.h1
                    variants={itemAnimation}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
                >
                    Harsh
                </motion.h1>

                {/* Role */}
                <motion.h2
                    variants={itemAnimation}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.7, delay: 0.7 }}
                    className="text-2xl font-semibold tracking-tight text-muted-foreground sm:text-3xl"
                >
                    Aspiring Full-Stack Developer
                </motion.h2>

                {/* Description */}
                <motion.p
                    variants={itemAnimation}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.7, delay: 0.9 }}
                    className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                >
                    I build modern, responsive web applications and enjoy turning ideas
                    into practical digital experiences.
                </motion.p>

                {/* Buttons */}
                <motion.div
                    variants={itemAnimation}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.7, delay: 1.1 }}
                    className="flex flex-wrap items-center gap-4 pt-3"
                >
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-105 hover:opacity-90 active:scale-95"
                    >
                        View Projects
                        <ArrowUpRight size={16} />
                    </Link>

                    <Link
                        href="/contact"
                        className="rounded-full border px-6 py-3 text-sm font-medium transition-colors hover:scale-105 hover:bg-accent active:scale-95"
                    >
                        Contact Me
                    </Link>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 1.3 }}
                    className="flex items-center gap-5 pt-5"
                >
                    <a
                        href="https://github.com/harshbhange"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                        aria-label="GitHub"
                    >
                        <FaGithub size={22} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
