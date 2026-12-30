"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import UserBtn from "./user-btn";
import ThemeToggle from "./theme-toggle";

const portfolioLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
  { name: "Blog", href: "/blog" },
];


type NavbarProps = {
  isAdmin: boolean;
};

export default function NavbarClient({ isAdmin }: NavbarProps) {

  console.log(isAdmin)

  const blogLinks = [
    { name: "All Blogs", href: "/blog" },
    ...(isAdmin
      ? [
        { name: "My Posts", href: "/blog/my-posts" },
        { name: "Write", href: "/blog/create" },
      ]
      : []),
  ];
  const pathname = usePathname();

  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  const isBlogRoute = pathname.startsWith("/blog");

  const navLinks = isBlogRoute ? blogLinks : portfolioLinks;

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Detect active homepage section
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

  const isActiveLink = (href: string) => {
    if (href.startsWith("/#")) {
      return pathname === "/" && activeSection === href.slice(2);
    }

    if (href === "/blog") {
      return pathname === "/blog";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-4 z-50 flex h-18 items-center justify-center px-4">
      <nav className="bg-background/80 relative mx-auto flex h-14 w-full max-w-5xl items-center justify-between rounded-full border px-5 shadow-sm backdrop-blur-md sm:px-6">
        {/* Logo */}
        <Link href="/" className="shrink-0 text-xl font-bold">
          Harsh.dev
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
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
              initial={{
                opacity: 0,
                y: -12,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -12,
                scale: 0.97,
              }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              className="bg-background/95 absolute top-16 right-0 left-0 z-50 rounded-2xl border p-4 shadow-lg backdrop-blur-md md:hidden"
            >
              <ul className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{
                      opacity: 0,
                      x: -12,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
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

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />

          {isBlogRoute && <UserBtn />}

          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="hover:bg-accent relative flex size-9 items-center justify-center rounded-full transition-colors md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={{
                  opacity: 0,
                  rotate: -90,
                  scale: 0.7,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 90,
                  scale: 0.7,
                }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>
    </header>
  );
}
