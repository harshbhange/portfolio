
import React from 'react'
import Link from "next/link";
export default function Navbar() {

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog" },
        { name: "Projects", href: "/projects" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    return (

        <nav className="mx-auto flex w-full h-18 max-w-6xl items-center justify-between px-6">
            <div>
                <Link href="/">Harsh.dev</Link>
            </div  >
            <ul className='flex flex-row gap-8 '>
                {navLinks.map((link) => (
                    <li key={link.name} className='text-sm text-muted-foreground hover:text-foreground transition-colors'>
                        <Link href={link.href} >{link.name}</Link>
                    </li>
                ))}
            </ul>
        </nav >
    )
}
