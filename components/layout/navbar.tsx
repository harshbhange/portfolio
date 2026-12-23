"use client"
import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./theme-toggle"

import { AnimatePresence, motion } from "motion/react";


export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const pathname = usePathname()
    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog" },
        { name: "Projects", href: "/projects" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <header className='h-18 relative md:sticky top-4 z-50 px-4 flex items-center justify-center'>
            <nav className="mx-auto rounded-full border backdrop-blur-md shadow-sm bg-background/80 flex w-full h-14 max-w-5xl items-center justify-between px-6">
                <div className='text-xl font-bold'>
                    <Link href="/">Harsh.dev</Link>
                </div  >
                <ul className='hidden md:flex flex-row gap-4 '>
                    {navLinks.map((link) => (
                        <li key={link.name} >
                            <Link className={cn(
                                "rounded-full px-4 py-2 text-sm transition-colors",
                                pathname === link.href ||
                                    (link.href !== "/" && pathname.startsWith(`${link.href}/`))
                                    ? "bg-accent text-accent-foreground"
                                    : "text-muted-foreground hover:text-foreground"
                            )} href={link.href} >{link.name}</Link>
                        </li>
                    ))}

                </ul>


                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="absolute top-18 left-4 right-4 rounded-2xl border bg-background/95 p-4 shadow-lg backdrop-blur-md md:hidden"
                        >
                            <ul className="flex flex-col gap-2">
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className={cn(
                                                "block rounded-lg px-4 py-3 text-sm transition-colors",
                                                pathname === link.href ||
                                                    (link.href !== "/" && pathname.startsWith(`${link.href}/`))
                                                    ? "bg-accent text-accent-foreground"
                                                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                            )}
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}

                            </ul>

                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex items-center gap-3">
                    <ThemeToggle />

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>
        </header >
    )
}
