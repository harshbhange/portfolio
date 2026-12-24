
"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function ThemeToggle() {
    const { theme, resolvedTheme, setTheme } = useTheme();

    const [mounted, setMounted] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const toggleTheme = () => {
        if (isAnimating) return;

        setIsAnimating(true);

        setTimeout(() => {
            setTheme(resolvedTheme === "dark" ? "light" : "dark");
            setIsAnimating(false);
        }, 200);
    };

    if (!mounted) return null;

    return (
        <>
            <button
                onClick={toggleTheme}
                disabled={isAnimating}
                className="relative flex size-9 items-center justify-center rounded-full border bg-background transition-colors hover:bg-accent disabled:cursor-wait"
                aria-label="Toggle theme"
                aria-pressed={resolvedTheme === "dark"}
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={resolvedTheme === "dark" ? "moon" : "sun"}
                        initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="flex items-center justify-center"
                    >
                        {resolvedTheme === "dark" ? (
                            <Moon size={18} />
                        ) : (
                            <Sun size={18} />
                        )}
                    </motion.span>
                </AnimatePresence>
            </button>

            <AnimatePresence>
                {isAnimating && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.7 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pointer-events-none fixed inset-0 z-9999 bg-background"
                    />
                )}
            </AnimatePresence>
        </>
    );
}
