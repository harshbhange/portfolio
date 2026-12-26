
"use client";

import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import UserBtn from "./user-btn";
import ThemeToggle from "./theme-toggle";

const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/#projects" },
    { name: "Contact", href: "/#contact" },
    { name: "Blog", href: "/blog" },
];

export default function Navbar() {
    const [activeSection, setActiveSection] = useState("home");
    const [isOpen, setIsOpen] = useState(false);

    const pathname = usePathname();

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Detect the currently visible section
    useEffect(() => {
        if (pathname !== "/") return;

        const sections = ["home", "about", "projects", "contact"];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-20% 0px -60% 0px",
            }
        );

        sections.forEach((id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, [pathname]);

    // Check whether a navigation link is active
    const isActiveLink = (href: string) => {
        if (href.startsWith("/#")) {
            return pathname === "/" && activeSection === href.slice(2);
        }

        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <header className="sticky top-4 z-50 flex h-18 items-center justify-center px-4">
            <nav className="relative mx-auto flex h-14 w-full max-w-5xl items-center justify-between rounded-full border bg-background/80 px-6 shadow-sm backdrop-blur-md">
                <div className="text-xl font-bold">
                    <Link href="/">Harsh.dev</Link>
                </div>

                {/* Desktop Navigation */}
                <ul className="hidden flex-row gap-4 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                className={cn(
                                    "rounded-full px-4 py-2 text-sm transition-colors",
                                    isActiveLink(link.href)
                                        ? "bg-accent text-accent-foreground"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            id="mobile-navigation"
                            initial={{ opacity: 0, y: -12, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -12, scale: 0.97 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="absolute top-16 right-0 left-0 z-50 rounded-2xl border bg-background/95 p-4 shadow-lg backdrop-blur-md md:hidden"
                        >
                            <ul className="flex flex-col gap-2">
                                {navLinks.map((link, index) => (
                                    <motion.li
                                        key={link.name}
                                        initial={{ opacity: 0, x: -12 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            duration: 0.25,
                                            delay: index * 0.06,
                                        }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className={cn(
                                                "block rounded-lg px-4 py-3 text-sm transition-colors",
                                                isActiveLink(link.href)
                                                    ? "bg-accent text-accent-foreground"
                                                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                            )}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Theme Toggle and Mobile Menu Button */}
                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <button
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="relative flex size-9 items-center justify-center rounded-full transition-colors hover:bg-accent md:hidden"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={isOpen ? "close" : "menu"}
                                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                                transition={{ duration: 0.2 }}
                                className="flex items-center justify-center"
                            >
                                {isOpen ? <X size={22} /> : <Menu size={22} />}
                            </motion.span>
                        </AnimatePresence>
                    </button>

                    {(pathname === "/blog" || pathname.startsWith("/blog/")) && (
                        <UserBtn />
                    )}
                </div>
            </nav>
        </header>
    );
}
